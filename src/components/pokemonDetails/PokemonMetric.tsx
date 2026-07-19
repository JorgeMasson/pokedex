import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MyTheme } from '../../models';
import { viewPort, type PokemonMetricProps } from '../../utils';

export const PokemonMetric = memo<PokemonMetricProps>(({ label, value }) => (
  <View style={styles.container}>
    <Text style={styles.value}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
));

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    gap: viewPort(4),
  },
  value: {
    color: MyTheme.colors.text,
    fontSize: viewPort(17),
    fontWeight: '800',
  },
  label: {
    color: MyTheme.colors.mutedText,
    fontSize: viewPort(12),
    fontWeight: '600',
  },
});

