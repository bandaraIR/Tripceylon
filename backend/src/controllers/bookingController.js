const Booking = require("../models/Booking");

// POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const {
      place,
      placeType,
      placeSlug,
      ticketType,
      ticketId,
      price,
      currency,
      quantity,
      total,
      fullName,
      email,
      phone,
      visitDate,
      specialRequests,
      paymentMethod,
    } = req.body;

    if (!place || !ticketType || !fullName || !email || !phone || !visitDate) {
      return res.status(400).json({ message: "Missing required booking fields." });
    }

    const qty = Number(quantity);
    const unitPrice = Number(price);
    const calcTotal = unitPrice * qty;

    if (!Number.isFinite(qty) || qty < 1) {
      return res.status(400).json({ message: "Invalid quantity." });
    }

    // allow small mismatch (optional)
    if (Number(total) !== calcTotal) {
      return res.status(400).json({ message: "Invalid pricing data." });
    }

    const booking = await Booking.create({
      user: req.user._id, // because protect middleware sets req.user
      place,
      placeType,
      placeSlug,
      ticketType,
      ticketId,
      price: unitPrice,
      currency,
      quantity: qty,
      total: calcTotal,
      fullName,
      email,
      phone,
      visitDate: new Date(visitDate),
      specialRequests: specialRequests || "",
      paymentMethod: paymentMethod || "cash",
      paymentStatus: paymentMethod === "card" ? "paid" : "pending",
      status: "confirmed",
    });

    return res.status(201).json({ message: "Booking confirmed successfully.", booking });
  } catch (err) {
    console.error("createBooking error:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// GET /api/bookings/my
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(bookings);
  } catch (err) {
    console.error("getMyBookings error:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// GET /api/bookings/:id
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: "Booking not found." });

    // only owner can view
    if (booking.user?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized." });
    }

    return res.json(booking);
  } catch (err) {
    console.error("getBookingById error:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

// PATCH /api/bookings/:id/cancel
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found." });

    if (booking.user?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized." });
    }

    booking.status = "cancelled";
    await booking.save();

    return res.json({ message: "Booking cancelled.", booking });
  } catch (err) {
    console.error("cancelBooking error:", err);
    return res.status(500).json({ message: "Server error." });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
};