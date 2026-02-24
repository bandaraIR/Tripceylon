const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    place: { type: String, required: true },
    placeType: { type: String, required: true },
    placeSlug: { type: String, required: true },

    ticketType: { type: String, required: true },
    ticketId: { type: Number, required: true },

    price: { type: Number, required: true },
    currency: { type: String, default: "LKR" },
    quantity: { type: Number, required: true },
    total: { type: Number, required: true },

    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },

    visitDate: { type: Date, required: true },
    specialRequests: { type: String },

    paymentMethod: { type: String, required: true },
    paymentStatus: { type: String, default: "paid" },

    status: { type: String, default: "confirmed" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);