import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { ROLES } from "../../utils/constants.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { Team } from "./team.model.js";
import { Player } from "../players/player.model.js";

const router = Router();

router.get("/", authenticate, async (_req, res, next) => {
  try { const teams = await Team.find({ isActive: true }).sort({ createdAt: 1 }).lean(); ApiResponse.send(res, 200, "Teams fetched successfully", { teams }); } catch (error) { next(error); }
});

router.get("/:teamId", authenticate, async (req, res, next) => {
  try { const team = await Team.findById(req.params.teamId).lean(); if (!team) throw new ApiError(404, "Team not found", "TEAM_NOT_FOUND"); const players = await Player.find({ teamId: team._id, status: "ACTIVE" }).sort({ displayName: 1 }).lean(); ApiResponse.send(res, 200, "Team fetched successfully", { team, players }); } catch (error) { next(error); }
});

router.post("/setup", authenticate, authorize(ROLES.ADMIN), async (req, res, next) => {
  try { if (await Team.exists({})) throw new ApiError(409, "Teams are already configured", "TEAMS_ALREADY_CONFIGURED"); const teams = req.body?.teams; if (!Array.isArray(teams) || teams.length !== 2 || teams.some((team) => !team?.name || !team?.shortName)) throw new ApiError(400, "Exactly two teams with name and shortName are required", "INVALID_TEAM_SETUP"); const created = await Team.create(teams.map((team) => ({ name: team.name, shortName: team.shortName, color: team.color || "" }))); ApiResponse.send(res, 201, "Teams configured successfully", { teams: created }); } catch (error) { next(error); }
});

export default router;
