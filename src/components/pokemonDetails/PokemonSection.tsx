import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MyTheme } from '../../models';
import type { PokemonSectionProps } from '../../utils';

export const PokemonSection = memo<PokemonSectionProps>(
  ({ title, children }) => (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  ),
);

const styles = StyleSheet.create({
  container: {
    gap: 13,
  },
  title: {
    color: MyTheme.colors.text,
    fontSize: 20,
    fontWeight: '900',
  },
});

