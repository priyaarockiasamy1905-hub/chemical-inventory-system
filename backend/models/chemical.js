const mongoose = require("mongoose");

const chemicalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  formula: String,
  category: String,
  quantityAvailable: { type: Number, required: true },
  expiryDate: Date,
  hazardLevel: String,
  storageLocation: String
});

module.exports = mongoose.model("Chemical", chemicalSchema);
