import { Router } from "express";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts — try again in 15 minutes" },
  skipSuccessfulRequests: true,
});

router.post("/auth/login", loginLimiter, (req, res) => {
  const { password } = req.body as { password?: string };
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    req.log.error("ADMIN_PASSWORD env var is not set");
    res.status(500).json({ error: "Server misconfiguration" });
    return;
  }

  if (!password || password !== adminPassword) {
    res.status(401).json({ error: "Invalid password" });
    return;
  }

  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    req.log.error("SESSION_SECRET env var is not set");
    res.status(500).json({ error: "Server misconfiguration" });
    return;
  }

  const token = jwt.sign({ role: "admin" }, secret, { expiresIn: "7d" });
  res.json({ token });
});

router.get("/auth/me", requireAuth, (_req, res) => {
  res.json({ authenticated: true, role: "admin" });
});

export default router;
