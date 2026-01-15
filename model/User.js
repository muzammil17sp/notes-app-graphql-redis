import mongoose from "mongoose";

const UserModel = new mongoose.Schema(
  {
    name: String,
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "Email already exist"],
      lowercase: true,
      trim: true,
    },
    password: String,
  },
  { timestamps: true }
);

export default mongoose.model("User", UserModel);
