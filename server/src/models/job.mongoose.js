const mongoose = require('mongoose');
const {
  WORK_TYPES,
  CONTRACTS,
  SENIORITIES,
  MODERATION_STATUSES,
  MODERATION_FLAGS,
  REJECTION_REASONS,
} = require('./enums');

const JobSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    workType: {
      type: String,
      enum: WORK_TYPES,
      required: true,
    },
    contract: {
      type: String,
      enum: CONTRACTS,
      required: true,
    },
    seniority: {
      type: String,
      enum: SENIORITIES,
      required: true,
    },
    salary: {
      min: { type: Number, min: 0 },
      max: { type: Number, min: 0 },
      currency: { type: String, default: 'EUR' },
    },
    description: { type: String, required: true },
    tags: [{ type: String, trim: true }],
    benefits: [{ type: String, trim: true }],
    applicantsCount: { type: Number, default: 0 },
    moderation: {
      status: {
        type: String,
        enum: MODERATION_STATUSES,
        default: 'pending',
      },
      flags: [{ type: String, enum: MODERATION_FLAGS }],
      submittedAt: { type: Date, default: Date.now },
      decidedAt: { type: Date },
      decidedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
      rejectionReason: {
        type: String,
        enum: REJECTION_REASONS,
      },
      note: { type: String },
    },
    publishedAt: { type: Date },
    closedAt: { type: Date },
  },
  { collection: 'jobs', timestamps: true },
);

JobSchema.index({
  'moderation.status': 1,
  publishedAt: -1,
});
JobSchema.index({ company: 1, createdAt: -1 });
JobSchema.index({
  title: 'text',
  description: 'text',
  tags: 'text',
});

const model = mongoose.model('Job', JobSchema);

module.exports = model;
