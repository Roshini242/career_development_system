import API from './api';

const skillService = {
  getSkills: async (params) => {
    const response = await API.get('/skills', { params });
    return response.data;
  },

  getSkill: async (id) => {
    const response = await API.get(`/skills/${id}`);
    return response.data;
  },

  createSkill: async (data) => {
    const response = await API.post('/skills', data);
    return response.data;
  },

  updateSkill: async (id, data) => {
    const response = await API.put(`/skills/${id}`, data);
    return response.data;
  },

  deleteSkill: async (id) => {
    const response = await API.delete(`/skills/${id}`);
    return response.data;
  },

  getSkillsByCategory: async (category) => {
    const response = await API.get(`/skills/category/${category}`);
    return response.data;
  }
};

export default skillService;