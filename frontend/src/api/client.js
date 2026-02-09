import axios from 'axios';

// Empty string = use relative URLs (Vite dev proxy in dev; set VITE_API_URL in production)
const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
export { API_BASE_URL };
