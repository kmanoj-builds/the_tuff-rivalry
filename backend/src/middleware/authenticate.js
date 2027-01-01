import jwt from "jsonwebtoken";
import { env } from "../config/environment.js";
import { ApiError } from "../utils/ApiError.js";

/**
 * Verifies the access token from HttpOnly cookies and attaches req.user.
 */
export function authenticate(req, _res, next) {
  const token = req.cookies?.accessToken;

  if (!token) {
    return next(new ApiError(401, "Authentication required", "UNAUTHORIZED"));
  }

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
    req.user = {
      userId: payload.sub,
      role: payload.role,
      emailId: payload.emailId,
    };
    return next();
  } catch {
    return next(new ApiError(401, "Invalid or expired token", "UNAUTHORIZED"));
  }
}
