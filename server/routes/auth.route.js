import { Router } from "express";
import {
  login,
  register,
  refreshToken,
  logout,
} from "../controllers/auth.controller.js";
import { authLimiter } from "../middlewares/rateLimit.js";

const AuthRouter = Router();


AuthRouter.post("/login", authLimiter, login);
AuthRouter.post("/register", authLimiter, register);
AuthRouter.post("/refresh", refreshToken); 
AuthRouter.post("/logout", logout);

export default AuthRouter;
