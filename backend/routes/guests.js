const express = require('express');
const router = express.Router();

// TODO: Implement guest routes
router.get('/', (req, res) => {
  res.json({ message: 'Guests endpoint - not implemented' });
});

module.exports = router;

