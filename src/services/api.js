/**
 * API SERVICE
 * Capa de abstracción para llamadas HTTP
 * Usa axios para peticiones más robustas
 */

import axios from 'axios';
import { API_CONFIG, ENDPOINTS } from '../constants/api';

// Instancia de axios configurada
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para requests (puedes agregar tokens, logs, etc.)
apiClient.interceptors.request.use(
  (config) => {
    // Aquí podrías agregar tokens de autenticación
    // config.headers.Authorization = `Bearer ${token}`;
    console.log('📤 Request:', config.method.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Interceptor para responses (manejo centralizado de errores)
apiClient.interceptors.response.use(
  (response) => {
    console.log('📥 Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

export default apiClient;
