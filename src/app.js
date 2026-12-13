import express from "express";
import serviceRoutes from "./routes/services.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandlers.js";

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// A small health endpoint is useful for checking whether the API is running.
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CampusConnect API is running"
  });
});

// Mount the service resource routes.
app.use("/api/services", serviceRoutes);

// Keep 404 and error handlers after all routes.
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
