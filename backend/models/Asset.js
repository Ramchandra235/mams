const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  assetName: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['vehicle', 'weapon', 'ammo'], 
    required: true 
  },
  quantity: { type: Number, required: true, default: 0 },
  base: { type: String, required: true },
  assignedTo: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Asset', assetSchema);
