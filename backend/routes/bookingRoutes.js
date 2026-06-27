const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/bookingController");
const { protect, requireRole } = require("../middleware/auth");

router.post("/", protect, ctrl.createBooking);
router.get("/user", protect, ctrl.getUserBookings);
router.get("/event/:eventId", protect, requireRole("admin"), ctrl.getBookingsByEvent);
router.delete("/:id", protect, ctrl.cancelBooking);

module.exports = router;
