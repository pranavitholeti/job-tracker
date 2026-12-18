const mongoose = require('mongoose');

const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [100, 'Company must be 100 characters or fewer'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [100, 'Role must be 100 characters or fewer'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: '{VALUE} is not a valid status' },
      default: 'Applied',
    },
    appliedOn: { type: Date, default: Date.now },
    jobUrl: {
      type: String,
      trim: true,
      match: [/^https?:\/\/\S+$/i, 'Job URL must start with http:// or https://'],
    },
    notes: { type: String, trim: true, maxlength: [1000, 'Notes must be 1000 characters or fewer'] },
  },
  { timestamps: true }
);

applicationSchema.index({ status: 1, appliedOn: -1 });

module.exports = mongoose.model('Application', applicationSchema);
module.exports.STATUSES = STATUSES;
