import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../../config/environment.js";
import { ApiError } from "../../utils/ApiError.js";
import { ROLES, USER_STATUS } from "../../utils/constants.js";
import { authRepository } from "./auth.repository.js";
import { INVITATION_TYPES } from "./invitation.model.js";
import {
  generateInviteCode,
  hashToken,
  parseDurationToMs,
  sanitizeUser,
  signAccessToken,
  signRefreshToken,
} from "./auth.utils.js";

const BCRYPT_ROUNDS = 10;

function getRefreshExpiresAt() {
  const ms = parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN, 7 * 24 * 60 * 60 * 1000);
  return new Date(Date.now() + ms);
}

async function issueSessionAndTokens(user, userAgent = "") {
  const expiresAt = getRefreshExpiresAt();

  // Create session with placeholder hash, then sign refresh token with its _id
  const tempHash = hashToken(`${user._id}-${Date.now()}-${Math.random()}`);
  const session = await authRepository.createSession({
    userId: user._id,
    refreshTokenHash: tempHash,
    expiresAt,
    userAgent: userAgent.slice(0, 300),
  });

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user, session._id);

  await authRepository.rotateSessionToken(
    session._id,
    hashToken(refreshToken),
    expiresAt
  );

  return { accessToken, refreshToken, sessionId: session._id.toString() };
}

