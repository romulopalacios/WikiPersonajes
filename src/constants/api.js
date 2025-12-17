/**
 * API CONSTANTS
 * Centraliza todas las URLs y configuraciones de API
 */

export const API_CONFIG = {
  BASE_URL: 'https://rickandmortyapi.com/api',
  TIMEOUT: 10000,
};

export const ENDPOINTS = {
  CHARACTERS: '/character',
  CHARACTER_BY_ID: (id) => `/character/${id}`,
  EPISODES: '/episode',
  LOCATIONS: '/location',
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};
