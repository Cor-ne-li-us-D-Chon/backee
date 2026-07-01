const express = require('express');
const router = express.Router();

// TODO: Implement employee routes
router.get('/', (req, res) => {
  res.json({ message: 'Employees endpoint - not implemented' });
});

module.exports = router;

