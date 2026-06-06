import { Schema, model } from "mongoose";

const productSchema = new Schema({
  _id:         { type: String, required: true },
  name:        { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  cat:         { type: String, required: true },
  img:         { type: String, required: true },
  sizes:       { type: [String], required: true },
  stock:       { type: Number, default: 0 },
  active:      { type: Boolean, default: true },
});

export const Product = model("Product", productSchema);
