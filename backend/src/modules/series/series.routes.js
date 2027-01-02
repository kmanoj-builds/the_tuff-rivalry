import { Router } from "express";
import mongoose from "mongoose";
import { authenticate } from "../../middleware/authenticate.js";
import { authorize } from "../../middleware/authorize.js";
import { ROLES, SERIES_STATUS } from "../../utils/constants.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { Series } from "./series.model.js";
import { Player } from "../players/player.model.js";

const router = Router();
const validId = (id) => mongoose.isValidObjectId(id);

router.get("/", authenticate, async (_req, res, next) => { try { const series = await Series.find().sort({ seriesDate: -1 }).lean(); ApiResponse.send(res, 200, "Series fetched successfully", { series }); } catch (e) { next(e); } });
router.get("/:seriesId", authenticate, async (req, res, next) => { try { if (!validId(req.params.seriesId)) throw new ApiError(400, "Invalid series ID", "INVALID_SERIES_ID"); const series = await Series.findById(req.params.seriesId).populate("participants.playerId", "displayName firstName lastName").populate("participants.teamId", "name shortName").lean(); if (!series) throw new ApiError(404, "Series not found", "SERIES_NOT_FOUND"); ApiResponse.send(res, 200, "Series fetched successfully", { series }); } catch (e) { next(e); } });

router.post("/", authenticate, authorize(ROLES.ADMIN), async (req, res, next) => {
  try {
    const { name, seriesDate, plannedMatchCount, teamAPlayerIds = [], teamBPlayerIds = [] } = req.body || {};
    if (!name || !seriesDate || !Number.isInteger(plannedMatchCount) || plannedMatchCount < 1) throw new ApiError(400, "Name, date, and a match count of at least one are required", "INVALID_SERIES");
    const ids = [...teamAPlayerIds, ...teamBPlayerIds];
    if (ids.length !== new Set(ids).size || ids.some((id) => !validId(id))) throw new ApiError(400, "Participant list contains invalid or duplicate players", "INVALID_PARTICIPANTS");
    const players = await Player.find({ _id: { $in: ids }, status: "ACTIVE" }).lean();
    if (players.length !== ids.length) throw new ApiError(400, "All selected players must be active", "INVALID_PARTICIPANTS");
    const participants = players.map((player) => ({ playerId: player._id, teamId: player.teamId }));
    const matches = Array.from({ length: plannedMatchCount }, (_, i) => ({ matchNumber: i + 1, status: "SCHEDULED" }));
    const series = await Series.create({ name, seriesDate, plannedMatchCount, participants, matches, createdBy: req.user.userId });
    ApiResponse.send(res, 201, "Series created successfully", { series });
  } catch (e) { next(e); }
});

router.patch("/:seriesId/participants", authenticate, authorize(ROLES.ADMIN), async (req, res, next) => {
  try { if (!validId(req.params.seriesId)) throw new ApiError(400, "Invalid series ID", "INVALID_SERIES_ID"); const series = await Series.findById(req.params.seriesId); if (!series) throw new ApiError(404, "Series not found", "SERIES_NOT_FOUND"); if (series.matches.some((match) => match.status !== "SCHEDULED")) throw new ApiError(409, "Participants cannot change after a match starts", "SERIES_LOCKED"); const ids = req.body?.playerIds || []; if (ids.some((id) => !validId(id))) throw new ApiError(400, "Invalid participant list", "INVALID_PARTICIPANTS"); const players = await Player.find({ _id: { $in: ids }, status: "ACTIVE" }).lean(); if (players.length !== ids.length) throw new ApiError(400, "All selected players must be active", "INVALID_PARTICIPANTS"); series.participants = players.map((p) => ({ playerId: p._id, teamId: p.teamId })); await series.save(); ApiResponse.send(res, 200, "Series participants updated", { series }); } catch (e) { next(e); }
});

export default router;
