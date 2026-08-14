import User from "../models/user.model.js";
import {
  generateToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { AppError } from "../middlewares/errors.js";

function hashRefreshToken(refreshToken) {
  return crypto.createHash("sha256").update(refreshToken).digest("hex");
}

function formatUserResponse(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    grade: user.grade,
    government: user.government,
    parentNumber: user.parentNumber,
    userNumber: user.userNumber,
    isVerified: user.isVerified,
  };
}

// ── Auth Services ─────────────────────────────────────────────────────────────

const authServices = {
  login: async (data) => {
    const { email, password } = data;

    const user = await User.findOne({ email }).select("+password");

    if (!user) throw new AppError("Invalid email or password", 401);

    if (user.isBlocked)
      throw new AppError(
        "Your account has been suspended. Contact support.",
        403,
      );

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) throw new AppError("Invalid email or password", 401);

    if (!user.isVerified)
      throw new AppError(
        "Your account is pending admin approval. You will be notified once approved.",
        403,
      );

    const token = generateToken({ id: user._id, role: user.role });
    const refreshToken = generateRefreshToken({ id: user._id });

    user.refreshToken = hashRefreshToken(refreshToken);
    await user.save();

    const userResponse = formatUserResponse(user);
    return { token, refreshToken, userResponse };
  },

  register: async (data) => {
    const {
      email,
      name,
      password,
      government,
      grade,
      parentNumber,
      userNumber,
    } = data;

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      email,
      name,
      password: hashedPassword,
      government,
      grade,
      parentNumber,
      userNumber,
    });

    return {
      message:
        "Account created successfully. Your account is under review — the admin will approve it shortly.",
    };
  },

  refreshToken: async (refreshToken) => {
    const hashedRefreshToken = hashRefreshToken(refreshToken);

    const user = await User.findOne({
      refreshToken: hashedRefreshToken,
    }).select("+refreshToken");

    if (!user) throw new AppError("Invalid refresh token", 401);

    verifyRefreshToken(refreshToken);

    const token = generateToken({ id: user._id, role: user.role });
    const newRefreshToken = generateRefreshToken({ id: user._id });

    user.refreshToken = hashRefreshToken(newRefreshToken);
    await user.save();

    const userResponse = formatUserResponse(user);
    return { token, refreshToken: newRefreshToken, userResponse };
  },

  logout: async (refreshToken) => {
    const hashedRefreshToken = hashRefreshToken(refreshToken);

    const user = await User.findOne({
      refreshToken: hashedRefreshToken,
    }).select("+refreshToken");

    if (!user) throw new AppError("Invalid refresh token", 401);

    user.refreshToken = null;
    await user.save();

    return { message: "Logged out successfully." };
  },
};

export default authServices;
