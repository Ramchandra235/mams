const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const Assignment = require('../models/Assignment');
const { authorize } = require('../middleware/auth');

router.post('/', authorize(['Commander']), async (req, res) => {
  try {
    const { assetId, assignedTo, quantity, type } = req.body; // type: 'assigned' or 'expended'
    const numQty = Number(quantity);

    const asset = await Asset.findById(assetId);
    if (!asset) return res.status(404).json({ message: 'Asset not found' });
    if (asset.quantity < numQty) return res.status(400).json({ message: 'Insufficient quantity' });

    // Deduct from the main asset
    asset.quantity -= numQty;
    await asset.save();

    if (type === 'assigned') {
      let assignedAsset = await Asset.findOne({ assetName: asset.assetName, assignedTo, base: asset.base, type: asset.type });
      if (assignedAsset) {
        assignedAsset.quantity += numQty;
        await assignedAsset.save();
      } else {
        assignedAsset = new Asset({
          assetName: asset.assetName,
          type: asset.type,
          quantity: numQty,
          base: asset.base,
          assignedTo
        });
        await assignedAsset.save();
      }
    }
    // If 'expended', we don't recreate the asset. It's just consumed.

    const assignment = new Assignment({
      assetId: asset._id,
      assignedTo: assignedTo || 'N/A', // Expended might not have specific assignedTo
      quantity: numQty,
      type
    });
    await assignment.save();

    res.json({ message: 'Assignment/Expenditure successful', assignment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
