const mongoose = require('mongoose');

const EvidenceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    createdAt: { type: Date, default: Date.now },
  },
  { collection: 'evidence' }
);

module.exports =
  mongoose.models.Evidence || mongoose.model('Evidence', EvidenceSchema);
