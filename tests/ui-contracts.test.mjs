import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));
const appRoot = join(repositoryRoot, "app");

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

function scriptKind(path) {
  switch (extname(path).toLowerCase()) {
    case ".js":
      return ts.ScriptKind.JS;
    case ".jsx":
      return ts.ScriptKind.JSX;
    case ".tsx":
      return ts.ScriptKind.TSX;
    default:
      throw new Error(`Unsupported UI source extension: ${path}`);
  }
}

function parseSource(path) {
  return ts.createSourceFile(
    path,
    read(path),
    ts.ScriptTarget.Latest,
    true,
    scriptKind(path),
  );
}

function findNode(node, predicate) {
  if (predicate(node)) {
    return node;
  }

  return ts.forEachChild(node, (child) => findNode(child, predicate));
}

function findNodes(root, predicate) {
  const matches = [];

  function visit(node) {
    if (predicate(node)) {
      matches.push(node);
    }

    ts.forEachChild(node, visit);
  }

  visit(root);
  return matches;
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

function hasModifier(node, kind) {
  return node.modifiers?.some((modifier) => modifier.kind === kind) ?? false;
}

function defaultExportRenderRoot(sourceFile) {
  const component = sourceFile.statements.find(
    (statement) =>
      ts.isFunctionDeclaration(statement) &&
      hasModifier(statement, ts.SyntaxKind.ExportKeyword) &&
      hasModifier(statement, ts.SyntaxKind.DefaultKeyword),
  );

  if (!component?.body) {
    return undefined;
  }

  const returnStatement = component.body.statements.find(ts.isReturnStatement);
  return returnStatement?.expression
    ? unwrapExpression(returnStatement.expression)
    : undefined;
}

function hasPageHeroImport(sourceFile, pagePath) {
  const expectedTarget = resolve(repositoryRoot, "app/components/PageHero");

  return sourceFile.statements.some((statement) => {
    if (
      !ts.isImportDeclaration(statement) ||
      !statement.importClause?.name ||
      statement.importClause.name.text !== "PageHero" ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      !statement.moduleSpecifier.text.startsWith(".")
    ) {
      return false;
    }

    const importedTarget = resolve(
      repositoryRoot,
      dirname(pagePath),
      statement.moduleSpecifier.text,
    ).replace(/\.(?:js|jsx|ts|tsx)$/u, "");

    return importedTarget === expectedTarget;
  });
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

function staticJsxAttributeValue(attribute) {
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

function jsxAttributeValue(element, attributeName) {
  const attribute = element.attributes.properties.find(
    (property) =>
      ts.isJsxAttribute(property) &&
      ts.isIdentifier(property.name) &&
      property.name.text === attributeName,
  );

  return staticJsxAttributeValue(attribute);
}

function isJsxElementNamed(node, tagName) {
  return (
    (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
    ts.isIdentifier(node.tagName) &&
    node.tagName.text === tagName
  );
}

function hasJsxElement(root, tagName, attributes = {}) {
  return Boolean(
    findNode(root, (node) => {
      if (!isJsxElementNamed(node, tagName)) {
        return false;
      }

      return Object.entries(attributes).every(
        ([name, value]) => jsxAttributeValue(node, name) === value,
      );
    }),
  );
}

function listUiSourceFiles(directory = appRoot) {
  const files = [];

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...listUiSourceFiles(absolutePath));
    } else if (
      entry.isFile() &&
      [".js", ".jsx", ".tsx"].includes(extname(entry.name).toLowerCase())
    ) {
      files.push(relative(repositoryRoot, absolutePath).split(sep).join("/"));
    }
  }

  return files.sort();
}

function nodeLocation(path, sourceFile, node) {
  const { line } = sourceFile.getLineAndCharacterOfPosition(
    node.getStart(sourceFile),
  );
  return `${path}:${line + 1}`;
}

function sideStripeClasses(value) {
  return value.split(/\s+/u).filter((className) => {
    const utility = className
      .split(":")
      .at(-1)
      ?.replace(/^!|!$/gu, "");

    return /^border-l-[2-9]$/u.test(utility ?? "");
  });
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
    const object = metadataObject(parseSource(path));

    if (!object) {
      violations.push(`${path}: missing export const metadata: Metadata object`);
    } else if (!hasNonEmptyDescription(object)) {
      violations.push(`${path}: metadata has no non-empty literal description`);
    }
  }

  assert.deepEqual(violations, []);
});

test("internal routes use the shared PageHero", () => {
  const violations = [];

  for (const path of routePages) {
    const sourceFile = parseSource(path);
    const renderRoot = defaultExportRenderRoot(sourceFile);

    if (!hasPageHeroImport(sourceFile, path)) {
      violations.push(`${path}: missing default PageHero import`);
    }

    if (!renderRoot || !hasJsxElement(renderRoot, "PageHero")) {
      violations.push(`${path}: default render does not use PageHero`);
    }
  }

  assert.deepEqual(violations, []);
});

test("layout exposes a keyboard skip link and main target", () => {
  const sourceFile = parseSource("app/layout.tsx");
  const renderRoot = defaultExportRenderRoot(sourceFile);
  const violations = [];

  if (!renderRoot) {
    violations.push("missing default layout render");
  } else if (!hasJsxElement(renderRoot, "a", { href: "#main-content" })) {
    violations.push('missing a[href="#main-content"]');
  }

  if (!renderRoot) {
    violations.push("missing default layout render for main target");
  } else if (!hasJsxElement(renderRoot, "main", { id: "main-content" })) {
    violations.push('missing main[id="main-content"]');
  }

  assert.deepEqual(violations, []);
});

test("source has no hand-authored SVG", () => {
  const violations = [];

  for (const path of listUiSourceFiles()) {
    const sourceFile = parseSource(path);
    const svgElements = findNodes(sourceFile, (node) =>
      isJsxElementNamed(node, "svg"),
    );

    for (const element of svgElements) {
      violations.push(
        `${nodeLocation(path, sourceFile, element)}: hand-authored SVG`,
      );
    }
  }

  assert.deepEqual(violations, []);
});

test("source has no colored side stripe", () => {
  const violations = [];

  for (const path of listUiSourceFiles()) {
    const sourceFile = parseSource(path);
    const classNameAttributes = findNodes(
      sourceFile,
      (node) =>
        ts.isJsxAttribute(node) &&
        ts.isIdentifier(node.name) &&
        node.name.text === "className",
    );

    for (const attribute of classNameAttributes) {
      const value = staticJsxAttributeValue(attribute);
      const stripeClasses = value ? sideStripeClasses(value) : [];

      if (stripeClasses.length > 0) {
        violations.push(
          `${nodeLocation(path, sourceFile, attribute)}: ${stripeClasses.join(", ")}`,
        );
      }
    }
  }

  const cssWithoutComments = read("app/globals.css").replace(
    /\/\*[\s\S]*?\*\//gu,
    "",
  );
  if (/\.feature-card::before\s*\{/u.test(cssWithoutComments)) {
    violations.push("app/globals.css: contains .feature-card::before selector");
  }

  assert.deepEqual(violations, []);
});
