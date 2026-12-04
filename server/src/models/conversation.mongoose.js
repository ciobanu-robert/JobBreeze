const mongoose = require('mongoose');

const ConversationSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
      unique: true,
    },
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    lastMessageAt: { type: Date },
    reportedAt: { type: Date },
  },
  { collection: 'conversations', timestamps: true },
);

ConversationSchema.index({
  candidate: 1,
  lastMessageAt: -1,
});
ConversationSchema.index({ company: 1, lastMessageAt: -1 });

const model = mongoose.model(
  'Conversation',
  ConversationSchema,
);

module.exports = model;
