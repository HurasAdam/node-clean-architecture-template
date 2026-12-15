/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { model, Schema, Types } from "mongoose";

export interface JstSchoolDocument {
  _id: Types.ObjectId;
  jstProjectId: Types.ObjectId;

  name: string;
  address: string;

  email: string;
  phone: string;

  szId: string;
  libId: string;

  createdAt: Date;
  updatedAt: Date;
}

const jstSchoolSchema = new Schema<JstSchoolDocument>(
  {
    jstProjectId: {
      type: Schema.Types.ObjectId,
      ref: "JstProject",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    szId: {
      type: String,
      required: true,
      trim: true,
    },

    libId: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

jstSchoolSchema.index({ jstProjectId: 1 });
jstSchoolSchema.index({ jstProjectId: 1, name: 1 });

export const JstSchoolModel = model<JstSchoolDocument>(
  "JstSchool",
  jstSchoolSchema,
);
