import express from "express";
import { googleCallback, googleLogin } from "../controllers/authentication.controller.js";

const authRoutes = express.Router();

authRoutes.get("/google", googleLogin)
authRoutes.get("/google/callback", googleCallback)

export { authRoutes };