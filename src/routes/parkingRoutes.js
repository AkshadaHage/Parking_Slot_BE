const express = require("express");
const router = express.Router();
const parkingController = require("../controllers/parkingController");
const { verifyToken, isAdmin, isUser, isUserOrAdmin } = require("../middleware/authMiddleware");

router.post("/", verifyToken, isAdmin, parkingController.addParkingSlot);

router.get("/", parkingController.getAllParkingSlots);

router.put("/:id", verifyToken, isUserOrAdmin, parkingController.updateAvailability);

module.exports = router;
