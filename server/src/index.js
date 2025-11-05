// server/src/index.js

import express from "express";
import http from "http";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { initSocket } from "./sockets/socketHandler.js";
import connectDB from "./config/db.js";
import postRoutes from "./routes/postRoutes.js";
import replyRoutes from "./routes/replyRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./utils/errorHandler.js";
import { PORT, ENABLE_SOCKET, CLIENT_ORIGIN } from "./config/env.js";

dotenv.config();

// ✅ Create Express app
const app = express();

// ✅ Middleware
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());
app.use(helmet());

// ✅ Connect to MongoDB
connectDB();

// ✅ Routes
app.get("/", (req, res) => {
  res.send("🚀 Learnato Forum Microservice is running...");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/replies", replyRoutes);

// ✅ Error handler middleware
app.use(errorHandler);

// ✅ Create HTTP server for both Express and Socket.io
const server = http.createServer(app);

// ✅ Start server
server.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

// ✅ Initialize Socket.io if enabled
if (ENABLE_SOCKET) {
  initSocket(server);
}
