const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/eventController");
const { protect, requireRole } = require("../middleware/auth");

router.get("/", ctrl.getEvents);
router.get("/:id", ctrl.getEventById);
router.post("/", protect, requireRole("admin"), ctrl.createEvent);
router.put("/:id", protect, requireRole("admin"), ctrl.updateEvent);
router.delete("/:id", protect, requireRole("admin"), ctrl.deleteEvent);

module.exports = router;
