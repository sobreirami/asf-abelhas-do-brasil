import type { FilterOptions } from '@/contexts/FilterContext';
import type { Species } from '@/types/species';

/** Lowercases and strips diacritics, so "jatai" matches "Jataí". */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function matchesAny(selected: string[] | undefined, values: string[] | undefined): boolean {
  if (!selected || selected.length === 0) return true;
  return selected.some((value) => values?.includes(value));
}

export function filterSpecies(
  species: Species[],
  filters: FilterOptions,
  searchText = ''
): Species[] {
  const search = normalizeText(searchText);

  return species.filter((s) => {
    if (search) {
      const names = [s.commonName, s.scientificName, ...(s.otherNames ?? [])];
      if (!names.some((name) => normalizeText(name).includes(search))) return false;
    }
    if (filters.temperament && s.temperament !== filters.temperament) return false;
    if (filters.sociality && s.sociality !== filters.sociality) return false;
    if (filters.conservationStatus && s.conservationStatus !== filters.conservationStatus) {
      return false;
    }
    return (
      matchesAny(filters.biomes, s.biomes) &&
      matchesAny(filters.regions, s.regions) &&
      matchesAny(filters.tags, s.tags)
    );
  });
}

/** Number of filter groups in use (a group with several values counts once). */
export function countActiveFilters(filters: FilterOptions): number {
  return Object.values(filters).filter((value) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value)
  ).length;
}
