/**
 * CHARACTERS CONTEXT
 * Manejo de estado global para personajes
 * Ejemplo de Context API avanzado
 */

import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { getCharacters, getCharacterById, searchCharactersByName } from '../services';

// Estado inicial
const initialState = {
  characters: [],
  currentCharacter: null,
  loading: false,
  error: null,
  page: 1,
  totalPages: 1,
  filters: {},
};

// Tipos de acciones
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_CHARACTERS: 'SET_CHARACTERS',
  SET_CURRENT_CHARACTER: 'SET_CURRENT_CHARACTER',
  SET_ERROR: 'SET_ERROR',
  SET_PAGE: 'SET_PAGE',
  SET_FILTERS: 'SET_FILTERS',
  CLEAR_ERROR: 'CLEAR_ERROR',
  RESET: 'RESET',
};

// Reducer - Función pura que maneja los cambios de estado
const charactersReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ACTIONS.SET_CHARACTERS:
      return {
        ...state,
        characters: action.payload.results,
        totalPages: action.payload.info?.pages || 1,
        loading: false,
        error: null,
      };
    
    case ACTIONS.SET_CURRENT_CHARACTER:
      return {
        ...state,
        currentCharacter: action.payload,
        loading: false,
        error: null,
      };
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case ACTIONS.SET_PAGE:
      return { ...state, page: action.payload };
    
    case ACTIONS.SET_FILTERS:
      return { ...state, filters: action.payload };
    
    case ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    
    case ACTIONS.RESET:
      return initialState;
    
    default:
      return state;
  }
};

// Crear contexto
const CharactersContext = createContext();

// Provider Component
export const CharactersProvider = ({ children }) => {
  const [state, dispatch] = useReducer(charactersReducer, initialState);

  // Cargar personajes
  const loadCharacters = useCallback(async (page = 1) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const data = await getCharacters(page);
      dispatch({ type: ACTIONS.SET_CHARACTERS, payload: data });
      dispatch({ type: ACTIONS.SET_PAGE, payload: page });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  }, []);

  // Cargar un personaje específico
  const loadCharacterById = useCallback(async (id) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const data = await getCharacterById(id);
      dispatch({ type: ACTIONS.SET_CURRENT_CHARACTER, payload: data });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  }, []);

  // Buscar personajes
  const searchCharacters = useCallback(async (name) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const data = await searchCharactersByName(name);
      dispatch({ type: ACTIONS.SET_CHARACTERS, payload: data });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  }, []);

  // Limpiar error
  const clearError = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_ERROR });
  }, []);

  // Resetear estado
  const resetState = useCallback(() => {
    dispatch({ type: ACTIONS.RESET });
  }, []);

  const value = {
    ...state,
    loadCharacters,
    loadCharacterById,
    searchCharacters,
    clearError,
    resetState,
  };

  return (
    <CharactersContext.Provider value={value}>
      {children}
    </CharactersContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useCharacters = () => {
  const context = useContext(CharactersContext);
  if (!context) {
    throw new Error('useCharacters debe usarse dentro de CharactersProvider');
  }
  return context;
};
