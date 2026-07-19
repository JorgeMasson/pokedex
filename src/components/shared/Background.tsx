import { useTheme } from '@react-navigation/native';
import React, { PropsWithChildren, memo } from 'react';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { MyTheme, MyThemeType } from '../../models';
import { BackgroundProps } from '../../utils';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

export const Background = memo<PropsWithChildren<BackgroundProps>>(
  ({ bottomInsets = true, children, style }) => {
    const theme = useTheme() as MyThemeType;
    const { bottom } = useSafeAreaInsets();

    const bottomInsetStyle = {
      paddingBottom: bottomInsets ? bottom : 0,
    };

    return (
      <SafeAreaView
        edges={[]}
        style={[styles.container, style, bottomInsetStyle]}
      >
        {Platform.OS === 'android' && (
          <StatusBar
            backgroundColor={theme.colors.white}
            barStyle="dark-content"
            animated
          />
        )}

        {children}
      </SafeAreaView>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: MyTheme.colors.white,
    alignItems: 'center',
  },
});
