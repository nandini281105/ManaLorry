const express = require('express');
const router = express.Router();

// GET all bookings
router.get('/', (req, res) => {
  res.json({ message: 'Booking endpoint' });
});

module.exports = router;
