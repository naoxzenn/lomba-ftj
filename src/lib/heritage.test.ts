import { describe, expect, it } from 'vitest';
import { filterHeritage, openingTimings } from './heritage';

describe('Heritage categories', () => {
  it('includes the four requested historical sites', () => {
    expect(filterHeritage('Situs Bersejarah').map(item => item.id)).toEqual(['keraton', 'mangkunegaran', 'vastenburg', 'museum']);
  });
  it('includes the four requested culture collections', () => {
    expect(filterHeritage('Eksotis & Budaya').map(item => item.id)).toEqual(['laweyan', 'kauman', 'batik', 'seni']);
  });
  it('shows all eight collections without a category restriction', () => {
    expect(filterHeritage('Semua')).toHaveLength(8);
  });
});
describe('Gate transition timing', () => {
  it('reveals the landing at 1000ms and completes the bloom at 1750ms', () => {
    expect(openingTimings).toEqual({ zoom: 950, bloom: 450, reveal: 1000, complete: 1750 });
  });
});
