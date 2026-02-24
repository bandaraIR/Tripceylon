const express = require("express");
const router = express.Router();

const {
  getPublishedHotels,
  getHotelById,
} = require("../controllers/publicHotelController");

router.get("/", getPublishedHotels);
router.get("/:id", getHotelById);

module.exports = router;