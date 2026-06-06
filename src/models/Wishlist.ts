import { Schema, model } from "mongoose";

const wishlistSchema = new Schema({
  user_id:    { type: String, required: true, ref: "User" },
  product_id: { type: String, required: true, ref: "Product" },
});

wishlistSchema.index({ user_id: 1, product_id: 1 }, { unique: true });

export const Wishlist = model("Wishlist", wishlistSchema);
