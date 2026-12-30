
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(express.json({ limit: "10kb" }));
app.use("/api/users",userRoutes)
// Root Route
app.get("/", (req, res) => {
  res.send("Fitness Club Server is running");
});

// API Health Check
app.get("/api/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState;

  res.status(200).json({
    success: true,
    message: "Fitness Club API is running",

    database:
      dbStatus === 1 ? "connected" : "disconnected",
  });
});

// Start Server
const startServer = async () => {
  try {
    // First connect database
    await connectDB();

    // Then start Express Server
    app.listen(PORT, () => {
      console.log(
        `Server is running on port ${PORT}`
      );
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
