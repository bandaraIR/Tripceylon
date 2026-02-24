const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./src/routes/authRoutes");
const bookingRoutes = require("./src/routes/bookingRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const adminHotelRoutes = require("./src/routes/adminHotelRoutes");
const publicHotelRoutes = require("./src/routes/publicHotelRoutes");

const app = express(); // ✅ app must be created BEFORE app.use

app.use(cors());
app.use(express.json());

// ✅ Routes
app.get("/", (req, res) => {
  res.json({ message: "Backend API working ✅" });
});

app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/admin/hotels", adminHotelRoutes);
app.use("/api/hotels", publicHotelRoutes);

const PORT = process.env.PORT || 5000;

// ✅ Mongo connect + start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });