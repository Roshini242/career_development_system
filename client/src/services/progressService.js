import API from './api';

const progressService = {
  getAllProgress: async (params) => {
    const response = await API.get('/progress', { params });
    return response.data;
  },

  getProgress: async (resourceId) => {
    const response = await API.get(`/progress/${resourceId}`);
    return response.data;
  },

  createProgress: async (data) => {
    const response = await API.post('/progress', data);
    return response.data;
  },

  updateProgress: async (id, data) => {
    const response = await API.put(`/progress/${id}`, data);
    return response.data;
  },

  deleteProgress: async (id) => {
    const response = await API.delete(`/progress/${id}`);
    return response.data;
  }
};

export default progressService;