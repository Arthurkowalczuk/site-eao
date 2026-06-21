import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));
const appRoot = join(repositoryRoot, "app");

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

function parseTsx(path) {
  return ts.createSourceFile(
    path,
    read(path),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
}

function findNode(node, predicate) {
  if (predicate(node)) {
    return node;
  }

  return ts.forEachChild(node, (child) => findNode(child, predicate));
}

function unwrapExpression(expression) {
  let current = expression;

  while (
    ts.isParenthesizedExpression(current) ||
    ts.isAsExpression(current) ||
    ts.isSatisfiesExpression(current)
  ) {
    current = current.expression;
  }

  return current;
}

function propertyNameText(name) {
  if (ts.isIdentifier(name) || ts.isStringLiteralLike(name)) {
    return name.text;
  }

  if (
    ts.isComputedPropertyName(name) &&
    ts.isStringLiteralLike(unwrapExpression(name.expression))
  ) {
    return unwrapExpression(name.expression).text;
  }

  return undefined;
}

function metadataObject(sourceFile) {
  for (const statement of sourceFile.statements) {
    if (
      !ts.isVariableStatement(statement) ||
      !(statement.declarationList.flags & ts.NodeFlags.Const) ||
      !statement.modifiers?.some(
        (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
      )
    ) {
      continue;
    }

    for (const declaration of statement.declarationList.declarations) {
      const type = declaration.type;
      const initializer = declaration.initializer;

      if (
        !ts.isIdentifier(declaration.name) ||
        declaration.name.text !== "metadata" ||
        !type ||
        !ts.isTypeReferenceNode(type) ||
        !ts.isIdentifier(type.typeName) ||
        type.typeName.text !== "Metadata" ||
        !initializer
      ) {
        continue;
      }

      const object = unwrapExpression(initializer);
      if (ts.isObjectLiteralExpression(object)) {
        return object;
      }
    }
  }

  return undefined;
}

function hasNonEmptyDescription(object) {
  return object.properties.some((property) => {
    if (
      !ts.isPropertyAssignment(property) ||
      propertyNameText(property.name) !== "description"
    ) {
      return false;
    }

    const value = unwrapExpression(property.initializer);
    return ts.isStringLiteralLike(value) && value.text.trim().length > 0;
  });
}

function jsxAttributeValue(element, attributeName) {
  const attribute = element.attributes.properties.find(
    (property) =>
      ts.isJsxAttribute(property) &&
      ts.isIdentifier(property.name) &&
      property.name.text === attributeName,
  );

  if (!attribute?.initializer) {
    return undefined;
  }

  if (ts.isStringLiteralLike(attribute.initializer)) {
    return attribute.initializer.text;
  }

  if (ts.isJsxExpression(attribute.initializer) && attribute.initializer.expression) {
    const value = unwrapExpression(attribute.initializer.expression);
    if (ts.isStringLiteralLike(value)) {
      return value.text;
    }
  }

  return undefined;
}

function hasJsxElement(sourceFile, tagName, attributes = {}) {
  return Boolean(
    findNode(sourceFile, (node) => {
      if (
        !ts.isJsxOpeningElement(node) &&
        !ts.isJsxSelfClosingElement(node)
      ) {
        return false;
      }

      if (!ts.isIdentifier(node.tagName) || node.tagName.text !== tagName) {
        return false;
      }

      return Object.entries(attributes).every(
        ([name, value]) => jsxAttributeValue(node, name) === value,
      );
    }),
  );
}

function listTsxFiles(directory = appRoot) {
  const files = [];

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...listTsxFiles(absolutePath));
    } else if (entry.isFile() && entry.name.endsWith(".tsx")) {
      files.push(relative(repositoryRoot, absolutePath).split(sep).join("/"));
    }
  }

  return files.sort();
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
    const object = metadataObject(parseTsx(path));

    if (!object) {
      violations.push(`${path}: missing export const metadata: Metadata object`);
    } else if (!hasNonEmptyDescription(object)) {
      violations.push(`${path}: metadata has no non-empty literal description`);
    }
  }

  assert.deepEqual(violations, []);
});

test("internal routes use the shared PageHero", () => {
  const violations = routePages.filter(
    (path) => !hasJsxElement(parseTsx(path), "PageHero"),
  );

  assert.deepEqual(violations, []);
});

test("layout exposes a keyboard skip link and main target", () => {
  const sourceFile = parseTsx("app/layout.tsx");
  const violations = [];

  if (!hasJsxElement(sourceFile, "a", { href: "#main-content" })) {
    violations.push('missing a[href="#main-content"]');
  }

  if (!hasJsxElement(sourceFile, "main", { id: "main-content" })) {
    violations.push('missing main[id="main-content"]');
  }

  assert.deepEqual(violations, []);
});

test("source has no hand-authored SVG", () => {
  const violations = listTsxFiles().filter((path) =>
    hasJsxElement(parseTsx(path), "svg"),
  );

  assert.deepEqual(violations, []);
});

test("feature cards have no colored side stripe", () => {
  const violations = /feature-card::before/u.test(read("app/globals.css"))
    ? ["app/globals.css: contains feature-card::before"]
    : [];

  assert.deepEqual(violations, []);
});
