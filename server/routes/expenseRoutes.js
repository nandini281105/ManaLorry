const express = require('express');
const router = express.Router();

// GET all expenses
router.get('/', (req, res) => {
  res.json({ message: 'Expense endpoint' });
});

module.exports = router;
