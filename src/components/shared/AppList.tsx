import React, { memo, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { useListPagination } from '../../hooks';
import { MyTheme } from '../../models';
import { viewPort, type AppListProps } from '../../utils';

const AppListComponent = <T,>({
  data,
  renderItem,
  keyExtractor,
  listHeaderComponent,
  listFooterComponent,
  listEmptyComponent,
  pagination,
  fixedItemLayout,
  refreshing = false,
  onRefresh,
  loadingIndicatorColor = MyTheme.colors.primary,
  initialNumToRender = 10,
  maxToRenderPerBatch = 10,
  onEndReachedThreshold = 0.4,
  removeClippedSubviews = Platform.OS === 'android',
  updateCellsBatchingPeriod = 50,
  windowSize = 7,
  getItemLayout,
  scrollEnabled = true,
  showsHorizontalScrollIndicator = false,
  showsVerticalScrollIndicator = false,
  ...flatListProps
}: AppListProps<T>) => {
  const {
    handleEndReached,
    handleMomentumScrollBegin,
    handleRefresh,
    isFetchingNextPage,
    isRefreshing,
  } = useListPagination({ pagination, refreshing, onRefresh });

  const resolvedGetItemLayout = useMemo(() => {
    if (getItemLayout) {
      return getItemLayout;
    }

    if (!fixedItemLayout) {
      return undefined;
    }

    const {
      itemLength,
      separatorLength = 0,
      listStartOffset = 0,
      columns = 1,
    } = fixedItemLayout;

    return (_data: ArrayLike<T> | null | undefined, index: number) => {
      const rowIndex = Math.floor(index / Math.max(columns, 1));

      return {
        index,
        length: itemLength,
        offset: listStartOffset + rowIndex * (itemLength + separatorLength),
      };
    };
  }, [fixedItemLayout, getItemLayout]);

  return (
    <FlatList
      {...flatListProps}
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={resolvedGetItemLayout}
      ListHeaderComponent={
        listHeaderComponent ? <>{listHeaderComponent}</> : undefined
      }
      ListEmptyComponent={
        listEmptyComponent ? <>{listEmptyComponent}</> : undefined
      }
      ListFooterComponent={
        listFooterComponent || isFetchingNextPage ? (
          <View style={styles.footer}>
            {listFooterComponent}
            {isFetchingNextPage && (
              <ActivityIndicator color={loadingIndicatorColor} />
            )}
          </View>
        ) : undefined
      }
      refreshing={onRefresh ? isRefreshing : undefined}
      onRefresh={onRefresh ? handleRefresh : undefined}
      onEndReached={pagination ? handleEndReached : undefined}
      onMomentumScrollBegin={pagination ? handleMomentumScrollBegin : undefined}
      initialNumToRender={initialNumToRender}
      maxToRenderPerBatch={maxToRenderPerBatch}
      onEndReachedThreshold={onEndReachedThreshold}
      removeClippedSubviews={removeClippedSubviews}
      updateCellsBatchingPeriod={updateCellsBatchingPeriod}
      windowSize={windowSize}
      scrollEnabled={scrollEnabled}
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
    />
  );
};

export const AppList = memo(AppListComponent) as typeof AppListComponent;

const styles = StyleSheet.create({
  footer: {
    gap: viewPort(12),
    paddingVertical: viewPort(16),
  },
});
