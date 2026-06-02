const mongoose = require('mongoose');

const feedbackSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: [true, 'Please add a feedback title'],
    },
    description: {
      type: String,
      required: [true, 'Please add a feedback description'],
    },
    category: {
      type: String,
      required: [true, 'Please specify a category (e.g., bug, feature, improvement)'],
      enum: ['bug', 'feature', 'improvement', 'other'],
      default: 'other',
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Feedback', feedbackSchema);
