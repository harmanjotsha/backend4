const Feedback = require('../models/Feedback');

// @desc    Get feedbacks
// @route   GET /api/feedbacks
// @access  Private
const getFeedbacks = async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find({ user: req.user.id });
    res.status(200).json(feedbacks);
  } catch (error) {
    next(error);
  }
};

// @desc    Create feedback
// @route   POST /api/feedbacks
// @access  Private
const createFeedback = async (req, res, next) => {
  try {
    if (!req.body.title || !req.body.description) {
      res.status(400);
      throw new Error('Please add a title and description');
    }

    const feedback = await Feedback.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category || 'other',
      user: req.user.id,
    });

    res.status(201).json(feedback);
  } catch (error) {
    next(error);
  }
};

// @desc    Update feedback
// @route   PUT /api/feedbacks/:id
// @access  Private
const updateFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      res.status(404);
      throw new Error('Feedback not found');
    }

    // Check for user
    if (!req.user) {
      res.status(401);
      throw new Error('User not found');
    }

    // Make sure the logged in user matches the feedback user
    if (feedback.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    const updatedFeedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedFeedback);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete feedback
// @route   DELETE /api/feedbacks/:id
// @access  Private
const deleteFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      res.status(404);
      throw new Error('Feedback not found');
    }

    // Check for user
    if (!req.user) {
      res.status(401);
      throw new Error('User not found');
    }

    // Make sure the logged in user matches the feedback user
    if (feedback.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    await feedback.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFeedbacks,
  createFeedback,
  updateFeedback,
  deleteFeedback,
};
