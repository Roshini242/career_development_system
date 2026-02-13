const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('targetCareerPath')
      .populate('profile.skills.skillId');

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, location, bio, profilePicture, careerInterests } = req.body;

    const user = await User.findById(req.user.id);

    if (firstName) user.profile.firstName = firstName;
    if (lastName) user.profile.lastName = lastName;
    if (phone) user.profile.phone = phone;
    if (location) user.profile.location = location;
    if (bio) user.profile.bio = bio;
    if (profilePicture) user.profile.profilePicture = profilePicture;
    if (careerInterests) user.profile.careerInterests = careerInterests;

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add skill to profile
// @route   POST /api/users/profile/skills
// @access  Private
exports.addSkill = async (req, res) => {
  try {
    const { skillId, proficiencyLevel } = req.body;

    const user = await User.findById(req.user.id);

    const skillExists = user.profile.skills.find(
      s => s.skillId.toString() === skillId
    );

    if (skillExists) {
      return res.status(400).json({
        success: false,
        message: 'Skill already added to profile'
      });
    }

    user.profile.skills.push({
      skillId,
      proficiencyLevel,
      acquiredDate: Date.now()
    });

    await user.save();

    await user.populate('profile.skills.skillId');

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update skill proficiency
// @route   PUT /api/users/profile/skills/:id
// @access  Private
exports.updateSkill = async (req, res) => {
  try {
    const { proficiencyLevel } = req.body;

    const user = await User.findById(req.user.id);

    const skill = user.profile.skills.id(req.params.id);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }

    skill.proficiencyLevel = proficiencyLevel;

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove skill from profile
// @route   DELETE /api/users/profile/skills/:id
// @access  Private
exports.removeSkill = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.profile.skills = user.profile.skills.filter(
      s => s._id.toString() !== req.params.id
    );

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add education
// @route   POST /api/users/profile/education
// @access  Private
exports.addEducation = async (req, res) => {
  try {
    const { institution, degree, fieldOfStudy, startDate, endDate, current } = req.body;

    const user = await User.findById(req.user.id);

    user.profile.education.push({
      institution,
      degree,
      fieldOfStudy,
      startDate,
      endDate,
      current
    });

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update education
// @route   PUT /api/users/profile/education/:id
// @access  Private
exports.updateEducation = async (req, res) => {
  try {
    const { institution, degree, fieldOfStudy, startDate, endDate, current } = req.body;

    const user = await User.findById(req.user.id);

    const education = user.profile.education.id(req.params.id);

    if (!education) {
      return res.status(404).json({
        success: false,
        message: 'Education not found'
      });
    }

    if (institution) education.institution = institution;
    if (degree) education.degree = degree;
    if (fieldOfStudy) education.fieldOfStudy = fieldOfStudy;
    if (startDate) education.startDate = startDate;
    if (endDate) education.endDate = endDate;
    if (current !== undefined) education.current = current;

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete education
// @route   DELETE /api/users/profile/education/:id
// @access  Private
exports.deleteEducation = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.profile.education = user.profile.education.filter(
      e => e._id.toString() !== req.params.id
    );

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add work experience
// @route   POST /api/users/profile/experience
// @access  Private
exports.addExperience = async (req, res) => {
  try {
    const { company, position, description, startDate, endDate, current } = req.body;

    const user = await User.findById(req.user.id);

    user.profile.workExperience.push({
      company,
      position,
      description,
      startDate,
      endDate,
      current
    });

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update work experience
// @route   PUT /api/users/profile/experience/:id
// @access  Private
exports.updateExperience = async (req, res) => {
  try {
    const { company, position, description, startDate, endDate, current } = req.body;

    const user = await User.findById(req.user.id);

    const experience = user.profile.workExperience.id(req.params.id);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    if (company) experience.company = company;
    if (position) experience.position = position;
    if (description) experience.description = description;
    if (startDate) experience.startDate = startDate;
    if (endDate) experience.endDate = endDate;
    if (current !== undefined) experience.current = current;

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete work experience
// @route   DELETE /api/users/profile/experience/:id
// @access  Private
exports.deleteExperience = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.profile.workExperience = user.profile.workExperience.filter(
      e => e._id.toString() !== req.params.id
    );

    await user.save();

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Set target career path
// @route   PUT /api/users/target-career
// @access  Private
exports.setTargetCareer = async (req, res) => {
  try {
    const { careerPathId } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { targetCareerPath: careerPathId },
      { new: true }
    ).populate('targetCareerPath');

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};