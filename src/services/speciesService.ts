import { collection, doc, getDocFromServer, getDocsFromServer } from 'firebase/firestore';

import { Species } from '../types/species';
import { cacheCatalog } from './cacheService';
import { db } from './firebase';

const SPECIES_COLLECTION = 'species';

/**
 * Downloads the whole catalog and refreshes the offline cache.
 *
 * Search, filters and conservation stats run in memory, so they need every
 * species, not a page. `getDocsFromServer` is deliberate: offline, `getDocs`
 * resolves with an empty snapshot instead of failing, which would wipe the cache.
 */
export const fetchCatalog = async (): Promise<Species[]> => {
  const snapshot = await getDocsFromServer(collection(db, SPECIES_COLLECTION));
  const species = snapshot.docs
    .map((d) => ({ id: d.id, ...d.data() }) as Species)
    .sort((a, b) => a.commonName.localeCompare(b.commonName, 'pt-BR'));

  if (species.length > 0) {
    await cacheCatalog(species);
  }
  return species;
};

/** Fetches one species, for links to species missing from the local catalog. */
export const fetchSpeciesById = async (id: string): Promise<Species | null> => {
  const snapshot = await getDocFromServer(doc(db, SPECIES_COLLECTION, id));
  return snapshot.exists() ? ({ id: snapshot.id, ...snapshot.data() } as Species) : null;
};
