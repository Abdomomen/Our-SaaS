import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    government: {
      type: String,
      required: true,
    },

    grade: {
      type: String,
      enum: ["1", "2", "3"],
      required: true,
    },

    parentNumber: {
      type: String,
      required: true,
    },

    userNumber: {
      type: String,
      required: true,
    },
    refreshToken: {
      type: String,
      select: false,
    },
    balance:{
      type:Number,
      default:0,
      select:false
    },
    
  },
  {
    timestamps: true,
  }
);
const User = mongoose.model("User", UserSchema);

export default User;
