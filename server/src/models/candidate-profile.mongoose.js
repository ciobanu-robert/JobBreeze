const mongoose = require('mongoose');

const ProfileEntrySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subtitle: { type: String, default: '', trim: true },
  startDate: { type: String, default: '' },
  endDate: { type: String, default: null },
  description: { type: String, default: '' },
});

const CandidateProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    fullName: { type: String, default: '', trim: true },
    headline: { type: String, default: '', trim: true },
    location: { type: String, default: '', trim: true },
    phone: { type: String, default: '' },
    yearsOfExperience: { type: Number, default: 0, min: 0 },
    about: { type: String, default: '' },
    avatarUrl: { type: String, default: null },
    links: {
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    experience: [ProfileEntrySchema],
    education: [ProfileEntrySchema],
    projects: [ProfileEntrySchema],
    certifications: [ProfileEntrySchema],
    skills: [{ type: String, trim: true }],
    languages: [{ type: String, trim: true }],
    cv: {
      fileName: { type: String },
      url: { type: String },
      uploadedAt: { type: Date },
    },
    coverLetter: { type: String, default: '' },
  },
  { collection: 'candidateProfiles', timestamps: true },
);

CandidateProfileSchema.index({ skills: 1 });
CandidateProfileSchema.index({ location: 1 });

const model = mongoose.model(
  'CandidateProfile',
  CandidateProfileSchema,
);

module.exports = model;
