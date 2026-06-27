const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/userController");
const { protect, requireRole } = require("../middleware/auth");

router.get("/", protect, requireRole("admin"), ctrl.getUsers);
router.put("/profile", protect, ctrl.updateProfile);
router.put("/:id/status", protect, requireRole("admin"), ctrl.updateUserStatus);
router.get("/:id/registrations", protect, requireRole("admin"), ctrl.getUserRegistrations);

module.exports = router;
