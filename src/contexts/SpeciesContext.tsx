import React, { createContext, use, useCallback, useEffect, useMemo, useState } from 'react';

import { getCachedCatalog, hasFreshCache } from '@/services/cacheService';
import { fetchCatalog } from '@/services/speciesService';
import type { Species } from '@/types/species';

type SpeciesContextType = {
  species: Species[];
  featuredSpecies: Species[];
  loading: boolean;
  /** True when the last download failed. `species` may still hold cached data. */
  error: boolean;
  refresh: () => Promise<void>;
};

const SpeciesContext = createContext<SpeciesContextType | undefined>(undefined);

export function SpeciesProvider({ children }: { children: React.ReactNode }) {
  const [species, setSpecies] = useState<Species[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setSpecies(await fetchCatalog());
      setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    // Show cached data right away, then download when it is missing or stale
    const load = async () => {
      const cached = await getCachedCatalog();
      if (cached) {
        setSpecies(cached);
        setLoading(false);
      }
      if (!cached || !(await hasFreshCache())) {
        await refresh();
      }
      setLoading(false);
    };
    load();
  }, [refresh]);

  const featuredSpecies = useMemo(() => species.filter((s) => s.featured), [species]);

  return (
    <SpeciesContext value={{ species, featuredSpecies, loading, error, refresh }}>
      {children}
    </SpeciesContext>
  );
}

export function useSpecies() {
  const context = use(SpeciesContext);
  if (context === undefined) {
    throw new Error('useSpecies must be used within a SpeciesProvider');
  }
  return context;
}
