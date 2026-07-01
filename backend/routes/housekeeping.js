const express = require('express');
const router = express.Router();

// TODO: Implement housekeeping routes
router.get('/', (req, res) => {
  res.json({ message: 'Housekeeping endpoint - not implemented' });
});

module.exports = router;

