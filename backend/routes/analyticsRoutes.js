const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/analyticsController");
const { protect, requireRole } = require("../middleware/auth");

router.get("/dashboard", protect, requireRole("admin"), ctrl.getDashboardSummary);
router.get("/events", protect, requireRole("admin"), ctrl.getEventAnalytics);

module.exports = router;
