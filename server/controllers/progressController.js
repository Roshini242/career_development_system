const UserProgress = require('../models/UserProgress');

// @desc    Get user's progress
// @route   GET /api/progress
// @access  Private
exports.getAllProgress = async (req, res) => {
  try {
    const { status } = req.query;

    const query = { userId: req.user.id };

    if (status) query.status = status;

    const progress = await UserProgress.find(query)
      .populate('resourceId', 'title type url provider thumbnail')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: progress.length,
      progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get progress for specific resource
// @route   GET /api/progress/:resourceId
// @access  Private
exports.getProgress = async (req, res) => {
  try {
    const progress = await UserProgress.findOne({
      userId: req.user.id,
      resourceId: req.params.resourceId
    }).populate('resourceId', 'title type url provider');

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress not found'
      });
    }

    res.status(200).json({
      success: true,
      progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Track new resource
// @route   POST /api/progress
// @access  Private
exports.createProgress = async (req, res) => {
  try {
    const { resourceId, status, progress: progressValue } = req.body;

    const existingProgress = await UserProgress.findOne({
      userId: req.user.id,
      resourceId
    });

    if (existingProgress) {
      return res.status(400).json({
        success: false,
        message: 'Resource already being tracked'
      });
    }

    const newProgress = await UserProgress.create({
      userId: req.user.id,
      resourceId,
      status: status || 'Bookmarked',
      progress: progressValue || 0,
      startedAt: status === 'In Progress' ? Date.now() : undefined
    });

    const populatedProgress = await UserProgress.findById(newProgress._id)
      .populate('resourceId', 'title type url provider');

    res.status(201).json({
      success: true,
      progress: populatedProgress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update progress
// @route   PUT /api/progress/:id
// @access  Private
exports.updateProgress = async (req, res) => {
  try {
    let progress = await UserProgress.findById(req.params.id);

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress not found'
      });
    }

    if (progress.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this progress'
      });
    }

    const { status, progress: progressValue, notes, rating } = req.body;

    if (status) {
      progress.status = status;
      if (status === 'In Progress' && !progress.startedAt) {
        progress.startedAt = Date.now();
      }
      if (status === 'Completed') {
        progress.completedAt = Date.now();
        progress.progress = 100;
      }
    }

    if (progressValue !== undefined) progress.progress = progressValue;
    if (notes) progress.notes = notes;
    if (rating) progress.rating = rating;

    await progress.save();

    progress = await UserProgress.findById(progress._id)
      .populate('resourceId', 'title type url provider');

    res.status(200).json({
      success: true,
      progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove tracked resource
// @route   DELETE /api/progress/:id
// @access  Private
exports.deleteProgress = async (req, res) => {
  try {
    const progress = await UserProgress.findById(req.params.id);

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress not found'
      });
    }

    if (progress.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this progress'
      });
    }

    await progress.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Progress deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};