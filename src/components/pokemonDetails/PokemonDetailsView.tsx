import React, { memo } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MyTheme } from '../../models';
import type { PokemonDetailsViewProps } from '../../utils';
import { PokemonMetric } from './PokemonMetric';
import { PokemonBackButton } from './PokemonBackButton';
import { PokemonSection } from './PokemonSection';
import { PokemonStatRow } from './PokemonStatRow';

const formatName = (name: string) => name.replaceAll('-', ' ');
const formatPokemonNumber = (id: number) => `#${id.toString().padStart(3, '0')}`;

export const PokemonDetailsView = memo<PokemonDetailsViewProps>(
  ({ pokemon, onBack }) => {
    const { t } = useTranslation();
    const { top } = useSafeAreaInsets();
    const image =
      pokemon.sprites.other?.['official-artwork']?.front_default ??
      pokemon.sprites.front_default;

    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, { paddingTop: top + 14 }]}>
          <PokemonBackButton onPress={onBack} top={top + 14} />
          <Text style={styles.number}>{formatPokemonNumber(pokemon.id)}</Text>
          {image && (
            <Image
              accessibilityIgnoresInvertColors
              resizeMode="contain"
              source={{ uri: image }}
              style={styles.image}
            />
          )}
          <Text accessibilityRole="header" style={styles.name}>
            {formatName(pokemon.name)}
          </Text>
        </View>

        <View style={styles.detailsCard}>
          <View style={styles.metrics}>
            <PokemonMetric
              label={t('pokemon_details.height')}
              value={t('pokemon_details.meters', {
                value: pokemon.height / 10,
              })}
            />
            <View style={styles.divider} />
            <PokemonMetric
              label={t('pokemon_details.weight')}
              value={t('pokemon_details.kilograms', {
                value: pokemon.weight / 10,
              })}
            />
            <View style={styles.divider} />
            <PokemonMetric
              label={t('pokemon_details.base_experience')}
              value={pokemon.base_experience?.toString() ?? '-'}
            />
          </View>

          <PokemonSection title={t('pokemon_details.types')}>
            <View style={styles.chipRow}>
              {pokemon.types.map(item => (
                <View key={item.type.name} style={styles.typeChip}>
                  <Text style={styles.typeChipText}>
                    {formatName(item.type.name)}
                  </Text>
                </View>
              ))}
            </View>
          </PokemonSection>

          <PokemonSection title={t('pokemon_details.abilities')}>
            <View style={styles.chipRow}>
              {pokemon.abilities.map(item => (
                <View key={item.ability.name} style={styles.abilityChip}>
                  <Text style={styles.abilityChipText}>
                    {formatName(item.ability.name)}
                  </Text>
                  {item.is_hidden && (
                    <Text style={styles.hiddenLabel}>
                      {t('pokemon_details.hidden')}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </PokemonSection>

          <PokemonSection title={t('pokemon_details.stats')}>
            <View style={styles.stats}>
              {pokemon.stats.map(item => (
                <PokemonStatRow
                  key={item.stat.name}
                  label={formatName(item.stat.name)}
                  value={item.base_stat}
                />
              ))}
            </View>
          </PokemonSection>
        </View>
      </ScrollView>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 24,
    backgroundColor: MyTheme.colors.background,
  },
  hero: {
    minHeight: 330,
    paddingHorizontal: 20,
    paddingTop: 14,
    alignItems: 'center',
    backgroundColor: MyTheme.colors.primary,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },
  number: {
    alignSelf: 'flex-end',
    color: MyTheme.colors.white,
    fontSize: 15,
    fontWeight: '800',
    opacity: 0.85,
  },
  image: {
    width: 220,
    height: 220,
  },
  name: {
    marginTop: -8,
    color: MyTheme.colors.white,
    fontSize: 34,
    fontWeight: '900',
    textTransform: 'capitalize',
  },
  detailsCard: {
    gap: 28,
    marginHorizontal: 16,
    marginTop: 18,
    padding: 20,
    borderRadius: 24,
    backgroundColor: MyTheme.colors.card,
  },
  metrics: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  divider: {
    width: 1,
    backgroundColor: MyTheme.colors.divider,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: MyTheme.colors.primary,
  },
  typeChipText: {
    color: MyTheme.colors.white,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  abilityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 18,
    backgroundColor: MyTheme.colors.primarySoft,
  },
  abilityChipText: {
    color: MyTheme.colors.text,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  hiddenLabel: {
    color: MyTheme.colors.primary,
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  stats: {
    gap: 12,
  },
});
