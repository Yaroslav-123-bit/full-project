import express from "express";

import sessionMiddleware from "./middlewares/session.js";
import logRequests from "./middlewares/logger.js";
import errorHandler from "./middlewares/errorHandler.js";

import userRoutes from "./routes/userRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";

const app = express();

// Request logging
app.use(logRequests);

// Request body parsing
app.use(express.json());
app.use(express.text());

// Session management
app.use(sessionMiddleware);

// Main route
app.get("/", (req, res) => {
  res.send("Get root route");
});

// User routes
app.use("/users", userRoutes);

// Article routes
app.use("/articles", articleRoutes);

// Logout route
app.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }

    res.clearCookie("connect.sid");
    res.send("Session ended successfully");
  });
});

// Error handler - must be last
app.use(errorHandler);

export default app;
