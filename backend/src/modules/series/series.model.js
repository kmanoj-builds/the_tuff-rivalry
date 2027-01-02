import mongoose from "mongoose";
import { SERIES_STATUS } from "../../utils/constants.js";

const participantSchema = new mongoose.Schema({ playerId: { type: mongoose.Schema.Types.ObjectId, ref: "Player", required: true }, teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true } }, { _id: false });
const matchPlaceholderSchema = new mongoose.Schema({ matchNumber: { type: Number, required: true }, status: { type: String, default: "SCHEDULED" } }, { _id: false });
const seriesSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  seriesDate: { type: Date, required: true },
  plannedMatchCount: { type: Number, required: true, min: 1, max: 20 },
  status: { type: String, enum: Object.values(SERIES_STATUS), default: SERIES_STATUS.PLANNED },
  participants: { type: [participantSchema], default: [] },
  matches: { type: [matchPlaceholderSchema], default: [] },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });
seriesSchema.index({ seriesDate: -1 });
export const Series = mongoose.model("Series", seriesSchema);
