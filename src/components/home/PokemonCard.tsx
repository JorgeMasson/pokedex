import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MyTheme } from '../../models';
import type { PokemonCardProps } from '../../utils';

const formatPokemonNumber = (id: number) => `#${id.toString().padStart(3, '0')}`;

export const PokemonCard = memo<PokemonCardProps>(({ pokemon, onPress }) => {
  const { t } = useTranslation();

  return (
    <Pressable
      accessible
      accessibilityRole="button"
      accessibilityLabel={t('pokemon.accessibility_label', {
        name: pokemon.name,
        id: pokemon.id,
      })}
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.containerPressed,
      ]}
    >
      <Text style={styles.number}>{formatPokemonNumber(pokemon.id)}</Text>

      <View style={styles.imageContainer}>
        <View style={styles.imageAccent} />
        <Image
          accessibilityIgnoresInvertColors
          source={{ uri: pokemon.image }}
          resizeMode="contain"
          style={styles.image}
        />
      </View>

      <Text numberOfLines={1} style={styles.name}>
        {pokemon.name}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 210,
    padding: 14,
    borderRadius: 22,
    backgroundColor: MyTheme.colors.card,
    shadowColor: MyTheme.colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 4,
  },
  containerPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  number: {
    alignSelf: 'flex-end',
    color: MyTheme.colors.subtleText,
    fontSize: 12,
    fontWeight: '700',
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageAccent: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: MyTheme.colors.background,
  },
  image: {
    width: 132,
    height: 132,
  },
  name: {
    color: MyTheme.colors.text,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
});
