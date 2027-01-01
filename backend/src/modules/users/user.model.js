import mongoose from "mongoose";
import { ROLES, USER_STATUS } from "../../utils/constants.js";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: Object.values(ROLES),
      default: ROLES.MEMBER,
    },
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
    },
    status: {
      type: String,
      enum: Object.values(USER_STATUS),
      default: USER_STATUS.ACTIVE,
    },
  },
  {
    timestamps: true,
  }
);

// Multiple users may exist without a linked player profile. Enforce uniqueness
// only when playerId contains an actual ObjectId.
userSchema.index(
  { playerId: 1 },
  {
    unique: true,
    partialFilterExpression: { playerId: { $type: "objectId" } },
  }
);

export const User = mongoose.model("User", userSchema);
