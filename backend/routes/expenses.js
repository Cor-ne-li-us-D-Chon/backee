const express = require('express');
const router = express.Router();

// TODO: Implement expense routes
router.get('/', (req, res) => {
  res.json({ message: 'Expenses endpoint - not implemented' });
});

module.exports = router;

