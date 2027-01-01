import { ApiResponse } from "../../utils/ApiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { authService } from "./auth.service.js";
import {
  clearAuthCookies,
  REFRESH_COOKIE_NAME,
  setAuthCookies,
} from "./auth.utils.js";

export const authController = {
  setupStatus: asyncHandler(async (_req, res) => {
    const status = await authService.getSetupStatus();
    ApiResponse.send(res, 200, "Setup status fetched", status);
  }),

  setup: asyncHandler(async (req, res) => {
    const { user, accessToken, refreshToken } = await authService.setupFirstAdmin(
      req.body,
      req.get("user-agent") || ""
    );
    setAuthCookies(res, { accessToken, refreshToken, rememberMe: true });
    ApiResponse.send(res, 201, "Admin account created and signed in", { user });
  }),

  register: asyncHandler(async (req, res) => {
    const user = await authService.register(req.body);
    const { accessToken, refreshToken } = await authService.login({
      emailId: req.body.emailId,
      password: req.body.password,
      userAgent: req.get("user-agent") || "",
    });
    setAuthCookies(res, { accessToken, refreshToken, rememberMe: true });
    ApiResponse.send(res, 201, "Account created and signed in", { user });
  }),

  login: asyncHandler(async (req, res) => {
    const { rememberMe } = req.body;
    const { user, accessToken, refreshToken } = await authService.login({
      emailId: req.body.emailId,
      password: req.body.password,
      userAgent: req.get("user-agent") || "",
    });

    setAuthCookies(res, { accessToken, refreshToken, rememberMe });
    ApiResponse.send(res, 200, "Login successful", { user });
  }),

  refresh: asyncHandler(async (req, res) => {
    const incomingToken = req.cookies?.[REFRESH_COOKIE_NAME];
    const { user, accessToken, refreshToken } =
      await authService.refresh(incomingToken);

    setAuthCookies(res, { accessToken, refreshToken, rememberMe: true });
    ApiResponse.send(res, 200, "Session refreshed", { user });
  }),

  logout: asyncHandler(async (req, res) => {
    const incomingToken = req.cookies?.[REFRESH_COOKIE_NAME];
    await authService.logout(incomingToken);
    clearAuthCookies(res);
    ApiResponse.send(res, 200, "Logged out successfully");
  }),

  me: asyncHandler(async (req, res) => {
    const user = await authService.getMe(req.user.userId);
    ApiResponse.send(res, 200, "Current user fetched", { user });
  }),

  listSessions: asyncHandler(async (req, res) => {
    const sessions = await authService.listSessions(req.user.userId);
    ApiResponse.send(res, 200, "Active sessions fetched", { sessions });
  }),

  revokeSession: asyncHandler(async (req, res) => {
    await authService.revokeSession(req.user.userId, req.params.sessionId);
    ApiResponse.send(res, 200, "Session revoked successfully");
  }),

  createInvitation: asyncHandler(async (req, res) => {
    const invitation = await authService.createInvitation({
      ...req.body,
      createdBy: req.user.userId,
    });
    ApiResponse.send(res, 201, "Invitation created successfully", invitation);
  }),

  listInvitations: asyncHandler(async (_req, res) => {
    const invitations = await authService.listInvitations();
    ApiResponse.send(res, 200, "Invitations fetched", { invitations });
  }),

  revokeInvitation: asyncHandler(async (req, res) => {
    await authService.revokeInvitation(req.params.invitationId);
    ApiResponse.send(res, 200, "Invitation revoked successfully");
  }),
};
