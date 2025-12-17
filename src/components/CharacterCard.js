/**
 * CHARACTER CARD COMPONENT
 * Componente reutilizable para mostrar tarjetas de personajes
 */

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

const CharacterCard = ({ character, onPress }) => {
  // Determinar color del badge según el estado
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'alive':
        return colors.success;
      case 'dead':
        return colors.error;
      default:
        return colors.gray500;
    }
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress?.(character)}
      activeOpacity={0.7}
    >
      {/* Imagen del personaje */}
      <Image 
        source={{ uri: character.image }} 
        style={styles.image}
        resizeMode="cover"
      />

      {/* Información */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {character.name}
        </Text>
        
        <View style={styles.detailsRow}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(character.status) }]} />
          <Text style={styles.details}>
            {character.status} - {character.species}
          </Text>
        </View>

        {/* Ubicación */}
        {character.location?.name && (
          <Text style={styles.location} numberOfLines={1}>
            📍 {character.location.name}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    marginBottom: spacing.md,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    // Sombra para Android
    elevation: 5,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  name: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.round,
    marginRight: spacing.xs,
  },
  details: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  location: {
    fontSize: typography.fontSize.sm,
    color: colors.textTertiary,
    marginTop: spacing.xs,
  },
});

export default CharacterCard;
