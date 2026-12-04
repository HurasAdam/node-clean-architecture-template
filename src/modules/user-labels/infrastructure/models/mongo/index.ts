/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { model, Schema, Types } from "mongoose";

export interface UserLabelDocument {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  name: string;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

const userLabelSchema = new Schema<UserLabelDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    color: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

userLabelSchema.index({ userId: 1, name: 1 }, { unique: true });

export const UserLabelModel = model<UserLabelDocument>(
  "UserLabel",
  userLabelSchema,
);
