import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MyTheme } from '../../models';

export const HomeHeader = memo(() => {
  const { top } = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <View style={[styles.container, { paddingTop: top + 18 }]}>
      <View style={styles.eyebrowRow}>
        <View style={styles.eyebrowLine} />
        <Text style={styles.eyebrow}>{t('home.region')}</Text>
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        {t('home.title')}
      </Text>
      <Text style={styles.subtitle}>{t('home.subtitle')}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 22,
    backgroundColor: MyTheme.colors.primary,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 7,
  },
  eyebrowLine: {
    width: 22,
    height: 2,
    backgroundColor: MyTheme.colors.white,
  },
  eyebrow: {
    color: MyTheme.colors.white,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    color: MyTheme.colors.white,
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -1.3,
  },
  subtitle: {
    maxWidth: 330,
    marginTop: 5,
    color: MyTheme.colors.white,
    fontSize: 15,
    lineHeight: 21,
    opacity: 0.9,
  },
});
