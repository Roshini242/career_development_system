import API from './api';

const goalService = {
  getGoals: async (params) => {
    const response = await API.get('/goals', { params });
    return response.data;
  },

  getGoal: async (id) => {
    const response = await API.get(`/goals/${id}`);
    return response.data;
  },

  createGoal: async (data) => {
    const response = await API.post('/goals', data);
    return response.data;
  },

  updateGoal: async (id, data) => {
    const response = await API.put(`/goals/${id}`, data);
    return response.data;
  },

  deleteGoal: async (id) => {
    const response = await API.delete(`/goals/${id}`);
    return response.data;
  },

  updateProgress: async (id, data) => {
    const response = await API.put(`/goals/${id}/progress`, data);
    return response.data;
  },

  addMilestone: async (id, data) => {
    const response = await API.post(`/goals/${id}/milestones`, data);
    return response.data;
  },

  updateMilestone: async (id, milestoneId, data) => {
    const response = await API.put(`/goals/${id}/milestones/${milestoneId}`, data);
    return response.data;
  },

  deleteMilestone: async (id, milestoneId) => {
    const response = await API.delete(`/goals/${id}/milestones/${milestoneId}`);
    return response.data;
  }
};

export default goalService;