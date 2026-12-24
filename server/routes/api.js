
import express from "express";
import jwt from "jsonwebtoken";

import {
  createLead,
  listLeads,
  stats
} from "../controllers/leadController.js";

import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "FestiveMoney API is running",
    status: "healthy"
  });
});

router.post("/admin/login", (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      !email ||
      !password ||
      email.trim().toLowerCase() !==
        process.env.ADMIN_EMAIL?.trim().toLowerCase() ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        error: "JWT_SECRET is not configured"
      });
    }

    const token = jwt.sign(
      { email: process.env.ADMIN_EMAIL },
      process.env.JWT_SECRET,
      { expiresIn: "12h" }
    );

    return res.json({ success: true, token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Login failed" });
  }
});

router.post("/leads", createLead);
router.get("/admin/leads", requireAdmin, listLeads);
router.get("/admin/stats", requireAdmin, stats);

export default router;
