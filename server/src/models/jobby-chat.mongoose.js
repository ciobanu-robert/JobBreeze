const mongoose = require('mongoose');
const { JOBBY_SENDERS } = require('./enums');
const AttachmentSchema = require('./attachment.schema');

const JobbyChatSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: { type: String, default: '' },
    messages: [
      {
        sender: {
          type: String,
          enum: JOBBY_SENDERS,
          required: true,
        },
        text: { type: String, default: '' },
        attachments: [AttachmentSchema],
        sentAt: { type: Date, default: Date.now },
      },
    ],
  },
  { collection: 'jobbyChats', timestamps: true },
);

JobbyChatSchema.index({ user: 1, updatedAt: -1 });

const model = mongoose.model('JobbyChat', JobbyChatSchema);

module.exports = model;
