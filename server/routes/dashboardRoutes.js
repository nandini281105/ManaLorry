const router = require("express").Router();
const { getStats, getRecentTrips, getRecentActivity, getMonthlyTrips } = require("../controllers/dashboardController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/stats", verifyToken, getStats);
router.get("/recent-trips", verifyToken, getRecentTrips);
router.get("/recent-activity", verifyToken, getRecentActivity);
router.get("/monthly-trips", verifyToken, getMonthlyTrips);

module.exports = router;
