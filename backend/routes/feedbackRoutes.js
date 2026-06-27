const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/feedbackController");
const { protect, requireRole } = require("../middleware/auth");

router.post("/", protect, ctrl.submitFeedback);
router.get("/", protect, requireRole("admin"), ctrl.getAllFeedback);
router.get("/event/:id", protect, requireRole("admin"), ctrl.getFeedbackByEvent);

module.exports = router;
