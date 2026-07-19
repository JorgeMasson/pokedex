import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MyTheme } from '../../models';
import { viewPort, type PokemonStatRowProps } from '../../utils';

const MAX_BASE_STAT = 255;

export const PokemonStatRow = memo<PokemonStatRowProps>(({ label, value }) => {
  const progress = Math.min((value / MAX_BASE_STAT) * 100, 100);

  return (
    <View style={styles.container}>
      <Text numberOfLines={1} style={styles.label}>
        {label}
      </Text>
      <Text style={styles.value}>{value}</Text>
      <View style={styles.track}>
        <View style={[styles.progress, { width: `${progress}%` }]} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: viewPort(10),
  },
  label: {
    width: viewPort(92),
    color: MyTheme.colors.mutedText,
    fontSize: viewPort(13),
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  value: {
    width: viewPort(30),
    color: MyTheme.colors.text,
    fontSize: viewPort(13),
    fontWeight: '800',
    textAlign: 'right',
  },
  track: {
    flex: 1,
    height: viewPort(8),
    overflow: 'hidden',
    borderRadius: viewPort(4),
    backgroundColor: MyTheme.colors.statTrack,
  },
  progress: {
    height: '100%',
    borderRadius: viewPort(4),
    backgroundColor: MyTheme.colors.primary,
  },
});

