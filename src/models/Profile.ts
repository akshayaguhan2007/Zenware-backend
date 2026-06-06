import { Schema, model } from "mongoose";

const profileSchema = new Schema({
  user_id: { type: String, required: true, unique: true, ref: "User" },
  name:    { type: String, default: "" },
  handle:  { type: String, default: "" },
  bio:     { type: String, default: "" },
  city:    { type: String, default: "" },
  vibe:    { type: String, default: "" },
}, { timestamps: { updatedAt: "updated_at", createdAt: false } });

export const Profile = model("Profile", profileSchema);
