const express = require('express');
const router = express.Router();

// GET all maintenance records
router.get('/', (req, res) => {
  res.json({ message: 'Maintenance endpoint' });
});

module.exports = router;
