const express = require("express");
const router = express.Router();

const {
  addDriver,
  getDrivers,
  updateDriver,
} = require("../controllers/driverControllers");

router.post("/add-driver", addDriver);
router.get("/", getDrivers);
router.put("/:id", updateDriver);

module.exports = router;