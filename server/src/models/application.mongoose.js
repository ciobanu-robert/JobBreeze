const mongoose = require('mongoose');
const { APPLICATION_STATUSES } = require('./enums');

const ApplicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'pending',
    },
    coverLetter: { type: String, default: '' },
    statusChangedAt: { type: Date },
  },
  { collection: 'applications', timestamps: true },
);

ApplicationSchema.index(
  { job: 1, candidate: 1 },
  { unique: true },
);
ApplicationSchema.index({ candidate: 1, createdAt: -1 });
ApplicationSchema.index({ company: 1, status: 1 });

const model = mongoose.model(
  'Application',
  ApplicationSchema,
);

module.exports = model;
