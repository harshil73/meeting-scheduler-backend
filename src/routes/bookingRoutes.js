const express = require("express");
const {
  createBooking,
  getBookingsByRoom,
  getBookingsByDate,
  updateBooking,
  deleteBooking,
} = require("../controllers/bookingController.js")

const router = express.Router();

router.post("/", createBooking);
router.get("/room/:roomId", getBookingsByRoom);
router.get("/date/:date", getBookingsByDate);
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);

module.exports = router;
