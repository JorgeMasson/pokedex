import React, { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MyTheme } from '../../models';
import type { PokemonBackButtonProps } from '../../utils';

export const PokemonBackButton = memo<PokemonBackButtonProps>(
  ({ onPress, top }) => {
    const { t } = useTranslation();

    return (
      <Pressable
        accessibilityLabel={t('general.back')}
        accessibilityRole="button"
        hitSlop={12}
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
    left: 20,
    width: 42,
    height: 42,
    zIndex: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: MyTheme.colors.card,
  },
  pressed: {
    opacity: 0.7,
  },
  icon: {
    marginTop: -4,
    color: MyTheme.colors.text,
    fontSize: 38,
    lineHeight: 40,
  },
});

