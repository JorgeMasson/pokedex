import { useCallback, useRef, useState } from 'react';
import type { UseListPaginationParams } from '../utils';

export const useListPagination = ({
  pagination,
  refreshing = false,
  onRefresh,
}: UseListPaginationParams) => {
  const loadingNextPageRef = useRef(false);
  const refreshingRef = useRef(false);
  const endReachedDuringMomentumRef = useRef(false);
  const [loadingNextPage, setLoadingNextPage] = useState(false);
  const [refreshingLocally, setRefreshingLocally] = useState(false);

  const handleEndReached = useCallback(async () => {
    if (
      !pagination?.hasNextPage ||
      pagination.isFetchingNextPage ||
      loadingNextPageRef.current ||
      endReachedDuringMomentumRef.current
    ) {
      return;
    }

    loadingNextPageRef.current = true;
    endReachedDuringMomentumRef.current = true;
    setLoadingNextPage(true);

    try {
      await pagination.onLoadNextPage();
    } finally {
      loadingNextPageRef.current = false;
      setLoadingNextPage(false);
    }
  }, [pagination]);

  const handleRefresh = useCallback(async () => {
    if (!onRefresh || refreshing || refreshingRef.current) {
      return;
    }

    refreshingRef.current = true;
    endReachedDuringMomentumRef.current = false;
    setRefreshingLocally(true);

    try {
      await onRefresh();
    } finally {
      refreshingRef.current = false;
      setRefreshingLocally(false);
    }
  }, [onRefresh, refreshing]);

  const handleMomentumScrollBegin = useCallback(() => {
    endReachedDuringMomentumRef.current = false;
  }, []);

  return {
    handleEndReached,
    handleMomentumScrollBegin,
    handleRefresh,
    isFetchingNextPage: Boolean(
      pagination?.isFetchingNextPage || loadingNextPage,
    ),
    isRefreshing: refreshing || refreshingLocally,
  };
};
