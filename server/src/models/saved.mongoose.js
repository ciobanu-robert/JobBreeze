const mongoose = require('mongoose');
const { SAVED_KINDS } = require('./enums');

const SavedSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    kind: {
      type: String,
      enum: SAVED_KINDS,
      required: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
    },
  },
  { collection: 'saved', timestamps: true },
);

SavedSchema.index(
  { owner: 1, job: 1 },
  {
    unique: true,
    partialFilterExpression: { kind: 'job' },
  },
);
SavedSchema.index(
  { owner: 1, application: 1 },
  {
    unique: true,
    partialFilterExpression: { kind: 'candidate' },
  },
);

const model = mongoose.model('Saved', SavedSchema);

module.exports = model;
