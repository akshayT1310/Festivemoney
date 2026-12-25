
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { rateLimit } from "express-rate-limit";

import leadRoutes from "./routes/api.js";

dotenv.config();

const app = express();

app.disable("x-powered-by");

// Environment
const isProduction = process.env.NODE_ENV === "production";

// Allowed origins for local development
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map(origin => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(helmet());

// CORS configuration
app.use(cors({
  origin(origin, callback) {
    // Production: frontend and backend use the same Vercel domain.
    // CORS is not required for same-origin browser requests.
    if (isProduction) {
      return callback(null, true);
    }

    // Allow non-browser requests
    if (!origin) {
      return callback(null, true);
    }

    const normalizedOrigin = origin.replace(/\/$/, "");

    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    console.error("Blocked CORS Origin:", normalizedOrigin);

    return callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false
}));

// Request body limits
app.use(express.json({ limit: "100kb" }));

app.use(express.urlencoded({
  extended: false,
  limit: "100kb"
}));

// General API rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many requests. Please try again later."
  }
});

// Admin login rate limit
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many login attempts. Please try again later."
  }
});

// Lead submission rate limit
const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many submissions. Please try again later."
  }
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
// Vercel handles production deployment.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`FestiveMoney server running on port ${PORT}`);
  });
}

export default app;
