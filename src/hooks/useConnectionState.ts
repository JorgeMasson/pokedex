import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import type { ConnectionState } from '../utils';

export const useConnectionState = () => {
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    isConnected: null,
  });

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setConnectionState({
        isConnected: Boolean(
          state.isConnected && state.isInternetReachable !== false,
        ),
      });
    });

    return unsubscribe;
  }, []);

  return connectionState;
};
