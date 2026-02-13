const LearningResource = require('../models/LearningResource');
const User = require('../models/User');

// @desc    Get all resources
// @route   GET /api/resources
// @access  Public
exports.getResources = async (req, res) => {
  try {
    const { type, difficulty, isFree, search, skillId, page = 1, limit = 12 } = req.query;

    const query = { isActive: true };

    if (type) query.type = type;
    if (difficulty) query.difficulty = difficulty;
    if (isFree !== undefined) query['price.isFree'] = isFree === 'true';
    if (skillId) query.skillsCovered = skillId;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { provider: { $regex: search, $options: 'i' } }
      ];
    }

    const resources = await LearningResource.find(query)
      .populate('skillsCovered', 'name category')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await LearningResource.countDocuments(query);

    res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      resources
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single resource
// @route   GET /api/resources/:id
// @access  Public
exports.getResource = async (req, res) => {
  try {
    const resource = await LearningResource.findById(req.params.id)
      .populate('skillsCovered', 'name category');

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found'
      });
    }

    res.status(200).json({
      success: true,
      resource
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create resource
// @route   POST /api/resources
// @access  Private/Admin
exports.createResource = async (req, res) => {
  try {
    req.body.createdBy = req.user.id;

    const resource = await LearningResource.create(req.body);

    res.status(201).json({
      success: true,
      resource
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update resource
// @route   PUT /api/resources/:id
// @access  Private/Admin
exports.updateResource = async (req, res) => {
  try {
    const resource = await LearningResource.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found'
      });
    }

    res.status(200).json({
      success: true,
      resource
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete resource
// @route   DELETE /api/resources/:id
// @access  Private/Admin
exports.deleteResource = async (req, res) => {
  try {
    const resource = await LearningResource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({
        success: false,
        message: 'Resource not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Resource deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get featured resources
// @route   GET /api/resources/featured
// @access  Public
exports.getFeaturedResources = async (req, res) => {
  try {
    const resources = await LearningResource.find({ featured: true, isActive: true })
      .populate('skillsCovered', 'name category')
      .limit(6);

    res.status(200).json({
      success: true,
      count: resources.length,
      resources
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get recommended resources for user
// @route   GET /api/resources/recommended
// @access  Private
exports.getRecommendedResources = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('targetCareerPath')
      .populate('profile.skills.skillId');

    if (!user.targetCareerPath) {
      return res.status(200).json({
        success: true,
        resources: [],
        message: 'Please set a target career path to get recommendations'
      });
    }

    const targetCareer = await user.targetCareerPath.populate('requiredSkills.skillId');
    
    const userSkillIds = user.profile.skills.map(s => s.skillId._id.toString());
    
    const requiredSkillIds = targetCareer.requiredSkills
      .filter(rs => !userSkillIds.includes(rs.skillId._id.toString()))
      .map(rs => rs.skillId._id);

    const resources = await LearningResource.find({
      skillsCovered: { $in: requiredSkillIds },
      isActive: true
    })
      .populate('skillsCovered', 'name category')
      .limit(10);

    res.status(200).json({
      success: true,
      count: resources.length,
      resources
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};