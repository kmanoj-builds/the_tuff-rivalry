import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import { env, isProduction } from "./config/environment.js";
import { apiRateLimiter } from "./middleware/rateLimiter.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { ApiResponse } from "./utils/ApiResponse.js";

import authRoutes from "./modules/auth/auth.routes.js";
import usersRoutes from "./modules/users/users.routes.js";
import playersRoutes from "./modules/players/players.routes.js";
import teamsRoutes from "./modules/teams/teams.routes.js";
import seriesRoutes from "./modules/series/series.routes.js";
import matchesRoutes from "./modules/matches/matches.routes.js";
import scoringRoutes from "./modules/scoring/scoring.routes.js";
import statisticsRoutes from "./modules/statistics/statistics.routes.js";
import awardsRoutes from "./modules/awards/awards.routes.js";
import galleryRoutes from "./modules/gallery/gallery.routes.js";
import commentsRoutes from "./modules/comments/comments.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";

const app = express();

// Security & core middleware
app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
if (!isProduction) {
  app.use(morgan("dev"));
}

// Health check
app.get("/api/v1/health", (_req, res) => {
  ApiResponse.send(res, 200, "Turf Rivalry API is running", {
    status: "ok",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// Rate limit API routes
app.use("/api/v1", apiRateLimiter);

// Feature module routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", usersRoutes);
app.use("/api/v1/players", playersRoutes);
app.use("/api/v1/teams", teamsRoutes);
app.use("/api/v1/series", seriesRoutes);
app.use("/api/v1/matches", matchesRoutes);
app.use("/api/v1/matches/:matchId/innings", scoringRoutes);
app.use("/api/v1/statistics", statisticsRoutes);
app.use("/api/v1/awards", awardsRoutes);
app.use("/api/v1/gallery", galleryRoutes);
app.use("/api/v1/comments", commentsRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
