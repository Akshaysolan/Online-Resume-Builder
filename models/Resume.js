const mongoose = require('mongoose');

// Define sub-schemas first
const educationSchema = new mongoose.Schema({
  institution: String,
  degree: String,
  field: String,
  startDate: String,
  endDate: String,
  gpa: String,
  description: String,
  current: Boolean
});

const experienceSchema = new mongoose.Schema({
  company: String,
  position: String,
  startDate: String,
  endDate: String,
  description: String,
  current: Boolean
});

const projectSchema = new mongoose.Schema({
  name: String,
  description: String,
  technologies: [String],
  demoUrl: String,
  githubUrl: String,
  startDate: String,
  endDate: String
});

const skillSchema = new mongoose.Schema({
  category: String,
  items: [String]
});

const certificationSchema = new mongoose.Schema({
  name: String,
  issuer: String,
  date: String,
  url: String
});

const languageSchema = new mongoose.Schema({
  language: String,
  proficiency: String
});

const shareableSchema = new mongoose.Schema({
  isPublic: { type: Boolean, default: false },
  shareId: { type: String, unique: true, sparse: true },
  expiresAt: Date,
  createdAt: Date
});

// Main Resume Schema (ONLY ONE DEFINITION)
const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  template: {
    type: String,
    default: 'classic',
    enum: ['classic', 'modern', 'minimal']
  },
  personalInfo: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    country: String,
    postalCode: String,
    linkedin: String,
    github: String,
    website: String,
    photo: String,
    summary: String
  },
  education: [educationSchema],
  experience: [experienceSchema],
  projects: [projectSchema],
  skills: [skillSchema],
  certifications: [certificationSchema],
  languages: [languageSchema],
  settings: {
    fontSize: {
      type: String,
      default: 'medium',
      enum: ['small', 'medium', 'large']
    },
    colorScheme: {
      primary: { type: String, default: '#2563eb' },
      secondary: { type: String, default: '#1e293b' },
      accent: { type: String, default: '#64748b' }
    },
    fontFamily: {
      type: String,
      default: 'Arial',
      enum: ['Arial', 'Helvetica', 'Georgia', 'Times New Roman', 'Verdana']
    }
  },
  shareable: shareableSchema
}, {
  timestamps: true
});

// Index for better performance
resumeSchema.index({ user: 1, createdAt: -1 });
resumeSchema.index({ 'shareable.shareId': 1 });

module.exports = mongoose.model('Resume', resumeSchema);