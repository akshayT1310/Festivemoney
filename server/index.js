
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { rateLimit } from "express-rate-limit";

import leadRoutes from "./routes/api.js";

dotenv.config();

const app = express();

app.disable("x-powered-by");

// Vercel production URL + local development URL
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map(origin => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(helmet());

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);

    const normalizedOrigin = origin.replace(/\/$/, "");

    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    return callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false
}));

app.use(express.json({ limit: "100kb" }));

app.use(express.urlencoded({
  extended: false,
  limit: "100kb"
}));

// Rate limits
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "FestiveMoney API is running",
    status: "healthy"
  });
});

// API routes
app.use("/api", apiLimiter);
app.use("/api/admin/login", loginLimiter);
app.use("/api/leads", leadLimiter);

app.use("/api", leadRoutes);

// Error handler
app.use((err, req, res, next) => {
  if (err.message === "Origin not allowed by CORS") {
    return res.status(403).json({
      success: false,
      error: "Origin not allowed"
    });
  }

  console.error("Server error:", err.message);

  return res.status(500).json({
    success: false,
    error: "Internal server error"
  });
});

// Local development server
// Vercel handles deployment through its Express integration.
if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`FestiveMoney server running on port ${PORT}`);
  });
}

export default app;
