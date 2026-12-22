import mongoose from "mongoose";

export const userdata = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    password: { type: String, required: true },
    gender: { type: String, enum: ["male", "female", "other", ""], default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("sampleUser", userdata);
