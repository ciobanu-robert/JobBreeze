const mongoose = require('mongoose');

const AttachmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  size: { type: Number, required: true },
  type: { type: String, required: true },
  url: { type: String, required: true },
});

module.exports = AttachmentSchema;
