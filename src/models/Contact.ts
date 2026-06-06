import { Schema, model } from "mongoose";

const contactSchema = new Schema({
  name:    { type: String, required: true },
  email:   { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  read:    { type: Boolean, default: false },
}, { timestamps: { createdAt: "created_at", updatedAt: false } });

export const Contact = model("Contact", contactSchema);
