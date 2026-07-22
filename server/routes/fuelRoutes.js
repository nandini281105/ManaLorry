const express = require('express');
const router = express.Router();

// GET all fuel records
router.get('/', (req, res) => {
  res.json({ message: 'Fuel endpoint' });
});

module.exports = router;
