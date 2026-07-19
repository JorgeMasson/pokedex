import './src/translations/i18n';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { InternetStatusNotification } from './src/components/shared';
import { initDatabase } from './src/database';
import { MyTheme } from './src/models';
import { RootStackNavigator } from './src/navigation';
import { store } from './src/store';

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

function AppContent() {
  const [databaseReady, setDatabaseReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    initDatabase()
      .then(() => {
        if (isMounted) {
          setDatabaseReady(true);
        }
      })
      .catch(error => console.error('Database initialization failed', error));

    return () => {
      isMounted = false;
    };
  }, []);

  if (!databaseReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={MyTheme.colors.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={MyTheme}>
      <View style={styles.container}>
        <RootStackNavigator />
        <InternetStatusNotification />
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    alignItems: 'center',
    backgroundColor: MyTheme.colors.background,
    flex: 1,
    justifyContent: 'center',
  },
});

export default App;
