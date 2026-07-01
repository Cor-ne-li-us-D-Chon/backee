const express = require('express');
const router = express.Router();

// TODO: Implement restaurant routes
router.get('/', (req, res) => {
  res.json({ message: 'Restaurant endpoint - not implemented' });
});

module.exports = router;

