import { Schema, model } from "mongoose";

const userSchema = new Schema({
  _id:        { type: String, required: true },
  email:      { type: String, required: true, unique: true, lowercase: true },
  name:       { type: String, required: true },
  password:   { type: String, required: true },
}, { timestamps: { createdAt: "created_at", updatedAt: false } });

export const User = model("User", userSchema);
