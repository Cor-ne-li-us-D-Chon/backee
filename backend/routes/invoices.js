const express = require('express');
const router = express.Router();

// TODO: Implement invoice routes
router.get('/', (req, res) => {
  res.json({ message: 'Invoices endpoint - not implemented' });
});

module.exports = router;

