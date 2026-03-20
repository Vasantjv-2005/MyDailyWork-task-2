const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://192.168.29.126:3000'],
  credentials: true
}));
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/Jobs");
const applicationRoutes = require("./routes/Applications");

app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);
app.use("/applications", applicationRoutes);

// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Job Board API running");
});

// Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});