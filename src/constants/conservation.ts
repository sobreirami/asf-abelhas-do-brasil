import type { ConservationStatus } from '@/types/species';

/** Display order: most threatened first. */
export const CONSERVATION_STATUS_ORDER = [
  'critically-endangered',
  'endangered',
  'vulnerable',
  'data-deficient',
  'least-concern',
  'not-evaluated',
] as const satisfies readonly ConservationStatus[];

export const CONSERVATION_COLORS: Record<ConservationStatus, string> = {
  'critically-endangered': '#F0726A',
  endangered: '#F0726A',
  vulnerable: '#FFCB4D',
  'data-deficient': '#9EAB90',
  'least-concern': '#6FCF73',
  'not-evaluated': '#9EAB90',
};

export const THREATENED_STATUSES: ReadonlySet<ConservationStatus> = new Set<ConservationStatus>([
  'critically-endangered',
  'endangered',
  'vulnerable',
]);
