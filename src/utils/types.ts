import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { GetPokemonListParams, PokemonListApiResponse } from '../models';
import { ColorValue, StatusBarStyle, StyleProp, ViewStyle } from 'react-native';
import type { FlatListProps, ListRenderItem } from 'react-native';
import type { ReactNode } from 'react';
import type { Pokemon } from '../models';
import type { store as appStore } from '../store/app/store';
import { MyTheme } from '../models/Theme';
import type { SQLiteValue } from 'react-native-nitro-sqlite';

export type RootState = ReturnType<typeof appStore.getState>;

export type AppDispatch = typeof appStore.dispatch;

export type MyThemeType = typeof MyTheme;

export type StackParamList = {
  Main: undefined;
  PokemonDetailsScreen: {
    pokemonIdentifier: PokemonIdentifier;
  };
};

export type MainStackNavigationProp<T extends keyof StackParamList> =
  NativeStackNavigationProp<StackParamList, T>;

export type NavigationProp = NativeStackNavigationProp<StackParamList>;

export type StyleProps = {
  style?: StyleProp<ViewStyle>;
};

export type BackgroundProps = StyleProps & {
  bottomInsets?: boolean;
  statusBarColor?: ColorValue;
  statusBarStyle?: StatusBarStyle;
};

export type PokemonIdentifier = number | string;

export type NamedApiResource = {
  name: string;
  url: string;
};

export type PokemonType = {
  slot: number;
  type: NamedApiResource;
};

export type PokemonStat = {
  base_stat: number;
  effort: number;
  stat: NamedApiResource;
};

export type PokemonListItem = NamedApiResource & {
  id: number;
  image: string;
};

export type PokemonList = Omit<PokemonListApiResponse, 'results'> & {
  results: PokemonListItem[];
};

export type UsePokemonStateParams = {
  getPokemonListParams?: GetPokemonListParams;
  pokemonIdentifier?: PokemonIdentifier;
  skipPokemonList?: boolean;
};

export type PokemonCardProps = {
  pokemon: PokemonListItem;
  onPress: () => void;
};

export type PokemonListStateProps = {
  type: 'loading' | 'error' | 'empty';
  onRetry?: () => void;
};

export type PokemonDetailsContentProps = {
  pokemonIdentifier: PokemonIdentifier;
  onBack: () => void;
};

export type PokemonDetailsViewProps = {
  pokemon: Pokemon;
  onBack: () => void;
};

export type PokemonMetricProps = {
  label: string;
  value: string;
};

export type PokemonSectionProps = {
  title: string;
  children: ReactNode;
};

export type PokemonStatRowProps = {
  label: string;
  value: number;
};

export type PokemonBackButtonProps = {
  onPress: () => void;
  top: number;
};

export type ListPaginationConfig = {
  hasNextPage: boolean;
  isFetchingNextPage?: boolean;
  onLoadNextPage: () => Promise<unknown> | unknown;
};

export type UseListPaginationParams = {
  pagination?: ListPaginationConfig;
  refreshing?: boolean;
  onRefresh?: () => Promise<unknown> | unknown;
};

export type FixedItemLayoutConfig = {
  itemLength: number;
  separatorLength?: number;
  listStartOffset?: number;
  columns?: number;
};

export type AppListProps<T> = Omit<
  FlatListProps<T>,
  | 'data'
  | 'keyExtractor'
  | 'ListEmptyComponent'
  | 'ListFooterComponent'
  | 'ListHeaderComponent'
  | 'onEndReached'
  | 'onMomentumScrollBegin'
  | 'onRefresh'
  | 'refreshing'
  | 'renderItem'
  | 'scrollEnabled'
  | 'showsHorizontalScrollIndicator'
  | 'showsVerticalScrollIndicator'
> & {
  data: ArrayLike<T> | null | undefined;
  renderItem: ListRenderItem<T>;
  keyExtractor: (item: T, index: number) => string;
  listHeaderComponent?: ReactNode;
  listFooterComponent?: ReactNode;
  listEmptyComponent?: ReactNode;
  pagination?: ListPaginationConfig;
  fixedItemLayout?: FixedItemLayoutConfig;
  refreshing?: boolean;
  onRefresh?: () => Promise<unknown> | unknown;
  loadingIndicatorColor?: ColorValue;
  scrollEnabled?: boolean;
  showsHorizontalScrollIndicator?: boolean;
  showsVerticalScrollIndicator?: boolean;
};

export type DatabaseMetaRow = Record<string, SQLiteValue> & {
  value: string;
};

export type PokemonListMetadataRow = Record<string, SQLiteValue> & {
  count: number;
  next: string | null;
  previous: string | null;
};

export type PokemonListRow = Record<string, SQLiteValue> & {
  id: number;
  name: string;
  url: string;
  image: string;
};

export type PokemonDetailRow = Record<string, SQLiteValue> & {
  payload_json: string;
};

export type OfflineQueryParams<T> = {
  cacheKey: string;
  remoteData: T;
  fallbackData: T;
  hasData: (data: T) => boolean;
  loadLocal: () => Promise<T | null>;
  persistRemote: (data: T) => Promise<void>;
};

export type ConnectionState = {
  isConnected: boolean | null;
};
