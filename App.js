/**
 * APP.JS - Punto de entrada principal
 * Arquitectura mejorada con:
 * - Context API para estado global
 * - React Navigation para navegación
 * - Estructura modular y escalable
 */

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { CharactersProvider } from './src/context';
import { AppNavigator } from './src/navigation';

export default function App() {
  return (
    <CharactersProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </CharactersProvider>
  );
}