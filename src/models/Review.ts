import { Schema, model } from "mongoose";

const reviewSchema = new Schema({
  _id:        { type: String, required: true },
  product_id: { type: String, required: true, ref: "Product" },
  user_id:    { type: String, required: true, ref: "User" },
  user_name:  { type: String, required: true },
  rating:     { type: Number, required: true, min: 1, max: 5 },
  title:      { type: String, required: true },
  body:       { type: String, required: true },
}, { timestamps: { createdAt: "created_at", updatedAt: false } });

reviewSchema.index({ product_id: 1, user_id: 1 }, { unique: true });

export const Review = model("Review", reviewSchema);
