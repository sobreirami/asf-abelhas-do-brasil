import { Species } from '@/types/species';
import { storageAdapter } from './storage';

const CACHE_KEYS = {
  CATALOG: '@species_catalog',
  LAST_UPDATE: '@species_catalog_last_update',
};

// Written by versions that cached only the first page of the catalog
const LEGACY_KEYS = ['@species_cache', '@featured_cache', '@cache_last_update'];

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const cacheCatalog = async (species: Species[]): Promise<void> => {
  try {
    await storageAdapter.setItem(CACHE_KEYS.CATALOG, JSON.stringify(species));
    await storageAdapter.setItem(CACHE_KEYS.LAST_UPDATE, Date.now().toString());
  } catch (error) {
    console.warn('Failed to cache the species catalog:', error);
  }
};

export const getCachedCatalog = async (): Promise<Species[] | null> => {
  try {
    const cached = await storageAdapter.getItem(CACHE_KEYS.CATALOG);
    const species: unknown = cached ? JSON.parse(cached) : null;
    return Array.isArray(species) && species.length > 0 ? (species as Species[]) : null;
  } catch {
    return null;
  }
};

export const hasFreshCache = async (): Promise<boolean> => {
  try {
    const lastUpdate = Number(await storageAdapter.getItem(CACHE_KEYS.LAST_UPDATE));
    const age = Date.now() - lastUpdate;
    return lastUpdate > 0 && age >= 0 && age < CACHE_DURATION;
  } catch {
    return false;
  }
};

/** Removes downloaded species only — preferences, favorites and onboarding state are kept. */
export const clearSpeciesCache = async (): Promise<void> => {
  await storageAdapter.multiRemove([...Object.values(CACHE_KEYS), ...LEGACY_KEYS]);
};
