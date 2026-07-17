import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MyTheme, StackParamList } from '../models';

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
  ></Stack.Navigator>
);
