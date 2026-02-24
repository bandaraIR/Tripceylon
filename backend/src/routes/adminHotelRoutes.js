const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middlewares/Authmiddlewares");
const {
  createHotel,
  getAllHotelsAdmin,
} = require("../controllers/adminHotelController");

router.post("/", protect, adminOnly, createHotel);
router.get("/", protect, adminOnly, getAllHotelsAdmin);

module.exports = router;