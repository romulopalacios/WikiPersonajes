/**
 * CHARACTERS SERVICE
 * Todas las operaciones relacionadas con personajes
 */

import apiClient from './api';
import { ENDPOINTS } from '../constants/api';

/**
 * Obtiene lista de personajes con paginación
 * @param {number} page - Número de página
 * @returns {Promise} - Datos de personajes
 */
export const getCharacters = async (page = 1) => {
  try {
    const response = await apiClient.get(ENDPOINTS.CHARACTERS, {
      params: { page },
    });
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

/**
 * Obtiene un personaje por ID
 * @param {number} id - ID del personaje
 * @returns {Promise} - Datos del personaje
 */
export const getCharacterById = async (id) => {
  try {
    const response = await apiClient.get(ENDPOINTS.CHARACTER_BY_ID(id));
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

/**
 * Busca personajes por nombre
 * @param {string} name - Nombre a buscar
 * @returns {Promise} - Resultados de búsqueda
 */
export const searchCharactersByName = async (name) => {
  try {
    const response = await apiClient.get(ENDPOINTS.CHARACTERS, {
      params: { name },
    });
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

/**
 * Filtra personajes por estado y especie
 * @param {Object} filters - { status, species, gender }
 * @returns {Promise} - Personajes filtrados
 */
export const filterCharacters = async (filters = {}) => {
  try {
    const response = await apiClient.get(ENDPOINTS.CHARACTERS, {
      params: filters,
    });
    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

/**
 * Manejo centralizado de errores
 */
const handleError = (error) => {
  if (error.response) {
    // Error de servidor (4xx, 5xx)
    return {
      message: error.response.data?.error || 'Error del servidor',
      status: error.response.status,
    };
  } else if (error.request) {
    // Error de red
    return {
      message: 'Error de conexión. Verifica tu internet.',
      status: 0,
    };
  } else {
    // Otro tipo de error
    return {
      message: error.message || 'Error desconocido',
      status: -1,
    };
  }
};