export const authService = {
  async getSetupStatus() {
    const userCount = await authRepository.countUsers();
    return { setupRequired: userCount === 0 };
  },

  async setupFirstAdmin({ firstName, lastName, emailId, password }, userAgent = "") {
    const userCount = await authRepository.countUsers();
    if (userCount > 0) {
      throw new ApiError(
        403,
        "Initial setup has already been completed",
        "SETUP_ALREADY_COMPLETED"
      );
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const admin = await authRepository.createUser({
      firstName,
      lastName,
      emailId,
      password: hashedPassword,
      role: ROLES.ADMIN,
      status: USER_STATUS.ACTIVE,
    });

    // Guard against a simultaneous second request creating another user during setup
    const totalAfter = await authRepository.countUsers();
    if (totalAfter > 1) {
      await admin.deleteOne();
      throw new ApiError(
        403,
        "Initial setup has already been completed",
        "SETUP_ALREADY_COMPLETED"
      );
    }

    const tokens = await issueSessionAndTokens(admin, userAgent);
    return { user: sanitizeUser(admin), ...tokens };
  },

  async register({ inviteCode, firstName, lastName, emailId, password }) {
    const existing = await authRepository.findUserByEmail(emailId);
    if (existing) {
      throw new ApiError(
        409,
        "An account with this email already exists",
        "EMAIL_ALREADY_EXISTS"
      );
    }

    const isFirstAccount = (await authRepository.countUsers()) === 0;
    if (!isFirstAccount && !inviteCode) {
      throw new ApiError(400, "An invitation code is required to join this private community", "INVITATION_REQUIRED");
    }

    if (isFirstAccount) {
      const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
      const admin = await authRepository.createUser({
        firstName, lastName, emailId, password: hashedPassword,
        role: ROLES.ADMIN, status: USER_STATUS.ACTIVE,
      });
      return sanitizeUser(admin);
    }

    const invitation = await authRepository.findInvitationByCode(inviteCode);
    if (!invitation || !invitation.isActive) {
      throw new ApiError(
        400,
        "Invalid or inactive invitation code",
        "INVALID_INVITATION"
      );
    }

    if (invitation.expiresAt && invitation.expiresAt <= new Date()) {
      throw new ApiError(
        400,
        "This invitation code has expired",
        "INVITATION_EXPIRED"
      );
    }

    if (
      invitation.maxUses !== null &&
      invitation.usedCount >= invitation.maxUses
    ) {
      throw new ApiError(
        400,
        "This invitation code has already been used",
        "INVITATION_EXHAUSTED"
      );
    }

    const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const user = await authRepository.createUser({
      firstName,
      lastName,
      emailId,
      password: hashedPassword,
      role: ROLES.MEMBER,
      status: USER_STATUS.ACTIVE,
    });

    const consumed = await authRepository.consumeInvitationAtomically(
      inviteCode,
      user._id
    );

    if (!consumed) {
      // Roll back created user if a concurrent request exhausted a single-use code
      await user.deleteOne();
      throw new ApiError(
        409,
        "This invitation code is no longer available",
        "INVITATION_EXHAUSTED"
      );
    }

    return sanitizeUser(user);
  },

  async login({ emailId, password, userAgent = "" }) {
    const user = await authRepository.findUserByEmail(emailId, {
      includePassword: true,
    });

    if (!user) {
      throw new ApiError(
        401,
        "Invalid email or password",
        "INVALID_CREDENTIALS"
      );
    }

    if (user.status !== USER_STATUS.ACTIVE) {
      throw new ApiError(
        403,
        "Your account is not active. Contact an administrator.",
        "ACCOUNT_INACTIVE"
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new ApiError(
        401,
        "Invalid email or password",
        "INVALID_CREDENTIALS"
      );
    }

    const tokens = await issueSessionAndTokens(user, userAgent);

    return {
      user: sanitizeUser(user),
      ...tokens,
    };
  },

  async refresh(refreshToken) {
    if (!refreshToken) {
      throw new ApiError(401, "Refresh token missing", "UNAUTHORIZED");
    }

    let payload;
    try {
      payload = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
    } catch {
      throw new ApiError(401, "Invalid or expired refresh token", "UNAUTHORIZED");
    }

    const tokenHash = hashToken(refreshToken);
    const session = await authRepository.findSessionByHash(tokenHash);

    if (
      !session ||
      session.revokedAt ||
      session.expiresAt <= new Date() ||
      session._id.toString() !== payload.sid
    ) {
      throw new ApiError(401, "Session is no longer valid", "UNAUTHORIZED");
    }

    const user = await authRepository.findUserById(session.userId);
    if (!user || user.status !== USER_STATUS.ACTIVE) {
      await authRepository.revokeSession(session._id);
      throw new ApiError(401, "Account is not active", "UNAUTHORIZED");
    }

    const newExpiresAt = getRefreshExpiresAt();
    const newAccessToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user, session._id);

    await authRepository.rotateSessionToken(
      session._id,
      hashToken(newRefreshToken),
      newExpiresAt
    );

    return {
      user: sanitizeUser(user),
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  },

  async logout(refreshToken) {
    if (!refreshToken) return;
    const tokenHash = hashToken(refreshToken);
    const session = await authRepository.findSessionByHash(tokenHash);
    if (session && !session.revokedAt) {
      await authRepository.revokeSession(session._id);
    }
  },

  async getMe(userId) {
    const user = await authRepository.findUserById(userId);
    if (!user) {
      throw new ApiError(404, "User not found", "USER_NOT_FOUND");
    }
    return sanitizeUser(user);
  },

  async listSessions(userId) {
    const sessions = await authRepository.findActiveSessionsByUser(userId);
    return sessions.map((s) => ({
      sessionId: s._id.toString(),
      userAgent: s.userAgent,
      createdAt: s.createdAt,
      lastUsedAt: s.lastUsedAt,
      expiresAt: s.expiresAt,
    }));
  },

  async revokeSession(userId, sessionId) {
    const session = await authRepository.findSessionById(sessionId);
    if (!session) {
      throw new ApiError(404, "Session not found", "SESSION_NOT_FOUND");
    }
    if (session.userId.toString() !== userId) {
      throw new ApiError(403, "Forbidden", "FORBIDDEN");
    }
    await authRepository.revokeSession(sessionId);
  },

  async createInvitation({ code, type, maxUses, expiresInDays, note, createdBy }) {
    const finalCode = code || generateInviteCode("TR");
    const existing = await authRepository.findInvitationByCode(finalCode);
    if (existing) {
      throw new ApiError(
        409,
        "An invitation with this code already exists",
        "INVITATION_CODE_EXISTS"
      );
    }

    const finalMaxUses =
      type === INVITATION_TYPES.SINGLE_USE
        ? 1
        : maxUses === undefined
          ? null
          : maxUses;

    const expiresAt = expiresInDays
      ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
      : null;

    const invitation = await authRepository.createInvitation({
      code: finalCode,
      type,
      maxUses: finalMaxUses,
      expiresAt,
      note,
      createdBy,
    });

    return {
      invitationId: invitation._id.toString(),
      code: invitation.code,
      type: invitation.type,
      maxUses: invitation.maxUses,
      usedCount: invitation.usedCount,
      expiresAt: invitation.expiresAt,
      isActive: invitation.isActive,
      note: invitation.note,
      createdAt: invitation.createdAt,
    };
  },

  async listInvitations() {
    const list = await authRepository.listInvitations();
    return list.map((inv) => ({
      invitationId: inv._id.toString(),
      code: inv.code,
      type: inv.type,
      maxUses: inv.maxUses,
      usedCount: inv.usedCount,
      expiresAt: inv.expiresAt,
      isActive: inv.isActive,
      note: inv.note,
      createdAt: inv.createdAt,
    }));
  },

  async revokeInvitation(invitationId) {
    const inv = await authRepository.findInvitationById(invitationId);
    if (!inv) {
      throw new ApiError(404, "Invitation not found", "INVITATION_NOT_FOUND");
    }
    await authRepository.revokeInvitation(invitationId);
  },
};
