const express = require('express');
const router = express.Router();

// TODO: Implement inventory routes
router.get('/', (req, res) => {
  res.json({ message: 'Inventory endpoint - not implemented' });
});

module.exports = router;

