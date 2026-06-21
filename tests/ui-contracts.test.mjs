import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

const routePages = [
  "app/sobre/page.tsx",
  "app/ensino/page.tsx",
  "app/estudantes/page.tsx",
  "app/rotina/page.tsx",
  "app/cardapio/page.tsx",
  "app/documentos/page.tsx",
  "app/comunidade/page.tsx",
  "app/noticias/page.tsx",
  "app/contato/page.tsx",
];

test("every internal route owns descriptive metadata", () => {
  const violations = [];

  for (const path of routePages) {
    const source = read(path);

    if (!/export const metadata: Metadata = \{/u.test(source)) {
      violations.push(`${path}: missing metadata export`);
    }

    if (!/description:\s*["']/u.test(source)) {
      violations.push(`${path}: missing metadata description`);
    }
  }

  assert.deepEqual(violations, []);
});

test("internal routes use the shared PageHero", () => {
  const violations = routePages.filter((path) => !/<PageHero/u.test(read(path)));

  assert.deepEqual(violations, []);
});

test("layout exposes a keyboard skip link and main target", () => {
  const source = read("app/layout.tsx");
  const violations = [];

  if (!/href="#main-content"/u.test(source)) {
    violations.push('missing href="#main-content"');
  }

  if (!/<main id="main-content"/u.test(source)) {
    violations.push('missing <main id="main-content"');
  }

  assert.deepEqual(violations, []);
});

test("source has no hand-authored SVG or colored side stripe", () => {
  const sourceFiles = [
    "app/page.tsx",
    "app/components/Footer.tsx",
    "app/cardapio/CardapioExplorer.tsx",
    "app/globals.css",
  ];
  const violations = [];

  for (const path of sourceFiles) {
    const source = read(path);

    if (/<svg\b/u.test(source)) {
      violations.push(`${path}: contains hand-authored SVG`);
    }

    if (/border-l-[2-9]|feature-card::before/u.test(source)) {
      violations.push(`${path}: contains a colored side stripe`);
    }
  }

  assert.deepEqual(violations, []);
});
