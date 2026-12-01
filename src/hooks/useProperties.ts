import { useState, useEffect, useRef } from 'react';
import type { QueryConstraint } from 'firebase/firestore';
import type { Property, ListingType, MainCategory } from '@/types/property';

interface UsePropertiesOptions {
  listingType?: ListingType | 'all';
  mainCategory?: MainCategory;
  categorySlug?: string;
  featured?: boolean;
  limit?: number;
  deferUntilLoad?: boolean;
}

interface UsePropertiesReturn {
  properties: Property[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadingMore: boolean;
  loadMore: () => Promise<void>;
}

// Convert Firestore document to Property type
const convertFirestoreDoc = (
  doc: any,
  Timestamp: typeof import('firebase/firestore').Timestamp
): Property => {
  const data = doc.data();
  return {
    ...data,
    id: doc.id,
    propertyCode: typeof data.propertyCode === 'string' ? data.propertyCode.toUpperCase() : doc.id,
    createdAt: data.createdAt instanceof Timestamp 
      ? data.createdAt.toDate() 
      : new Date(data.createdAt),
    updatedAt: data.updatedAt instanceof Timestamp 
      ? data.updatedAt.toDate() 
      : new Date(data.updatedAt),
  };
};

// Hook to fetch all properties with real-time updates
export const useProperties = (options: UsePropertiesOptions = {}): UsePropertiesReturn => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadMoreRef = useRef<() => Promise<void>>(async () => {});

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    let subscriptionTimer: number | undefined;
    let lastVisibleDoc: import('firebase/firestore').QueryDocumentSnapshot | undefined;
    let canLoadMore = false;
    let isLoadingMore = false;
    const pageSize = Math.max(1, Math.floor(options.limit ?? 24));

    setProperties([]);
    setLoading(true);
    setError(null);
    setHasMore(false);
    setLoadingMore(false);
    loadMoreRef.current = async () => {};

    const subscribeToProperties = async () => {
      try {
        const [firestore, firebase] = await Promise.all([
          import('firebase/firestore'),
          import('@/lib/firebase'),
        ]);
        if (!active) return;

        const constraints: QueryConstraint[] = [firestore.orderBy('createdAt', 'desc')];
        const propertiesRef = firestore.collection(firebase.db, 'properties');

        if (options.mainCategory) {
          constraints.unshift(firestore.where('mainCategory', '==', options.mainCategory));
        }

        if (options.categorySlug) {
          constraints.unshift(firestore.where('categorySlug', '==', options.categorySlug));
        }

        if (options.listingType && options.listingType !== 'all') {
          constraints.unshift(firestore.where('listingType', '==', options.listingType));
        }

        if (options.featured) {
          constraints.unshift(firestore.where('isFeatured', '==', true));
        }

        const q = firestore.query(propertiesRef, ...constraints, firestore.limit(pageSize + 1));

        unsubscribe = firestore.onSnapshot(
          q,
          (snapshot) => {
            if (!active) return;
            const pageDocs = snapshot.docs.slice(0, pageSize);
            lastVisibleDoc = pageDocs[pageDocs.length - 1];
            canLoadMore = snapshot.docs.length > pageSize;
            setHasMore(canLoadMore);

            const propertiesData = pageDocs.map((doc) =>
              convertFirestoreDoc(doc, firestore.Timestamp)
            );
            setProperties((current) => {
              const firstPageIds = new Set(propertiesData.map((property) => property.id));
              const remainingPages = current.filter((property) => !firstPageIds.has(property.id));
              return [...propertiesData, ...remainingPages];
            });
            setLoading(false);
            setError(null);
          },
          (err) => {
            if (!active) return;
            console.error('Error fetching properties:', err);
            setError('Failed to load properties');
            setLoading(false);
            setHasMore(false);
          }
        );

        loadMoreRef.current = async () => {
          if (!active || !canLoadMore || !lastVisibleDoc || isLoadingMore) return;

          isLoadingMore = true;
          setLoadingMore(true);
          try {
            const nextQuery = firestore.query(
              propertiesRef,
              ...constraints,
              firestore.startAfter(lastVisibleDoc),
              firestore.limit(pageSize + 1)
            );
            const snapshot = await firestore.getDocs(nextQuery);
            if (!active) return;

            const pageDocs = snapshot.docs.slice(0, pageSize);
            lastVisibleDoc = pageDocs[pageDocs.length - 1] ?? lastVisibleDoc;
            canLoadMore = snapshot.docs.length > pageSize;
            setHasMore(canLoadMore);

            const nextProperties = pageDocs.map((doc) =>
              convertFirestoreDoc(doc, firestore.Timestamp)
            );
            setProperties((current) => {
              const merged = new Map(current.map((property) => [property.id, property]));
              nextProperties.forEach((property) => merged.set(property.id, property));
              return Array.from(merged.values());
            });
          } catch (err) {
            if (!active) return;
            console.error('Error loading more properties:', err);
            setError('Failed to load more properties');
          } finally {
            isLoadingMore = false;
            if (active) setLoadingMore(false);
          }
        };
      } catch (err) {
        if (!active) return;
        console.error('Error initializing properties query:', err);
        setError('Failed to load properties');
        setLoading(false);
      }
    };

