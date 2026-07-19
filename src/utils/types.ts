import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StackParamList } from '../models';
import { StyleProp, ViewStyle } from 'react-native';

export type NavigationProp = NativeStackNavigationProp<StackParamList>;

export type StyleProps = {
  style?: StyleProp<ViewStyle>;
};

export type BackgroundProps = StyleProps & {
  bottomInsets?: boolean;
};
