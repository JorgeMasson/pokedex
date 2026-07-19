import { useEffect, useMemo, useState } from 'react';
import type { OfflineQueryParams } from '../utils';

export const useOfflineQuery = <T>({
  cacheKey,
  remoteData,
  fallbackData,
  hasData,
  loadLocal,
  persistRemote,
}: OfflineQueryParams<T>) => {
  const [localData, setLocalData] = useState(fallbackData);
  const [localLoaded, setLocalLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLocalLoaded(false);

      try {
        const cachedData = await loadLocal();

        if (mounted && cachedData && hasData(cachedData)) {
          setLocalData(cachedData);
        }
      } catch (error) {
        console.warn(`Unable to read offline cache ${cacheKey}`, error);
      } finally {
        if (mounted) {
          setLocalLoaded(true);
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [cacheKey, hasData, loadLocal]);

  useEffect(() => {
    if (!hasData(remoteData)) {
      return;
    }

    setLocalData(remoteData);
    persistRemote(remoteData).catch(error => {
      console.warn(`Unable to persist offline cache ${cacheKey}`, error);
    });
  }, [cacheKey, hasData, persistRemote, remoteData]);

  const data = useMemo(
    () => (hasData(remoteData) ? remoteData : localData),
    [hasData, localData, remoteData],
  );

  return {
    data,
    hasOfflineData: !hasData(remoteData) && hasData(localData),
    localLoaded,
  };
};

