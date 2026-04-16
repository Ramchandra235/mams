const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const Transfer = require('../models/Transfer');
const { authorize } = require('../middleware/auth');

router.post('/', authorize(['Logistics']), async (req, res) => {
  try {
    const { assetId, toBase, quantity } = req.body;
    const numQty = Number(quantity);

    const fromAsset = await Asset.findById(assetId);
    if (!fromAsset) return res.status(404).json({ message: 'Asset not found' });
    if (fromAsset.quantity < numQty) return res.status(400).json({ message: 'Insufficient quantity to transfer' });

    fromAsset.quantity -= numQty;
    await fromAsset.save();

    let toAsset = await Asset.findOne({ assetName: fromAsset.assetName, base: toBase, type: fromAsset.type, assignedTo: null });
    
    if (toAsset) {
      toAsset.quantity += numQty;
      await toAsset.save();
    } else {
      toAsset = new Asset({ 
        assetName: fromAsset.assetName, 
        type: fromAsset.type, 
        quantity: numQty, 
        base: toBase 
      });
      await toAsset.save();
    }

    const transfer = new Transfer({
      assetId: fromAsset._id,
      fromBase: fromAsset.base,
      toBase,
      quantity: numQty
    });
    await transfer.save();

    res.json({ message: 'Transfer successful', transfer });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
