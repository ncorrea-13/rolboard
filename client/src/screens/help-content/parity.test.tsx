import { describe, expect, it } from "vitest";
import { helpContent } from "./index";

// Los ids se traducen a propósito (cada idioma tiene sus propios anclajes),
// así que se compara la estructura: mismas páginas, mismas secciones y mismos
// modos en el mismo orden. Si una versión agrega o quita una sección y la otra
// no, este test falla.
describe("helpContent parity", () => {
  const [es, en] = [helpContent.es, helpContent.en];

  const shape = (lang: typeof es) =>
    lang.map((page) => ({
      sections: page.sections.map((s) => ({ modes: s.modes ?? null })),
    }));

  it("has the same pages with the same sections and modes", () => {
    expect(shape(en)).toEqual(shape(es));
  });

  // Las secciones son los anclajes (#id) de la página, así que sus ids deben
  // ser únicos dentro de cada idioma. Los ids de página van por otro camino.
  it("keeps section ids unique within each language", () => {
    for (const lang of [es, en]) {
      const ids = lang.flatMap((p) => p.sections.map((s) => s.id));
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("gives every page and section a title and a summary", () => {
    for (const lang of [es, en]) {
      for (const page of lang) {
        expect(page.title.trim()).not.toBe("");
        expect(page.summary.trim()).not.toBe("");
        for (const section of page.sections) {
          expect(section.title.trim()).not.toBe("");
        }
      }
    }
  });
});
