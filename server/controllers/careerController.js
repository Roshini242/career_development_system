const CareerPath = require('../models/CareerPath');

// @desc    Get all career paths
// @route   GET /api/careers
// @access  Public
exports.getCareers = async (req, res) => {
  try {
    const { category, minSalary, maxSalary, growthPotential, search, page = 1, limit = 12 } = req.query;

    const query = { isActive: true };

    if (category) query.category = category;
    if (growthPotential) query.growthPotential = growthPotential;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (minSalary) query['salaryRange.min'] = { $gte: Number(minSalary) };
    if (maxSalary) query['salaryRange.max'] = { $lte: Number(maxSalary) };

    const careers = await CareerPath.find(query)
      .populate('requiredSkills.skillId')
      .populate('relatedCareers', 'title category')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await CareerPath.countDocuments(query);

    res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      careers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single career path
// @route   GET /api/careers/:id
// @access  Public
exports.getCareer = async (req, res) => {
  try {
    const career = await CareerPath.findById(req.params.id)
      .populate('requiredSkills.skillId')
      .populate('relatedCareers');

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career path not found'
      });
    }

    res.status(200).json({
      success: true,
      career
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create career path
// @route   POST /api/careers
// @access  Private/Admin
exports.createCareer = async (req, res) => {
  try {
    req.body.createdBy = req.user.id;

    const career = await CareerPath.create(req.body);

    res.status(201).json({
      success: true,
      career
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update career path
// @route   PUT /api/careers/:id
// @access  Private/Admin
exports.updateCareer = async (req, res) => {
  try {
    const career = await CareerPath.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career path not found'
      });
    }

    res.status(200).json({
      success: true,
      career
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete career path
// @route   DELETE /api/careers/:id
// @access  Private/Admin
exports.deleteCareer = async (req, res) => {
  try {
    const career = await CareerPath.findByIdAndDelete(req.params.id);

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career path not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Career path deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get related careers
// @route   GET /api/careers/:id/related
// @access  Public
exports.getRelatedCareers = async (req, res) => {
  try {
    const career = await CareerPath.findById(req.params.id).populate('relatedCareers');

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career path not found'
      });
    }

    res.status(200).json({
      success: true,
      relatedCareers: career.relatedCareers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get required skills for career
// @route   GET /api/careers/:id/skills
// @access  Public
exports.getCareerSkills = async (req, res) => {
  try {
    const career = await CareerPath.findById(req.params.id)
      .populate('requiredSkills.skillId');

    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career path not found'
      });
    }

    res.status(200).json({
      success: true,
      skills: career.requiredSkills
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};