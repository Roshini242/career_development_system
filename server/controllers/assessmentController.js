const Assessment = require('../models/Assessment');
const AssessmentResult = require('../models/AssessmentResult');

// @desc    Get all assessments
// @route   GET /api/assessments
// @access  Public
exports.getAssessments = async (req, res) => {
  try {
    const { skillId } = req.query;

    const query = { isActive: true };
    if (skillId) query.skill = skillId;

    const assessments = await Assessment.find(query)
      .populate('skill', 'name category')
      .select('-questions.correctAnswer')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: assessments.length,
      assessments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single assessment
// @route   GET /api/assessments/:id
// @access  Public
exports.getAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id)
      .populate('skill', 'name category')
      .select('-questions.correctAnswer');

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }

    res.status(200).json({
      success: true,
      assessment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create assessment
// @route   POST /api/assessments
// @access  Private/Admin
exports.createAssessment = async (req, res) => {
  try {
    req.body.createdBy = req.user.id;

    const assessment = await Assessment.create(req.body);

    res.status(201).json({
      success: true,
      assessment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update assessment
// @route   PUT /api/assessments/:id
// @access  Private/Admin
exports.updateAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }

    res.status(200).json({
      success: true,
      assessment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete assessment
// @route   DELETE /api/assessments/:id
// @access  Private/Admin
exports.deleteAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findByIdAndDelete(req.params.id);

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Assessment deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Submit assessment
// @route   POST /api/assessments/:id/submit
// @access  Private
exports.submitAssessment = async (req, res) => {
  try {
    const { answers } = req.body;

    const assessment = await Assessment.findById(req.params.id);

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }

    let score = 0;
    const evaluatedAnswers = [];

    assessment.questions.forEach((question, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer === question.correctAnswer;
      
      if (isCorrect) {
        score += question.points;
      }

      evaluatedAnswers.push({
        questionId: question._id,
        selectedAnswer: userAnswer,
        isCorrect
      });
    });

    const percentage = (score / assessment.totalPoints) * 100;
    const passed = percentage >= assessment.passingScore;

    const result = await AssessmentResult.create({
      userId: req.user.id,
      assessmentId: req.params.id,
      score,
      totalPoints: assessment.totalPoints,
      percentage,
      passed,
      answers: evaluatedAnswers
    });

    const populatedResult = await AssessmentResult.findById(result._id)
      .populate('assessmentId', 'title skill')
      .populate({
        path: 'assessmentId',
        populate: {
          path: 'skill',
          select: 'name'
        }
      });

    res.status(201).json({
      success: true,
      result: populatedResult
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get user's assessment results
// @route   GET /api/assessments/results
// @access  Private
exports.getUserResults = async (req, res) => {
  try {
    const results = await AssessmentResult.find({ userId: req.user.id })
      .populate('assessmentId', 'title')
      .populate({
        path: 'assessmentId',
        populate: {
          path: 'skill',
          select: 'name category'
        }
      })
      .sort({ completedAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get specific assessment result
// @route   GET /api/assessments/results/:id
// @access  Private
exports.getResult = async (req, res) => {
  try {
    const result = await AssessmentResult.findById(req.params.id)
      .populate('assessmentId')
      .populate({
        path: 'assessmentId',
        populate: {
          path: 'skill',
          select: 'name category'
        }
      });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Result not found'
      });
    }

    if (result.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this result'
      });
    }

    res.status(200).json({
      success: true,
      result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};