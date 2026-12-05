/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { model, Schema, Types } from "mongoose";

export interface UserArticleLabelDocument {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  articleId: Types.ObjectId;
  labelId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const userArticleLabelSchema = new Schema<UserArticleLabelDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    articleId: {
      type: Schema.Types.ObjectId,
      ref: "Article",
      required: true,
    },
    labelId: {
      type: Schema.Types.ObjectId,
      ref: "UserLabel",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

userArticleLabelSchema.index({ userId: 1, articleId: 1 }, { unique: true });
userArticleLabelSchema.index({
  userId: 1,
  labelId: 1,
  articleId: 1,
});

export const UserArticleLabelModel = model<UserArticleLabelDocument>(
  "UserArticleLabel",
  userArticleLabelSchema,
);
