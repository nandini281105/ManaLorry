const express = require('express');
const router = express.Router();

// GET all notifications
router.get('/', (req, res) => {
  const driverId = req.query.driver_id;
  // Placeholder data – in a real app this would query the database
  const sampleNotifications = [
    { id: 1, driver_id: driverId, message: 'New trip assigned', created_at: new Date().toISOString(), is_read: false },
    { id: 2, driver_id: driverId, message: 'Fuel level low', created_at: new Date().toISOString(), is_read: true },
  ];
  res.json(sampleNotifications);
});

module.exports = router;
