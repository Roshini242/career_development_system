import API from './api';

const assessmentService = {
  getAssessments: async (params) => {
    const response = await API.get('/assessments', { params });
    return response.data;
  },

  getAssessment: async (id) => {
    const response = await API.get(`/assessments/${id}`);
    return response.data;
  },

  createAssessment: async (data) => {
    const response = await API.post('/assessments', data);
    return response.data;
  },

  updateAssessment: async (id, data) => {
    const response = await API.put(`/assessments/${id}`, data);
    return response.data;
  },

  deleteAssessment: async (id) => {
    const response = await API.delete(`/assessments/${id}`);
    return response.data;
  },

  submitAssessment: async (id, answers) => {
    const response = await API.post(`/assessments/${id}/submit`, { answers });
    return response.data;
  },

  getUserResults: async () => {
    const response = await API.get('/assessments/results');
    return response.data;
  },

  getResult: async (id) => {
    const response = await API.get(`/assessments/results/${id}`);
    return response.data;
  }
};

export default assessmentService;