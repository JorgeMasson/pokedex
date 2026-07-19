import React, { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MyTheme } from '../../models';
import { viewPort, type PokemonBackButtonProps } from '../../utils';

export const PokemonBackButton = memo<PokemonBackButtonProps>(
  ({ onPress, top }) => {
    const { t } = useTranslation();

    return (
      <Pressable
        accessibilityLabel={t('general.back')}
        accessibilityRole="button"
        hitSlop={viewPort(12)}
        onPress={onPress}
        style={({ pressed }) => [
          styles.container,
          { top },
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.icon}>‹</Text>
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: viewPort(20),
    width: viewPort(42),
    height: viewPort(42),
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: viewPort(21),
    backgroundColor: MyTheme.colors.card,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    marginTop: viewPort(-4),
    color: MyTheme.colors.text,
    fontSize: viewPort(38),
    lineHeight: viewPort(40),
  },
});

