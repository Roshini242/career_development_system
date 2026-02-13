import API from './api';

const resourceService = {
  getResources: async (params) => {
    const response = await API.get('/resources', { params });
    return response.data;
  },

  getResource: async (id) => {
    const response = await API.get(`/resources/${id}`);
    return response.data;
  },

  createResource: async (data) => {
    const response = await API.post('/resources', data);
    return response.data;
  },

  updateResource: async (id, data) => {
    const response = await API.put(`/resources/${id}`, data);
    return response.data;
  },

  deleteResource: async (id) => {
    const response = await API.delete(`/resources/${id}`);
    return response.data;
  },

  getFeatured: async () => {
    const response = await API.get('/resources/featured');
    return response.data;
  },

  getRecommended: async () => {
    const response = await API.get('/resources/recommended');
    return response.data;
  }
};

export default resourceService;