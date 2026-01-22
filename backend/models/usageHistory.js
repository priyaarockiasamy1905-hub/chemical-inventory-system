const mongoose = require("mongoose");

const usageSchema = new mongoose.Schema({
  chemicalId: { type: mongoose.Schema.Types.ObjectId, ref: "Chemical" },
  userName: String,
  quantityUsed: Number,
  experimentName: String,
  dateTime: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UsageHistory", usageSchema);
