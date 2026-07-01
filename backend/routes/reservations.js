const express = require('express');
const router = express.Router();

// TODO: Implement reservation routes
router.get('/', (req, res) => {
  res.json({ message: 'Reservations endpoint - not implemented' });
});

module.exports = router;

