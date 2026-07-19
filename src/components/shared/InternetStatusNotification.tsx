import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useConnectionState } from '../../hooks';
import { MyTheme } from '../../models';
import { viewPort } from '../../utils';

const ANIMATION_DURATION = 300;
const SUCCESS_VISIBLE_DURATION = 1500;

export const InternetStatusNotification = () => {
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();
  const { isConnected } = useConnectionState();
  const animation = useRef(new Animated.Value(0)).current;
  const previousConnection = useRef<boolean | null>(null);
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const [visible, setVisible] = useState(false);

  const animate = useCallback(
    (toValue: number, onComplete?: () => void) => {
      Animated.timing(animation, {
        toValue,
        duration: ANIMATION_DURATION,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) {
          onComplete?.();
        }
      });
    },
    [animation],
  );

  useEffect(() => {
    if (isConnected === null) {
      return;
    }

    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
    }

    const wasConnected = previousConnection.current;
    previousConnection.current = isConnected;

    if (wasConnected === isConnected) {
      return;
    }

    if (wasConnected === null && isConnected) {
      return;
    }

    setVisible(true);
    animation.setValue(0);
    animate(1);

    if (isConnected) {
      hideTimeout.current = setTimeout(() => {
        animate(0, () => setVisible(false));
      }, SUCCESS_VISIBLE_DURATION);
    }

    return () => {
      if (hideTimeout.current) {
        clearTimeout(hideTimeout.current);
      }
    };
  }, [animate, animation, isConnected]);

  if (!visible || isConnected === null) {
    return null;
  }

  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
      style={[
        styles.container,
        isConnected ? styles.success : styles.error,
        {
          bottom,
          opacity: animation,
          transform: [
            {
              translateY: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [viewPort(32), 0],
              }),
            },
          ],
        },
      ]}
    >
      <Text style={styles.text}>
        {isConnected
          ? t('general.connection_restored')
          : t('general.connection_lost')}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 100,
    minHeight: viewPort(28),
    paddingHorizontal: viewPort(20),
    paddingVertical: viewPort(5),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: viewPort(8),
  },
  text: {
    color: MyTheme.colors.white,
    fontSize: viewPort(12),
    fontWeight: '700',
    textAlign: 'center',
  },
  success: {
    backgroundColor: MyTheme.colors.success,
  },
  error: {
    backgroundColor: MyTheme.colors.danger,
  },
});
