import axios from 'axios';

// Create axios instance with base configuration
export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth headers if needed
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available (Clerk handles this automatically for API routes)
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Redirect to login or handle unauthorized
      // Could add redirect logic here
    }

    return Promise.reject(error);
  }
);

export default apiClient;
