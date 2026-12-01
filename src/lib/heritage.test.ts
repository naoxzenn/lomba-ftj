import { describe, expect, it } from "vitest";
import { CATEGORIES, filterHeritage, heritageItems, openingTimings } from "./heritage";

describe("Heritage categories and data integrity", () => {
  it("includes the four requested historical sites", () => {
    expect(filterHeritage("Situs Bersejarah").map((item) => item.id)).toEqual([
      "keraton",
      "mangkunegaran",
      "vastenburg",
      "museum",
    ]);
  });

  it("includes the four requested culture collections", () => {
    expect(filterHeritage("Eksotis & Budaya").map((item) => item.id)).toEqual([
      "laweyan",
      "kauman",
      "batik",
      "seni",
    ]);
  });

  it("includes the four requested city icon & education sites", () => {
    expect(filterHeritage("Ikon Kota & Edukasi").map((item) => item.id)).toEqual([
      "sheikh-zayed",
      "manahan",
      "tahir-museum",
      "techno-park",
    ]);
  });

  it("includes the four requested green open spaces", () => {
    expect(filterHeritage("Ruang Terbuka Hijau").map((item) => item.id)).toEqual([
      "balekambang",
      "sriwedari",
      "cerdas-jebres",
      "tirtonadi",
    ]);
  });

  it("shows all sixteen items when category is Semua", () => {
    expect(filterHeritage("Semua")).toHaveLength(16);
    expect(heritageItems).toHaveLength(16);
  });

  it("validates schema completeness for all heritage entries", () => {
    const ids = new Set<string>();
    const numbers = new Set<string>();

    for (const item of heritageItems) {
      expect(item.id).toBeTruthy();
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);

      expect(item.number).toMatch(/^\d{2}$/);
      expect(numbers.has(item.number)).toBe(false);
      numbers.add(item.number);

      expect(item.title).toBeTruthy();
      expect(item.subtitle).toBeTruthy();
      expect(item.name).toBeTruthy();
      expect(CATEGORIES).toContain(item.category);
      expect(item.category).not.toBe("Semua");
      expect(item.tag).toBeTruthy();
      expect(item.district).toBeTruthy();
      expect(item.location).toBeTruthy();
      expect(item.address).toContain("Kota Surakarta");
      expect(item.openingHours).toBeTruthy();
      expect(item.year).toBeTruthy();
      expect(item.mapUrl).toMatch(/^https:\/\/maps\.google\.com\/\?q=/);
      expect(item.lat).toBeGreaterThanOrEqual(-7.6);
      expect(item.lat).toBeLessThanOrEqual(-7.4);
      expect(item.lng).toBeGreaterThanOrEqual(110.7);
      expect(item.lng).toBeLessThanOrEqual(111.0);
      expect(item.summary).toBeTruthy();
      expect(item.description).toBeTruthy();
      expect(item.story).toBeTruthy();
      expect(item.details).toBeTruthy();

      if (item.image) {
        expect(item.image).toMatch(/^\/images\/[\w-]+\.(webp|png)$/);
      }
    }
  });
});

describe("Gate transition timing", () => {
  it("reveals the landing at 1000ms and completes the bloom at 1750ms", () => {
    expect(openingTimings).toEqual({ zoom: 950, bloom: 450, reveal: 1000, complete: 1750 });
  });
});
