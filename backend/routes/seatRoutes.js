const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/seatController");
const { protect, requireRole } = require("../middleware/auth");

router.get("/event/:eventId", ctrl.getSeatsByEvent);
router.put("/:seatId", protect, requireRole("admin"), ctrl.updateSeat);

module.exports = router;
