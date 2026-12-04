const mongoose = require('mongoose');
const {
  USER_ROLES,
  USER_STATUSES,
  USER_HISTORY_ACTIONS,
  LANGUAGES,
  THEMES,
} = require('./enums');

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    name: { type: String, required: true, trim: true },
    role: {
      type: String,
      enum: USER_ROLES,
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
    },
    onboarded: { type: Boolean, default: false },
    status: {
      type: String,
      enum: USER_STATUSES,
      default: 'active',
    },
    suspendedUntil: { type: Date },
    language: {
      type: String,
      enum: LANGUAGES,
      default: 'ro',
    },
    theme: {
      type: String,
      enum: THEMES,
      default: 'system',
    },
    preferences: {
      newMatches: { type: Boolean, default: true },
      applicationUpdates: { type: Boolean, default: true },
      jobRecommendations: { type: Boolean, default: true },
      productNews: { type: Boolean, default: false },
      newReports: { type: Boolean, default: true },
      discoverable: { type: Boolean, default: true },
      showPhone: { type: Boolean, default: false },
    },
    history: [
      {
        _id: false,
        date: { type: Date, default: Date.now },
        action: {
          type: String,
          enum: USER_HISTORY_ACTIONS,
          required: true,
        },
        note: { type: String },
      },
    ],
    lastActiveAt: { type: Date, default: Date.now },
  },
  { collection: 'users', timestamps: true },
);

UserSchema.index({ role: 1, status: 1 });

const model = mongoose.model('User', UserSchema);

module.exports = model;
