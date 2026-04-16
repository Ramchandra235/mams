const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const { auth } = require('../middleware/auth');

// GET all assets, with optional filters
router.get('/', auth, async (req, res) => {
  try {
    const { base, type } = req.query;
    let filter = {};
    if (base) filter.base = base;
    if (type) filter.type = type;

    const assets = await Asset.find(filter);
    res.json(assets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
