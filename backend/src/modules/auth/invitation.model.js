import mongoose from "mongoose";

export const INVITATION_TYPES = Object.freeze({
  SINGLE_USE: "SINGLE_USE",
  REUSABLE: "REUSABLE",
});

const invitationSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    type: {
      type: String,
      enum: Object.values(INVITATION_TYPES),
      default: INVITATION_TYPES.SINGLE_USE,
    },
    maxUses: {
      type: Number,
      default: 1, // null means unlimited (for REUSABLE)
    },
    usedCount: {
      type: Number,
      default: 0,
    },
    usedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    expiresAt: {
      type: Date,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    note: {
      type: String,
      default: "",
      trim: true,
      maxlength: 160,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const Invitation = mongoose.model("Invitation", invitationSchema);
