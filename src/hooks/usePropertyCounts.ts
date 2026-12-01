import { useState, useEffect } from 'react';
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
const LAND_TYPES: LandType[] = ['plot', 'agricultural', 'farm-houses'];
const LISTING_TYPES: ListingType[] = ['sale', 'rent', 'lease'];

export const usePropertyCounts = (): UsePropertyCountsReturn => {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let subscriptionTimer: number | undefined;

    const fetchCounts = () => {
      subscriptionTimer = window.setTimeout(() => {
        if (cachedCounts && cachedCounts.expiresAt > Date.now()) {
          setCounts(cachedCounts.counts);
          setLoading(false);
          return;
        }

        void Promise.all([
          import('firebase/firestore'),
          import('@/lib/firebase'),
        ]).then(async ([firestore, firebase]) => {
          if (!active) return;

          const propertiesRef = firestore.collection(firebase.db, 'properties');
          const jobs = PROPERTY_CATEGORIES.map(({ categorySlug }) => ({
            key: categorySlug,
            constraints: [firestore.where('categorySlug', '==', categorySlug)],
          }));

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

          const countMap: Record<string, number> = {};
          for (let index = 0; index < jobs.length; index += 4) {
            const results = await Promise.all(
              jobs.slice(index, index + 4).map(async ({ key, constraints }) => {
                const query = firestore.query(propertiesRef, ...constraints);
                const snapshot = await firestore.getCountFromServer(query);
                return [key, snapshot.data().count] as const;
              })
            );

            if (!active) return;
            results.forEach(([key, count]) => {
              countMap[key] = count;
            });
          }

          cachedCounts = {
            expiresAt: Date.now() + COUNTS_CACHE_DURATION_MS,
            counts: countMap,
          };
          setCounts(countMap);
          setLoading(false);
        }).catch((err) => {
          if (!active) return;
          console.error('Error fetching property counts:', err);
          setLoading(false);
        });
      }, 1500);
    };

    if (document.readyState === 'complete') {
      fetchCounts();
    } else {
      window.addEventListener('load', fetchCounts, { once: true });
    }

    return () => {
      active = false;
      window.removeEventListener('load', fetchCounts);
      if (subscriptionTimer !== undefined) window.clearTimeout(subscriptionTimer);
    };
  }, []);

  return { counts, loading };
};

export default usePropertyCounts;
