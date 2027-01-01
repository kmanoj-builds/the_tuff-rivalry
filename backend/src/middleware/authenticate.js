import jwt from "jsonwebtoken";
import { env } from "../config/environment.js";
import { ApiError } from "../utils/ApiError.js";

/**
 * Verifies the access token from HttpOnly cookies and attaches req.user.
 * Full session/user verification will be wired in the Auth module phase.
 */
export function authenticate(req, _res, next) {
  const token = req.cookies?.accessToken;

  if (!token) {
    return next(new ApiError(401, "Authentication required", "UNAUTHORIZED"));
  }

  try {
    req.user = jwt.verify(token, env.JWT_ACCESS_SECRET);
    return next();
  } catch {
    return next(new ApiError(401, "Invalid or expired token", "UNAUTHORIZED"));
  }
}
