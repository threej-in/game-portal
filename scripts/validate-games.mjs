import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const catalogFiles = ["lib/games.ts", "lib/talha37-games.ts"];
const requiredFields = ["slug", "title", "embedUrl"];

function readCatalog(file) {
  const absolutePath = path.join(root, file);
  const sourceText = fs.readFileSync(absolutePath, "utf8");
  const source = ts.createSourceFile(file, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const entries = [];

  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const entry = {
        file,
        line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1,
      };

      for (const property of node.properties) {
        if (!ts.isPropertyAssignment(property) || !ts.isStringLiteralLike(property.initializer)) {
          continue;
        }

        const name = property.name.getText(source).replace(/^["']|["']$/g, "");
        if (requiredFields.includes(name)) {
          entry[name] = property.initializer.text;
        }
      }

      if (requiredFields.every((field) => entry[field])) {
        entries.push(entry);
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(source);
  return entries;
}

function normalizeTitle(title) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeLaunchUrl(value) {
  const url = new URL(value, "https://threej.in");
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  const pathname = decodeURIComponent(url.pathname)
    .replace(/\/index\.html?$/i, "")
    .replace(/\/+$/, "") || "/";

  return `${host}${pathname.toLowerCase()}`;
}

function findDuplicates(entries, label, getKey) {
  const groups = new Map();

  for (const entry of entries) {
    const key = getKey(entry);
    const matches = groups.get(key) ?? [];
    matches.push(entry);
    groups.set(key, matches);
  }

  return [...groups.entries()]
    .filter(([, matches]) => matches.length > 1)
    .map(([key, matches]) => ({ label, key, matches }));
}

const games = catalogFiles.flatMap(readCatalog);
const duplicateGroups = [
  ...findDuplicates(games, "slug", (game) => game.slug.toLowerCase()),
  ...findDuplicates(games, "normalized title", (game) => normalizeTitle(game.title)),
  ...findDuplicates(games, "normalized launch URL", (game) => normalizeLaunchUrl(game.embedUrl)),
];

if (duplicateGroups.length > 0) {
  console.error("[validate-games] Duplicate game entries found:");

  for (const group of duplicateGroups) {
    console.error(`\n${group.label}: ${group.key}`);
    for (const game of group.matches) {
      console.error(`  ${game.file}:${game.line} - ${game.title} (${game.slug})`);
    }
  }

  process.exit(1);
}

console.log(`[validate-games] Validated ${games.length} games with no duplicate slugs, titles, or launch URLs.`);
