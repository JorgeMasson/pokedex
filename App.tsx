import './src/translations/i18n';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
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
  return (
    <NavigationContainer theme={MyTheme}>
      <RootStackNavigator />
    </NavigationContainer>
  );
}

export default App;
