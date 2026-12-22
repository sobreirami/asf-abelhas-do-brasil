import type { Species } from '@/types/species';
import { countActiveFilters, filterSpecies, normalizeText } from '@/utils/speciesFilters';

const catalog = require('../../../scripts/species-data.json').species as Species[];
const ids = (list: Species[]) => list.map((s) => s.id);

describe('normalizeText', () => {
  it('ignores case, accents and surrounding spaces', () => {
    expect(normalizeText('  JATAÍ ')).toBe('jatai');
  });
});

describe('filterSpecies', () => {
  it('returns everything without filters', () => {
    expect(filterSpecies(catalog, {})).toHaveLength(catalog.length);
  });

  it('finds an accented name typed without accents', () => {
    expect(ids(filterSpecies(catalog, {}, 'jatai'))).toContain('jatai');
  });

  it('searches scientific and alternative names', () => {
    expect(ids(filterSpecies(catalog, {}, 'megachile benigna'))).toEqual(['abelha-cortadeira']);
    expect(ids(filterSpecies(catalog, {}, 'cortadora-de-folhas'))).toContain('abelha-cortadeira');
  });

  it('matches any value inside a group and every group at once', () => {
    const result = filterSpecies(catalog, {
      biomes: ['Pampa', 'Pantanal'],
      temperament: 'docile',
    });
    const expected = catalog.filter(
      (s) =>
        (s.biomes.includes('Pampa') || s.biomes.includes('Pantanal')) && s.temperament === 'docile'
    );
    expect(result).toEqual(expected);
    expect(result.length).toBeGreaterThan(0);
  });

  it('treats empty groups as inactive', () => {
    expect(filterSpecies(catalog, { biomes: [], tags: [] })).toHaveLength(catalog.length);
  });
});

describe('countActiveFilters', () => {
  it('counts groups, not values, and skips empty ones', () => {
    expect(
      countActiveFilters({ biomes: ['Cerrado', 'Pampa'], tags: [], temperament: 'docile' })
    ).toBe(2);
    expect(countActiveFilters({ biomes: undefined })).toBe(0);
  });
});
