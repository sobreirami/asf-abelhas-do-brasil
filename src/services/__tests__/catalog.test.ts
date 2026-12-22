import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDocsFromServer } from 'firebase/firestore';

import { clearSpeciesCache, getCachedCatalog, hasFreshCache } from '@/services/cacheService';
import { fetchCatalog } from '@/services/speciesService';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('@/services/firebase', () => ({ db: {} }));
jest.mock('firebase/firestore', () => ({
  collection: jest.fn(),
  doc: jest.fn(),
  getDocFromServer: jest.fn(),
  getDocsFromServer: jest.fn(),
}));

const mockedGetDocs = getDocsFromServer as jest.Mock;
const snapshot = (names: string[]) => ({
  docs: names.map((commonName) => ({ id: commonName, data: () => ({ commonName }) })),
});

beforeEach(async () => {
  await AsyncStorage.clear();
  mockedGetDocs.mockReset();
});

it('returns the catalog in Portuguese alphabetical order and caches it', async () => {
  mockedGetDocs.mockResolvedValue(snapshot(['Uruçu', 'Árvore', 'Benjoi']));

  const species = await fetchCatalog();

  expect(species.map((s) => s.commonName)).toEqual(['Árvore', 'Benjoi', 'Uruçu']);
  expect(await getCachedCatalog()).toEqual(species);
  expect(await hasFreshCache()).toBe(true);
});

it('keeps the cached catalog when a download fails or comes back empty', async () => {
  mockedGetDocs.mockResolvedValueOnce(snapshot(['Jataí']));
  await fetchCatalog();

  mockedGetDocs.mockRejectedValueOnce(new Error('unavailable'));
  await expect(fetchCatalog()).rejects.toThrow('unavailable');
  mockedGetDocs.mockResolvedValueOnce(snapshot([]));
  await fetchCatalog();

  expect((await getCachedCatalog())?.map((s) => s.id)).toEqual(['Jataí']);
});

it('treats a catalog older than 24 hours as stale', async () => {
  mockedGetDocs.mockResolvedValue(snapshot(['Jataí']));
  await fetchCatalog();

  jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 25 * 60 * 60 * 1000);
  expect(await hasFreshCache()).toBe(false);
  jest.restoreAllMocks();
});

it('clears species without touching preferences or onboarding', async () => {
  await AsyncStorage.setItem('@theme_preference', 'dark');
  await AsyncStorage.setItem('@onboarding_completed', 'true');
  mockedGetDocs.mockResolvedValue(snapshot(['Jataí']));
  await fetchCatalog();

  await clearSpeciesCache();

  expect(await getCachedCatalog()).toBeNull();
  expect(await AsyncStorage.getItem('@theme_preference')).toBe('dark');
  expect(await AsyncStorage.getItem('@onboarding_completed')).toBe('true');
});
