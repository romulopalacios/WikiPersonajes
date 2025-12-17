/**
 * CHARACTER DETAIL SCREEN
 * Muestra información detallada de un personaje
 */

import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius, typography } from '../theme';

const CharacterDetailScreen = ({ route }) => {
  const { character } = route.params;

  const InfoRow = ({ label, value }) => (
    <View style={styles.infoRow}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );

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
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView>
        {/* Imagen del personaje */}
        <Image 
          source={{ uri: character.image }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Información del personaje */}
        <View style={styles.content}>
          <Text style={styles.name}>{character.name}</Text>
          
          {/* Badge de estado */}
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(character.status) }]}>
            <Text style={styles.statusText}>{character.status}</Text>
          </View>

          {/* Detalles */}
          <View style={styles.detailsCard}>
            <InfoRow label="Especie" value={character.species} />
            <InfoRow label="Género" value={character.gender} />
            <InfoRow label="Origen" value={character.origin?.name || 'Desconocido'} />
            <InfoRow label="Ubicación" value={character.location?.name || 'Desconocida'} />
            
            {character.type && (
              <InfoRow label="Tipo" value={character.type} />
            )}
            
            <InfoRow label="Episodios" value={character.episode?.length || 0} />
          </View>

          {/* Información adicional */}
          <View style={styles.infoCard}>
            <Text style={styles.sectionTitle}>📝 Información</Text>
            <Text style={styles.infoText}>
              ID: {character.id}
            </Text>
            <Text style={styles.infoText}>
              Creado: {new Date(character.created).toLocaleDateString()}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: spacing.lg,
  },
  name: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    marginBottom: spacing.lg,
  },
  statusText: {
    color: colors.textPrimary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
  detailsCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  label: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    width: 100,
    fontWeight: typography.fontWeight.semiBold,
  },
  value: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  infoCard: {
    backgroundColor: colors.backgroundLight,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  infoText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
});

export default CharacterDetailScreen;
