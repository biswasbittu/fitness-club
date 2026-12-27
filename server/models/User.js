
import mongoose from "mongoose";

// User Schema
const userSchema = new mongoose.Schema(
  {
    // Firebase user-এর unique ID
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
    },

    // User-এর নাম
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // User-এর email
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Profile picture
    photoURL: {
      type: String,
      default: "",
    },

    // User-এর permission level
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

// Create User Model
const User = mongoose.model("User", userSchema);

export default User;
