const User = require('../models/User');
const Goal = require('../models/Goal');
const UserProgress = require('../models/UserProgress');
const AssessmentResult = require('../models/AssessmentResult');
const CareerPath = require('../models/CareerPath');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('profile.skills.skillId')
      .populate('targetCareerPath');

    const totalSkills = user.profile.skills.length;
    
    const goalsCount = await Goal.countDocuments({ userId: req.user.id });
    const activeGoals = await Goal.countDocuments({ 
      userId: req.user.id, 
      status: 'In Progress' 
    });
    const completedGoals = await Goal.countDocuments({ 
      userId: req.user.id, 
      status: 'Completed' 
    });

    const resourcesCompleted = await UserProgress.countDocuments({
      userId: req.user.id,
      status: 'Completed'
    });
    const resourcesInProgress = await UserProgress.countDocuments({
      userId: req.user.id,
      status: 'In Progress'
    });

    const assessmentsPassed = await AssessmentResult.countDocuments({
      userId: req.user.id,
      passed: true
    });
    const assessmentsTaken = await AssessmentResult.countDocuments({
      userId: req.user.id
    });

    const skillDistribution = user.profile.skills.reduce((acc, skill) => {
      acc[skill.proficiencyLevel] = (acc[skill.proficiencyLevel] || 0) + 1;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      stats: {
        skills: {
          total: totalSkills,
          distribution: skillDistribution
        },
        goals: {
          total: goalsCount,
          active: activeGoals,
          completed: completedGoals
        },
        resources: {
          completed: resourcesCompleted,
          inProgress: resourcesInProgress
        },
        assessments: {
          taken: assessmentsTaken,
          passed: assessmentsPassed
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get skill gap analysis
// @route   GET /api/dashboard/skill-gap
// @access  Private
exports.getSkillGap = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('profile.skills.skillId')
      .populate({
        path: 'targetCareerPath',
        populate: {
          path: 'requiredSkills.skillId'
        }
      });

    if (!user.targetCareerPath) {
      return res.status(200).json({
        success: true,
        skillGap: [],
        message: 'Please set a target career path to see skill gap'
      });
    }

    const userSkillIds = user.profile.skills.map(s => s.skillId._id.toString());
    
    const missingSkills = user.targetCareerPath.requiredSkills.filter(
      rs => !userSkillIds.includes(rs.skillId._id.toString())
    );

    const skillGap = missingSkills.map(rs => ({
      skill: rs.skillId,
      requiredProficiency: rs.minimumProficiency,
      currentProficiency: 'None'
    }));

    res.status(200).json({
      success: true,
      skillGap,
      targetCareer: user.targetCareerPath.title
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get upcoming deadlines
// @route   GET /api/dashboard/upcoming
// @access  Private
exports.getUpcoming = async (req, res) => {
  try {
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

    const upcomingGoals = await Goal.find({
      userId: req.user.id,
      status: { $in: ['Not Started', 'In Progress'] },
      targetDate: { $lte: sevenDaysFromNow }
    })
      .sort({ targetDate: 1 })
      .limit(5);

    const upcomingMilestones = await Goal.aggregate([
      { $match: { userId: req.user.mongoose.Types.ObjectId(req.user.id) } },
      { $unwind: '$milestones' },
      {
        $match: {
          'milestones.completed': false,
          'milestones.dueDate': { $lte: sevenDaysFromNow }
        }
      },
      { $sort: { 'milestones.dueDate': 1 } },
      { $limit: 5 }
    ]);

    res.status(200).json({
      success: true,
      upcoming: {
        goals: upcomingGoals,
        milestones: upcomingMilestones
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get personalized recommendations
// @route   GET /api/dashboard/recommendations
// @access  Private
exports.getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('profile.skills.skillId')
      .populate({
        path: 'targetCareerPath',
        populate: {
          path: 'requiredSkills.skillId relatedCareers'
        }
      });

    const recommendations = {
      assessments: [],
      resources: [],
      careers: []
    };

    if (user.targetCareerPath) {
      recommendations.careers = user.targetCareerPath.relatedCareers.slice(0, 3);
    }

    res.status(200).json({
      success: true,
      recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
