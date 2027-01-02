import { Router } from "express";
import mongoose from "mongoose";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { PLAYER_STATUS, ROLES } from "../../utils/constants.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { Player } from "./player.model.js";
import { Team } from "../teams/team.model.js";

const router = Router();
const validId = (id) => mongoose.isValidObjectId(id);

router.get("/", authenticate, async (req, res, next) => {
  try { const filter = {}; if (req.query.teamId) { if (!validId(req.query.teamId)) throw new ApiError(400, "Invalid team ID", "INVALID_TEAM_ID"); filter.teamId = req.query.teamId; } if (req.query.status) filter.status = req.query.status; const players = await Player.find(filter).populate("teamId", "name shortName color").sort({ displayName: 1 }).lean(); ApiResponse.send(res, 200, "Players fetched successfully", { players }); } catch (error) { next(error); }
});

router.post("/", authenticate, authorize(ROLES.ADMIN), async (req, res, next) => {
  try { const { firstName, lastName, displayName, teamId, userId, playingRole, photoUrl } = req.body || {}; if (!firstName || !lastName || !teamId) throw new ApiError(400, "First name, last name, and team are required", "INVALID_PLAYER"); if (!validId(teamId) || !(await Team.exists({ _id: teamId, isActive: true }))) throw new ApiError(400, "Selected team does not exist", "TEAM_NOT_FOUND"); const player = await Player.create({ firstName, lastName, displayName: displayName || `${firstName} ${lastName}`, teamId, userId: userId || undefined, playingRole: playingRole || "", photoUrl: photoUrl || "" }); ApiResponse.send(res, 201, "Player created successfully", { player }); } catch (error) { next(error); }
});

router.patch("/:playerId", authenticate, authorize(ROLES.ADMIN), async (req, res, next) => {
  try { if (!validId(req.params.playerId)) throw new ApiError(400, "Invalid player ID", "INVALID_PLAYER_ID"); if (req.body?.teamId !== undefined) throw new ApiError(400, "Permanent team membership cannot be changed", "TEAM_CHANGE_NOT_ALLOWED"); const updates = {}; for (const field of ["firstName", "lastName", "displayName", "playingRole", "photoUrl"]) if (req.body?.[field] !== undefined) updates[field] = req.body[field]; const player = await Player.findByIdAndUpdate(req.params.playerId, updates, { new: true, runValidators: true }).lean(); if (!player) throw new ApiError(404, "Player not found", "PLAYER_NOT_FOUND"); ApiResponse.send(res, 200, "Player updated successfully", { player }); } catch (error) { next(error); }
});

router.patch("/:playerId/status", authenticate, authorize(ROLES.ADMIN), async (req, res, next) => {
  try { if (!validId(req.params.playerId) || !Object.values(PLAYER_STATUS).includes(req.body?.status)) throw new ApiError(400, "Invalid player status", "INVALID_PLAYER_STATUS"); const player = await Player.findByIdAndUpdate(req.params.playerId, { status: req.body.status }, { new: true }).lean(); if (!player) throw new ApiError(404, "Player not found", "PLAYER_NOT_FOUND"); ApiResponse.send(res, 200, "Player status updated successfully", { player }); } catch (error) { next(error); }
});

export default router;
