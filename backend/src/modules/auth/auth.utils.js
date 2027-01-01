import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { env, isProduction } from "../../config/environment.js";

export const ACCESS_COOKIE_NAME = "accessToken";
export const REFRESH_COOKIE_NAME = "refreshToken";

const DURATION_UNITS_MS = {
  s: 1000,
  m: 60 * 1000,
  h: 60 * 60 * 1000,
  d: 24 * 60 * 60 * 1000,
};

export function parseDurationToMs(duration, fallbackMs) {
  if (typeof duration !== "string") return fallbackMs;
  const match = duration.trim().match(/^(\d+)([smhd])$/i);
  if (!match) return fallbackMs;
  const value = Number(match[1]);
  const unit = match[2].toLowerCase();
  return value * DURATION_UNITS_MS[unit];
}

export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function generateInviteCode(prefix = "TR") {
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `${prefix}-${random.slice(0, 4)}-${random.slice(4, 8)}`;
}

export function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role,
      emailId: user.emailId,
    },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN }
  );
}

export function signRefreshToken(user, sessionId) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      sid: sessionId.toString(),
      jti: crypto.randomUUID(),
    },
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.JWT_REFRESH_EXPIRES_IN }
  );
}

export function getAccessCookieOptions() {
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: parseDurationToMs(env.JWT_ACCESS_EXPIRES_IN, 15 * 60 * 1000),
  };
}

export function getRefreshCookieOptions({ rememberMe = false } = {}) {
  const options = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/api/v1/auth",
  };
  if (rememberMe) {
    options.maxAge = parseDurationToMs(
      env.JWT_REFRESH_EXPIRES_IN,
      7 * 24 * 60 * 60 * 1000
    );
  }
  return options;
}

export function setAuthCookies(res, { accessToken, refreshToken, rememberMe = false }) {
  res.cookie(ACCESS_COOKIE_NAME, accessToken, getAccessCookieOptions());
  res.cookie(
    REFRESH_COOKIE_NAME,
    refreshToken,
    getRefreshCookieOptions({ rememberMe })
  );
}

export function clearAuthCookies(res) {
  res.clearCookie(ACCESS_COOKIE_NAME, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
  });
  res.clearCookie(REFRESH_COOKIE_NAME, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/api/v1/auth",
  });
}

export function sanitizeUser(user) {
  return {
    userId: user._id.toString(),
    firstName: user.firstName,
    lastName: user.lastName,
    emailId: user.emailId,
    role: user.role,
    playerId: user.playerId ? user.playerId.toString() : null,
    status: user.status,
    createdAt: user.createdAt,
  };
}
