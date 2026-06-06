import { Schema, model } from "mongoose";

const orderItemSchema = new Schema({
  _id:           { type: String, required: true },
  product_id:    { type: String, required: true },
  product_name:  { type: String, required: true },
  product_image: { type: String, required: true },
  size:          { type: String, required: true },
  quantity:      { type: Number, required: true },
  unit_price:    { type: Number, required: true },
}, { _id: false });

const trackingEventSchema = new Schema({
  status:    { type: String, required: true },
  note:      { type: String, required: true },
  timestamp: { type: String, required: true },
}, { _id: false });

const orderSchema = new Schema({
  _id:              { type: String, required: true },
  user_id:          { type: String, required: true, ref: "User" },
  user_email:       { type: String, required: true },
  full_name:        { type: String, required: true },
  phone:            { type: String, required: true },
  address_line:     { type: String, required: true },
  city:             { type: String, required: true },
  postal_code:      { type: String, required: true },
  country:          { type: String, required: true },
  notes:            { type: String },
  subtotal:         { type: Number, required: true },
  shipping:         { type: Number, required: true },
  total:            { type: Number, required: true },
  status:           { type: String, default: "pending" },
  tracking_note:    { type: String },
  tracking_history: { type: [trackingEventSchema], default: [] },
  order_items:      { type: [orderItemSchema], default: [] },
}, { timestamps: { createdAt: "created_at", updatedAt: false } });

export const Order = model("Order", orderSchema);
