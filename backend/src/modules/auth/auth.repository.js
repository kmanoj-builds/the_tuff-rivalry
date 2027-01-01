import { User } from "../users/user.model.js";
import { Session } from "./session.model.js";
import { Invitation } from "./invitation.model.js";

export const authRepository = {
  countUsers() {
    return User.countDocuments().exec();
  },

  findUserByEmail(emailId, { includePassword = false } = {}) {
    const query = User.findOne({ emailId: emailId.toLowerCase() });
    if (includePassword) {
      query.select("+password");
    }
    return query.exec();
  },

  findUserById(userId) {
    return User.findById(userId).exec();
  },

  createUser(data) {
    return User.create(data);
  },

  createSession(data) {
    return Session.create(data);
  },

  findSessionByHash(refreshTokenHash) {
    return Session.findOne({ refreshTokenHash }).exec();
  },

  findActiveSessionsByUser(userId) {
    return Session.find({
      userId,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    })
      .sort({ lastUsedAt: -1 })
      .select("-refreshTokenHash")
      .exec();
  },

  findSessionById(sessionId) {
    return Session.findById(sessionId).exec();
  },

  revokeSession(sessionId) {
    return Session.findByIdAndUpdate(
      sessionId,
      { revokedAt: new Date() },
      { new: true }
    ).exec();
  },

  rotateSessionToken(sessionId, newHash, expiresAt) {
    return Session.findByIdAndUpdate(
      sessionId,
      {
        refreshTokenHash: newHash,
        expiresAt,
        lastUsedAt: new Date(),
      },
      { new: true }
    ).exec();
  },

  findInvitationByCode(code) {
    return Invitation.findOne({ code: code.toUpperCase() }).exec();
  },

  createInvitation(data) {
    return Invitation.create(data);
  },

  listInvitations() {
    return Invitation.find().sort({ createdAt: -1 }).exec();
  },

  findInvitationById(invitationId) {
    return Invitation.findById(invitationId).exec();
  },

  async consumeInvitationAtomically(code, userId) {
    const now = new Date();
    return Invitation.findOneAndUpdate(
      {
        code: code.toUpperCase(),
        isActive: true,
        $and: [
          {
            $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }],
          },
          {
            $or: [
              { maxUses: null },
              { $expr: { $lt: ["$usedCount", "$maxUses"] } },
            ],
          },
        ],
      },
      {
        $inc: { usedCount: 1 },
        $push: { usedBy: userId },
      },
      { new: true }
    ).exec();
  },

  revokeInvitation(invitationId) {
    return Invitation.findByIdAndUpdate(
      invitationId,
      { isActive: false },
      { new: true }
    ).exec();
  },
};
