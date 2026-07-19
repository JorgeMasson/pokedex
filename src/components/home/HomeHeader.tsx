import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MyTheme } from '../../models';
import { viewPort } from '../../utils';

export const HomeHeader = memo(() => {
  const { top } = useSafeAreaInsets();
  const { t } = useTranslation();

  return (
    <View style={[styles.container, { paddingTop: top + viewPort(18) }]}>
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
    paddingHorizontal: viewPort(20),
    paddingBottom: viewPort(22),
    backgroundColor: MyTheme.colors.primary,
    borderBottomLeftRadius: viewPort(30),
    borderBottomRightRadius: viewPort(30),
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: viewPort(8),
    marginBottom: viewPort(7),
  },
  eyebrowLine: {
    width: viewPort(22),
    height: viewPort(2),
    backgroundColor: MyTheme.colors.white,
  },
  eyebrow: {
    color: MyTheme.colors.white,
    fontSize: viewPort(11),
    fontWeight: '800',
    letterSpacing: viewPort(1.5),
  },
  title: {
    color: MyTheme.colors.white,
    fontSize: viewPort(42),
    fontWeight: '900',
    letterSpacing: viewPort(-1.3),
  },
  subtitle: {
    maxWidth: viewPort(330),
    marginTop: viewPort(5),
    color: MyTheme.colors.white,
    fontSize: viewPort(15),
    lineHeight: viewPort(21),
    opacity: 0.9,
  },
});
