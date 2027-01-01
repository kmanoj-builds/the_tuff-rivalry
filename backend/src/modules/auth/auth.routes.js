import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { authRateLimiter } from "../../middleware/rateLimiter.js";
import { validateRequest } from "../../middleware/validateRequest.js";
import { ROLES } from "../../utils/constants.js";
import { authController } from "./auth.controller.js";
import {
  createInvitationSchema,
  idParamSchema,
  loginSchema,
  registerSchema,
  setupAdminSchema,
} from "./auth.validation.js";

const router = Router();

// One-time first-admin setup (locks automatically once any user exists)
router.get("/setup-status", authController.setupStatus);
router.post(
  "/setup",
  authRateLimiter,
  validateRequest(setupAdminSchema),
  authController.setup
);

// Public auth endpoints
router.post(
  "/register",
  authRateLimiter,
  validateRequest(registerSchema),
  authController.register
);
router.post(
  "/login",
  authRateLimiter,
  validateRequest(loginSchema),
  authController.login
);
router.post("/refresh", authRateLimiter, authController.refresh);
router.post("/logout", authController.logout);

// Authenticated user endpoints
router.get("/me", authenticate, authController.me);
router.get("/sessions", authenticate, authController.listSessions);
router.delete(
  "/sessions/:sessionId",
  authenticate,
  validateRequest(idParamSchema("sessionId")),
  authController.revokeSession
);

// Admin invitation management
router.post(
  "/invitations",
  authenticate,
  authorize(ROLES.ADMIN),
  validateRequest(createInvitationSchema),
  authController.createInvitation
);
router.get(
  "/invitations",
  authenticate,
  authorize(ROLES.ADMIN),
  authController.listInvitations
);
router.delete(
  "/invitations/:invitationId",
  authenticate,
  authorize(ROLES.ADMIN),
  validateRequest(idParamSchema("invitationId")),
  authController.revokeInvitation
);

export default router;
