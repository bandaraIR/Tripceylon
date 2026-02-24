const Hotel = require("../models/Hotel");

// GET /api/hotels (public - only published)
exports.getPublishedHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find({ status: "published" })
      .sort({ createdAt: -1 });

    res.json({ hotels });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/hotels/:id (single hotel)
exports.getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findOne({
      _id: req.params.id,
      status: "published",
    });

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    res.json({ hotel });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};