import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MyTheme } from '../models';
import { StackParamList } from '../utils';
import HomeScreen from '../screens/home/HomeScreen';
import PokemonDetailsScreen from '../screens/pokemonDetails/PokemonDetailsScreen';

const Stack = createNativeStackNavigator<StackParamList>();

export const RootStackNavigator = () => (
  <Stack.Navigator
    initialRouteName="Main"
    screenOptions={{
      navigationBarColor: MyTheme.colors.white,
      navigationBarTranslucent: false,
      statusBarBackgroundColor: MyTheme.colors.white,
      statusBarStyle: 'dark',
      statusBarTranslucent: false,
    }}
  >
    <Stack.Screen
      name="Main"
      component={HomeScreen}
      options={{
        headerShown: false,
        navigationBarColor: MyTheme.colors.background,
        navigationBarTranslucent: false,
        statusBarBackgroundColor: MyTheme.colors.primary,
        statusBarStyle: 'light',
        statusBarTranslucent: true,
      }}
    />
    <Stack.Screen
      name="PokemonDetailsScreen"
      component={PokemonDetailsScreen}
      options={{
        headerShown: false,
        navigationBarColor: MyTheme.colors.background,
        navigationBarTranslucent: false,
        statusBarBackgroundColor: MyTheme.colors.primary,
        statusBarStyle: 'light',
        statusBarTranslucent: true,
      }}
    />
  </Stack.Navigator>
);
