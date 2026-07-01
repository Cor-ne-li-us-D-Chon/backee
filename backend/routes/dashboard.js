const express = require('express');
const router = express.Router();

// TODO: Implement dashboard routes
router.get('/', (req, res) => {
  res.json({ message: 'Dashboard endpoint - not implemented' });
});

module.exports = router;

