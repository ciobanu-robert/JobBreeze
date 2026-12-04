const mongoose = require('mongoose');
const {
  TEAM_PERMISSIONS,
  MEMBER_STATUSES,
} = require('./enums');

const TeamMemberSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    title: { type: String, default: '' },
    isOwner: { type: Boolean, default: false },
    permissions: [{ type: String, enum: TEAM_PERMISSIONS }],
    allJobs: { type: Boolean, default: true },
    jobs: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    ],
    status: {
      type: String,
      enum: MEMBER_STATUSES,
      default: 'invited',
    },
    invitedAt: { type: Date, default: Date.now },
    lastActiveAt: { type: Date, default: null },
  },
  { collection: 'teamMembers', timestamps: true },
);

TeamMemberSchema.index(
  { company: 1, email: 1 },
  { unique: true },
);
TeamMemberSchema.index({ user: 1 });

const model = mongoose.model(
  'TeamMember',
  TeamMemberSchema,
);

module.exports = model;
