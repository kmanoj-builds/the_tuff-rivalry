import mongoose from "mongoose";
import { PLAYER_STATUS } from "../../utils/constants.js";

const playerSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true, maxlength: 60 },
  lastName: { type: String, required: true, trim: true, maxlength: 60 },
  displayName: { type: String, required: true, trim: true, maxlength: 100 },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  playingRole: { type: String, trim: true, maxlength: 40, default: "" },
  photoUrl: { type: String, trim: true, default: "" },
  status: { type: String, enum: Object.values(PLAYER_STATUS), default: PLAYER_STATUS.ACTIVE },
}, { timestamps: true });

playerSchema.index({ teamId: 1, displayName: 1 });
playerSchema.index({ userId: 1 }, { unique: true, sparse: true });
export const Player = mongoose.model("Player", playerSchema);
