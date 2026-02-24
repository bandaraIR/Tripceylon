const Hotel = require("../models/Hotel");

// POST /api/admin/hotels  (admin only)
exports.createHotel = async (req, res) => {
  try {
    const {
      name,
      district,
      city,
      address,
      description,
      pricePerNight,
      contactPhone,
      contactEmail,
      amenities,
      images,
      status,
    } = req.body;

    if (!name || !district || !description || pricePerNight === undefined) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    const hotel = await Hotel.create({
      name,
      district,
      city,
      address,
      description,
      pricePerNight,
      contactPhone,
      contactEmail,
      amenities: Array.isArray(amenities)
        ? amenities
        : typeof amenities === "string" && amenities.length
        ? amenities.split(",").map((a) => a.trim()).filter(Boolean)
        : [],
      images: Array.isArray(images)
        ? images
        : typeof images === "string" && images.length
        ? images.split(",").map((i) => i.trim()).filter(Boolean)
        : [],
      status: status || "published",
      createdBy: req.user._id,
    });

    res.status(201).json({ message: "Hotel created", hotel });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/hotels  (admin only)
exports.getAllHotelsAdmin = async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    res.json({ hotels });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};