const express = require('express');
const router = express.Router();

// TODO: Implement settings routes
router.get('/', (req, res) => {
  res.json({ message: 'Settings endpoint - not implemented' });
});

module.exports = router;

