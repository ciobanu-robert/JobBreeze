const mongoose = require('mongoose');
const { MESSAGE_SENDER_ROLES } = require('./enums');
const AttachmentSchema = require('./attachment.schema');

const MessageSchema = new mongoose.Schema(
  {
    conversation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    senderRole: {
      type: String,
      enum: MESSAGE_SENDER_ROLES,
      required: true,
    },
    text: { type: String, default: '' },
    attachments: [AttachmentSchema],
    readAt: { type: Date },
  },
  { collection: 'messages', timestamps: true },
);

MessageSchema.index({ conversation: 1, createdAt: 1 });

const model = mongoose.model('Message', MessageSchema);

module.exports = model;
