import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import {
  getUserShortlistedPropertyIds,
  toggleShortlist as toggleShortlistRecord,
} from '@/lib/shortlist';

const EMPTY_IDS: string[] = [];

export const useShortlist = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const queryKey = ['shortlist', user?.uid] as const;

  const {
    data: shortlistedIds = EMPTY_IDS,
    isLoading: loading,
    error,
  } = useQuery({
    queryKey,
    queryFn: async () => {
      if (!user) throw new Error('You must be signed in to load your shortlist');
      return getUserShortlistedPropertyIds(user.uid);
    },
    enabled: Boolean(user),
    staleTime: 60_000,
  });

  const toggleShortlist = async (propertyId: string): Promise<boolean> => {
    if (!user) throw new Error('You must be signed in to update your shortlist');

    await queryClient.cancelQueries({ queryKey });
    const isAdded = await toggleShortlistRecord(user.uid, propertyId);
    queryClient.setQueryData<string[]>(queryKey, (currentIds = EMPTY_IDS) => {
      const updatedIds = new Set(currentIds);
      if (isAdded) updatedIds.add(propertyId);
      else updatedIds.delete(propertyId);
      return Array.from(updatedIds);
    });
    return isAdded;
  };

  const isShortlisted = (propertyId: string): boolean => shortlistedIds.includes(propertyId);

  return {
    shortlistedIds,
    isShortlisted,
    toggleShortlist,
    loading,
    error: error ? 'Failed to load your shortlist' : null,
    isAuthenticated: Boolean(user),
  };
};
