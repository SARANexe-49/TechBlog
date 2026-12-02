import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Add login token to every request
api.interceptors.request.use(function (config) {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }

  return config;
});

// Handle expired login token
api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    const url = error.config?.url || '';
    const status = error.response?.status || 0;

    if (status === 401 && !url.includes('/auth/login')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      window.location.href =
        `${import.meta.env.BASE_URL}#/admin/login`;
    }

    return Promise.reject(error);
  }
);

export default api;