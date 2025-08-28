const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: { type: String, enum: ["Lost", "Found"] },
  status: { 
    type: String, 
    enum: ["Pending", "Approved", "Claimed"], 
    default: "Pending" 
  },
  claimantId: { type: String, default: null },
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);
