import { asyncWrapper } from "../middlewares/errors.js";
import authServices from "../services/auth.services.js";

const COOKIE_BASE = {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
};

const ACCESS_TOKEN_MAX_AGE = 1 * 60 * 60 * 1000; // 1 hour  in ms
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days  in ms

function setAuthCookies(res, { token, refreshToken }) {
  res.cookie("token", token, { ...COOKIE_BASE, maxAge: ACCESS_TOKEN_MAX_AGE });
  res.cookie("refreshToken", refreshToken, {
    ...COOKIE_BASE,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });
}

// ── Controllers ───────────────────────────────────────────────────────────────
const login = asyncWrapper(async (req, res) => {
  const result = await authServices.login(req.body);
  setAuthCookies(res, result);

  res.status(200).json({ success: true, user: result.userResponse });
});

const register = asyncWrapper(async (req, res) => {
  const result = await authServices.register(req.body);


  res.status(201).json({ success: true, message: result.message });
});

const refreshToken = asyncWrapper(async (req, res) => {
  const refresh = req.cookies.refreshToken;
  const result = await authServices.refreshToken(refresh);
  setAuthCookies(res, result);

  res.status(200).json({ success: true, user: result.userResponse });
});

const logout = asyncWrapper(async (req, res) => {
  const refresh = req.cookies.refreshToken;
  await authServices.logout(refresh);

  res.clearCookie("token", COOKIE_BASE);
  res.clearCookie("refreshToken", COOKIE_BASE);

  res.status(200).json({ success: true, message: "Logged out successfully." });
});

export { login, register, refreshToken, logout };
