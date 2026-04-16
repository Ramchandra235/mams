const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const Purchase = require('../models/Purchase');
const { authorize } = require('../middleware/auth');

router.post('/', authorize(['Logistics']), async (req, res) => {
  try {
    const { assetName, type, quantity, base } = req.body;
    
    // Check if asset already exists at base
    let asset = await Asset.findOne({ assetName, base, type });
    if (asset) {
      asset.quantity += Number(quantity);
      await asset.save();
    } else {
      asset = new Asset({ assetName, type, quantity, base });
      await asset.save();
    }
    
    const purchase = new Purchase({
      assetId: asset._id,
      quantity,
      purchasedBy: req.user.id
    });
    await purchase.save();
    
    res.json({ message: 'Purchase successful', asset });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
