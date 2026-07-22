const express = require("express");
const router = express.Router();

const {
  addDriver,
  getDrivers,
  updateDriver,
  getDriverCount,
} = require("../controllers/driverControllers");
router.post("/add-driver", addDriver);
router.get("/", getDrivers);
router.put("/:id", updateDriver);
router.get("/count", getDriverCount);

module.exports = router;