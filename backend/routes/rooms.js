const express = require('express');
const router = express.Router();

// TODO: Implement room routes
router.get('/', (req, res) => {
  res.json({ message: 'Rooms endpoint - not implemented' });
});

module.exports = router;

