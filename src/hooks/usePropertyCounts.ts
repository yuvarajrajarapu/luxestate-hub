import { useState, useEffect } from 'react';
import type { QueryConstraint } from 'firebase/firestore';
import { PROPERTY_CATEGORIES } from '@/types/property';
import type { LandType, ListingType } from '@/types/property';

interface UsePropertyCountsReturn {
  counts: Record<string, number>;
  loading: boolean;
}

interface CachedCounts {
  expiresAt: number;
  counts: Record<string, number>;
}

let cachedCounts: CachedCounts | undefined;
const COUNTS_CACHE_DURATION_MS = 5 * 60 * 1000;
const COUNTS_STORAGE_KEY = 'umy-property-counts-v1';
const LAND_TYPES: LandType[] = ['plot', 'agricultural', 'farm-houses'];
const LISTING_TYPES: ListingType[] = ['sale', 'rent', 'lease'];

function readStoredCounts(): CachedCounts | undefined {
  try {
    const stored = window.localStorage.getItem(COUNTS_STORAGE_KEY);
    if (!stored) return undefined;

    const value: unknown = JSON.parse(stored);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
    const cached = value as Partial<CachedCounts>;
    if (
      typeof cached.expiresAt !== 'number' ||
      !cached.counts ||
      typeof cached.counts !== 'object' ||
      Array.isArray(cached.counts) ||
      !Object.values(cached.counts).every((count) => Number.isSafeInteger(count) && count >= 0)
    ) {
      return undefined;
    }

    return cached as CachedCounts;
  } catch (error) {
    console.warn('Unable to read cached property counts:', error);
    return undefined;
  }
}

function storeCounts(value: CachedCounts): void {
  try {
    window.localStorage.setItem(COUNTS_STORAGE_KEY, JSON.stringify(value));
  } catch (error) {
    console.warn('Unable to cache property counts:', error);
  }
}

export const usePropertyCounts = (): UsePropertyCountsReturn => {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const cache = cachedCounts || readStoredCounts();
    if (cache) {
      cachedCounts = cache;
      setCounts(cache.counts);
      setLoading(false);
    }

    if (cache && cache.expiresAt > Date.now()) {
      return () => {
        active = false;
      };
    }

    void Promise.all([
      import('firebase/firestore'),
      import('@/lib/firebase'),
    ]).then(async ([firestore, firebase]) => {
      if (!active) return;

      const propertiesRef = firestore.collection(firebase.db, 'properties');
      const jobs: { key: string; constraints: QueryConstraint[] }[] = PROPERTY_CATEGORIES.map(
        ({ categorySlug }) => ({
          key: categorySlug,
          constraints: [firestore.where('categorySlug', '==', categorySlug)],
        })
      );

      LAND_TYPES.forEach((landType) => {
        jobs.push({
          key: landType,
          constraints: [
            firestore.where('categorySlug', '==', 'land-for-sale'),
            firestore.where('landType', '==', landType),
          ],
        });
      });

      LISTING_TYPES.forEach((listingType) => {
        jobs.push({
          key: `farm-houses-${listingType}`,
          constraints: [
            firestore.where('categorySlug', '==', 'land-for-sale'),
            firestore.where('landType', '==', 'farm-houses'),
            firestore.where('listingType', '==', listingType),
          ],
        });
      });

      const results = await Promise.all(
        jobs.map(async ({ key, constraints }) => {
          const query = firestore.query(propertiesRef, ...constraints);
          const snapshot = await firestore.getCountFromServer(query);
          return [key, snapshot.data().count] as const;
        })
      );
      if (!active) return;

      const countMap = Object.fromEntries(results);
      cachedCounts = {
        expiresAt: Date.now() + COUNTS_CACHE_DURATION_MS,
        counts: countMap,
      };
      storeCounts(cachedCounts);
      setCounts(countMap);
      setLoading(false);
    }).catch((error) => {
      if (!active) return;
      console.error('Error fetching property counts:', error);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  return { counts, loading };
};

export default usePropertyCounts;
