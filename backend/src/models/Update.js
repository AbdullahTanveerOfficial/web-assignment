const mongoose = require("mongoose");

const updateSchema = new mongoose.Schema({
  campaignId: String,
  authorId: String,
  title: String,
  body: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Update", updateSchema);