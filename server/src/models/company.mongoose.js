const mongoose = require('mongoose');
const { COMPANY_STATUSES, WORK_TYPES } = require('./enums');

const CompanySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    industry: { type: String, default: '' },
    location: { type: String, default: '' },
    size: { type: String, default: '' },
    founded: { type: String, default: '' },
    about: { type: String, default: '' },
    logoUrl: { type: String },
    links: {
      linkedin: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    workModel: {
      type: String,
      enum: WORK_TYPES,
      default: 'Hybrid',
    },
    perks: [{ type: String, trim: true }],
    verification: {
      cui: { type: String },
      legalName: { type: String },
      registrationNumber: { type: String },
      address: { type: String },
      city: { type: String },
      registeredAt: { type: String },
      caenCode: { type: String },
      legalForm: { type: String },
      status: { type: String, enum: COMPANY_STATUSES },
      verifiedAt: { type: Date },
    },
    recruiter: {
      fullName: { type: String, default: '' },
      role: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
    },
  },
  { collection: 'companies', timestamps: true },
);

CompanySchema.index(
  { 'verification.cui': 1 },
  {
    unique: true,
    partialFilterExpression: {
      'verification.cui': { $type: 'string' },
    },
  },
);

const model = mongoose.model('Company', CompanySchema);

module.exports = model;
