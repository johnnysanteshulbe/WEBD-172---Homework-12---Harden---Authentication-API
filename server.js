require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const helmet = require("helmet");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const errorHandler = require("./middleware/errorHandler");

const app = express();

const PORT = process.env.PORT || 3000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN;

// Check required environment variables
if (!process.env.JWT_SECRET || !process.env.MONGO_URI || !CLIENT_ORIGIN) {
  throw new Error("Required environment variables are missing.");
}

// 1. Helmet
app.use(helmet());

// 2. CORS
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === CLIENT_ORIGIN) {
        return callback(null, true);
      }

      return callback(null, false);
    },
  }),
);

// 3. JSON parsing
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Home route
app.get("/", (req, res) => {
  res.send("WEBD 172 Week 12 Secure Express API Demo");
});

// 4. Authentication routes
app.use("/api", authRoutes);

// 5. Centralized error handler
app.use(errorHandler);

// Start MongoDB and Express
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup error:", error.message);
    process.exit(1);
  }
};

startServer();
