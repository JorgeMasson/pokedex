import React, { memo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { MyTheme } from '../../models';
import { viewPort, type PokemonListStateProps } from '../../utils';

const translationKeys = {
  loading: {
    title: 'pokemon.loading_title',
    message: 'pokemon.loading_message',
  },
  error: {
    title: 'pokemon.error_title',
    message: 'pokemon.error_message',
  },
  empty: {
    title: 'pokemon.empty_title',
    message: 'pokemon.empty_message',
  },
} as const;

export const PokemonListState = memo<PokemonListStateProps>(
  ({ type, onRetry }) => {
    const { t } = useTranslation();

    return (
      <View
        accessible={type === 'loading'}
        accessibilityRole={type === 'loading' ? 'progressbar' : undefined}
        style={styles.container}
      >
        {type === 'loading' && (
          <ActivityIndicator color={MyTheme.colors.primary} size="large" />
        )}
        {type === 'error' && <Text style={styles.icon}>!</Text>}
        <Text style={styles.title}>{t(translationKeys[type].title)}</Text>
        <Text style={styles.message}>{t(translationKeys[type].message)}</Text>
        {type === 'error' && onRetry && (
          <Pressable
            accessibilityRole="button"
            onPress={onRetry}
            style={({ pressed }) => [
              styles.retryButton,
              pressed && styles.retryButtonPressed,
            ]}
          >
            <Text style={styles.retryButtonText}>{t('general.retry')}</Text>
          </Pressable>
        )}
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: viewPort(32),
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: viewPort(58),
    height: viewPort(58),
    marginBottom: viewPort(16),
    borderRadius: viewPort(29),
    backgroundColor: MyTheme.colors.errorSurface,
    color: MyTheme.colors.primary,
    fontSize: viewPort(36),
    fontWeight: '900',
    lineHeight: viewPort(58),
    textAlign: 'center',
  },
  title: {
    marginTop: viewPort(14),
    color: MyTheme.colors.text,
    fontSize: viewPort(19),
    fontWeight: '800',
    textAlign: 'center',
  },
  message: {
    marginTop: viewPort(7),
    color: MyTheme.colors.mutedText,
    fontSize: viewPort(14),
    lineHeight: viewPort(20),
    textAlign: 'center',
  },
  retryButton: {
    marginTop: viewPort(22),
    paddingHorizontal: viewPort(24),
    paddingVertical: viewPort(12),
    borderRadius: viewPort(24),
    backgroundColor: MyTheme.colors.primary,
  },
  retryButtonPressed: {
    opacity: 0.75,
  },
  retryButtonText: {
    color: MyTheme.colors.white,
    fontSize: viewPort(15),
    fontWeight: '800',
  },
});
