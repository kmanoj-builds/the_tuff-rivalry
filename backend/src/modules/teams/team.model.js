import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  shortName: { type: String, required: true, trim: true, uppercase: true, maxlength: 12 },
  color: { type: String, trim: true, default: "" },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

teamSchema.index({ shortName: 1 }, { unique: true });
export const Team = mongoose.model("Team", teamSchema);
