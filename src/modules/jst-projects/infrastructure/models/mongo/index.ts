/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { model, Schema, Types } from "mongoose";

export interface JstProjectDocument {
  _id: Types.ObjectId;
  name: string;
  description: string;
  serviceUrl: string;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const jstProjectSchema = new Schema<JstProjectDocument>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    serviceUrl: {
      type: String,
      required: true,
      trim: true,
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export const JstProjectModel = model<JstProjectDocument>(
  "JstProject",
  jstProjectSchema,
);
