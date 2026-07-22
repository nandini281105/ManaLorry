const express = require('express');
const router = express.Router();

// GET all customers
router.get('/', (req, res) => {
  res.json({ message: 'Customer endpoint' });
});

module.exports = router;
