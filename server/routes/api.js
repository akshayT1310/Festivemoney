
import express from "express";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";

import {
  createLead,
  listLeads,
  stats
} from "../controllers/leadController.js";

import {
  createContactInquiry,
  listContactInquiries,
  updateContactInquiryStatus
} from "../controllers/contactInquiryController.js";

import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Contact form submission rate limit
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many inquiries. Please try again later."
  }
});

// Health check
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "FestiveMoney API is running",
    status: "healthy"
  });
});

// Admin login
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

    return res.json({
      success: true,
      token
    });
  } catch (error) {
    console.error("Admin login error:", error.message);

    return res.status(500).json({
      error: "Login failed"
    });
  }
});

// Existing Leads APIs - unchanged
router.post("/leads", createLead);
router.get("/admin/leads", requireAdmin, listLeads);
router.get("/admin/stats", requireAdmin, stats);

// Contact Inquiry APIs
router.post(
  "/contact-inquiries",
  contactLimiter,
  createContactInquiry
);

router.get(
  "/admin/contact-inquiries",
  requireAdmin,
  listContactInquiries
);

router.patch(
  "/admin/contact-inquiries/:id/status",
  requireAdmin,
  updateContactInquiryStatus
);

export default router;
