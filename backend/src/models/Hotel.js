const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    city: { type: String, trim: true },
    address: { type: String, trim: true },

    description: { type: String, required: true, trim: true },

    pricePerNight: { type: Number, required: true, min: 0 },
    contactPhone: { type: String, trim: true },
    contactEmail: { type: String, trim: true },

    amenities: [{ type: String, trim: true }],

    // simplest image solution for now: store URLs
    images: [{ type: String, trim: true }],

    status: { type: String, enum: ["draft", "published"], default: "published" },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hotel", hotelSchema);