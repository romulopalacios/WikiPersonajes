/**
 * HOME SCREEN
 * Pantalla principal con lista de personajes
 * Usa Context API y componentes reutilizables
 */

import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCharacters } from '../context';
import { CharacterCard, Loading, ErrorMessage, SearchBar } from '../components';
import { colors, spacing } from '../theme';

const HomeScreen = ({ navigation }) => {
  const { 
    characters, 
    loading, 
    error, 
    loadCharacters,
    searchCharacters 
  } = useCharacters();

  useEffect(() => {
    loadCharacters();
  }, []);

  const handleCharacterPress = (character) => {
    navigation.navigate('CharacterDetail', { character });
  };

  const handleSearch = (searchText) => {
    if (searchText) {
      searchCharacters(searchText);
    } else {
      loadCharacters();
    }
  };

  const handleRefresh = () => {
    loadCharacters();
  };

  // Si hay error, mostrar componente de error
  if (error && !loading && characters.length === 0) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={handleRefresh}
      />
    );
  }

  // Si está cargando por primera vez
  if (loading && characters.length === 0) {
    return <Loading message="Cargando personajes..." />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SearchBar 
        onSearch={handleSearch}
        placeholder="Buscar personajes..."
      />
      
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CharacterCard 
            character={item}
            onPress={handleCharacterPress}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            tintColor={colors.portalGreen}
            colors={[colors.portalGreen]}
          />
        }
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    paddingBottom: spacing.md,
  },
});

export default HomeScreen;
