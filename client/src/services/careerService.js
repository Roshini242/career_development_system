import API from './api';

const careerService = {
  getCareers: async (params) => {
    const response = await API.get('/careers', { params });
    return response.data;
  },

  getCareer: async (id) => {
    const response = await API.get(`/careers/${id}`);
    return response.data;
  },

  createCareer: async (data) => {
    const response = await API.post('/careers', data);
    return response.data;
  },

  updateCareer: async (id, data) => {
    const response = await API.put(`/careers/${id}`, data);
    return response.data;
  },

  deleteCareer: async (id) => {
    const response = await API.delete(`/careers/${id}`);
    return response.data;
  },

  getRelatedCareers: async (id) => {
    const response = await API.get(`/careers/${id}/related`);
    return response.data;
  },

  getCareerSkills: async (id) => {
    const response = await API.get(`/careers/${id}/skills`);
    return response.data;
  }
};

export default careerService;