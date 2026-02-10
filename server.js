// Load environment variables
require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/products");
const serviceRoutes = require("./routes/services");

const app = express();

// Middleware
app.use(cors());          // Enable CORS for all requests
app.use(express.json());  // Parse JSON requests

// Connect to MongoDB using environment variable
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.log("MongoDB connection error:", err));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/services", serviceRoutes);

// Test route to check server
app.get("/", (req, res) => {
  res.send("LIZ COSMETICS API is running 🚀");
});

// Start server using PORT from .env or default 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
