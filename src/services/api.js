import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});



// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      //window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);



// Auth API calls
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data.data;
  },

  validateToken: async () => {
    const response = await api.get('/auth/validate');
    return response.data.data;
  }
};

// Candidate API calls
export const candidateAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.search) params.append('search', filters.search);
    if (filters.status) params.append('status', filters.status);
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);

    const response = await api.get(`/candidates?${params.toString()}`);
    return response.data.data;
  },

  create: async (candidateData) => {
    const response = await api.post('/candidates', candidateData);
    return response.data.data;
  },

  update: async (id, candidateData) => {
    const response = await api.patch(`/candidates/${id}`, candidateData);
    return response.data.data;
  },

  delete: async (id) => {
    await api.delete(`/candidates/${id}`);
  }
};



export default api;