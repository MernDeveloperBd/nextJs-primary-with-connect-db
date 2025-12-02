import mongoose, { Schema, model, models } from "mongoose";

const PostSchema = new Schema({
  title: String,
  author: String,
  description: String,
}, {
  timestamps: true
});

export const Post = models.Post || model("Post", PostSchema);
