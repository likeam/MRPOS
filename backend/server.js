import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import { createServer } from "http";

import connectDB from "./config/database.js";
// import logger from "./middleware/logger.js";
import apiRoutes from "./routes/index.js";
// import { initSocket } from "./utils/socket.js";

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();
// const server = createServer(app);

// Initialize socket.io
// initSocket(server);

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
// app.use(logger);

// Routes
app.use("/api", apiRoutes);

// Health check endpoint
// app.get("/health", (req, res) => {
//   res.json({ status: "OK", message: "Server is running" });
// });

// 404 handler
// app.use("*", (req, res) => {
//   res.status(404).json({ message: "Route not found" });
// });

// Error handler
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ message: "Something went wrong!" });
// });

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
