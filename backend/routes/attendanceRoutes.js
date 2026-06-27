const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/attendanceController");
const { protect, requireRole } = require("../middleware/auth");

router.get("/event/:id", protect, requireRole("admin"), ctrl.getAttendanceByEvent);
router.put("/:bookingId", protect, requireRole("admin"), ctrl.markAttendance);

module.exports = router;