    const scheduleSubscription = () => {
      if (options.deferUntilLoad) {
        subscriptionTimer = window.setTimeout(() => {
          void subscribeToProperties();
        }, 1500);
      } else {
        void subscribeToProperties();
      }
    };

    if (options.deferUntilLoad && document.readyState !== 'complete') {
      window.addEventListener('load', scheduleSubscription, { once: true });
    } else {
      scheduleSubscription();
    }

    return () => {
      active = false;
      unsubscribe?.();
      loadMoreRef.current = async () => {};
      window.removeEventListener('load', scheduleSubscription);
      if (subscriptionTimer !== undefined) window.clearTimeout(subscriptionTimer);
    };
  }, [
    options.listingType,
    options.mainCategory,
    options.categorySlug,
    options.featured,
    options.limit,
    options.deferUntilLoad,
  ]);

  return {
    properties,
    loading,
    error,
    hasMore,
    loadingMore,
    loadMore: () => loadMoreRef.current(),
  };
};

// Hook to fetch a single property by ID
export const useProperty = (codeOrId: string | undefined) => {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    if (!codeOrId) {
      setLoading(false);
      setError('Property code is required');
      return () => {
        active = false;
      };
    }

    const fetchProperty = async () => {
      try {
        const [firestore, firebase] = await Promise.all([
          import('firebase/firestore'),
          import('@/lib/firebase'),
        ]);
        if (!active) return;

        const code = codeOrId.trim();
        const propertiesRef = firestore.collection(firebase.db, 'properties');

        // Prefer propertyCode lookup to keep URLs stable; fall back to document ID.
        const codeQuery = firestore.query(
          propertiesRef,
          firestore.where('propertyCode', '==', code.toUpperCase()),
          firestore.limit(1)
        );
        const codeSnapshot = await firestore.getDocs(codeQuery);

        if (!codeSnapshot.empty) {
          setProperty(convertFirestoreDoc(codeSnapshot.docs[0], firestore.Timestamp));
          setError(null);
          return;
        }

        const docRef = firestore.doc(firebase.db, 'properties', code);
        const docSnap = await firestore.getDoc(docRef);

        if (docSnap.exists()) {
          setProperty(convertFirestoreDoc(docSnap, firestore.Timestamp));
          setError(null);
        } else {
          setError('Property not found');
          setProperty(null);
        }
      } catch (err) {
        if (!active) return;
        console.error('Error fetching property:', err);
        setError('Failed to load property');
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchProperty();

    return () => {
      active = false;
    };
  }, [codeOrId]);

  return { property, loading, error };
};

export default useProperties;
