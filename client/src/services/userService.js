import API from './api';

const userService = {
  getProfile: async () => {
    const response = await API.get('/users/profile');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await API.put('/users/profile', data);
    return response.data;
  },

  addSkill: async (skillData) => {
    const response = await API.post('/users/profile/skills', skillData);
    return response.data;
  },

  updateSkill: async (id, data) => {
    const response = await API.put(`/users/profile/skills/${id}`, data);
    return response.data;
  },

  removeSkill: async (id) => {
    const response = await API.delete(`/users/profile/skills/${id}`);
    return response.data;
  },

  addEducation: async (data) => {
    const response = await API.post('/users/profile/education', data);
    return response.data;
  },

  updateEducation: async (id, data) => {
    const response = await API.put(`/users/profile/education/${id}`, data);
    return response.data;
  },

  deleteEducation: async (id) => {
    const response = await API.delete(`/users/profile/education/${id}`);
    return response.data;
  },

  addExperience: async (data) => {
    const response = await API.post('/users/profile/experience', data);
    return response.data;
  },

  updateExperience: async (id, data) => {
    const response = await API.put(`/users/profile/experience/${id}`, data);
    return response.data;
  },

  deleteExperience: async (id) => {
    const response = await API.delete(`/users/profile/experience/${id}`);
    return response.data;
  },

  setTargetCareer: async (careerPathId) => {
    const response = await API.put('/users/target-career', { careerPathId });
    return response.data;
  }
};

export default userService;