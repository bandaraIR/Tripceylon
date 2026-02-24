const express = require("express");
const router = express.Router();

const { protect } = require("../middlewares/Authmiddlewares");
const bookingCtrl = require("../controllers/bookingController");

// create booking
router.post("/", protect, bookingCtrl.createBooking);

// get logged user's bookings
router.get("/my", protect, bookingCtrl.getMyBookings);

// get one booking by id
router.get("/:id", protect, bookingCtrl.getBookingById);

// cancel booking
router.patch("/:id/cancel", protect, bookingCtrl.cancelBooking);

module.exports = router;