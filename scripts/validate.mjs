#!/usr/bin/env node
// Validates skills/*/SKILL.md frontmatter and that every relative Markdown link resolves.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const err = (file, msg) => errors.push(`${relative(root, file)}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    if (n === "node_modules" || n === ".git") return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// Minimal frontmatter parser: single-line `key: value` pairs between --- fences.
function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z_-]+):\s*(.*)$/);
    if (kv) { out[kv[1]] = kv[2].replace(/^["']|["']$/g, "").trim(); out[`${kv[1]}Raw`] = kv[2]; }
  }
  return out;
}

const skillsDir = join(root, "skills");
const skills = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());
for (const dir of skills) {
  const file = join(skillsDir, dir, "SKILL.md");
  if (!existsSync(file)) { err(file, "missing SKILL.md"); continue; }
  const fm = frontmatter(readFileSync(file, "utf8"));
  if (!fm) { err(file, "missing or malformed frontmatter"); continue; }
  if (fm.name !== dir) err(file, `name "${fm.name}" must equal folder "${dir}"`);
  if (!/^[a-z0-9-]{1,64}$/.test(fm.name ?? "")) err(file, "name must be lowercase letters, digits, hyphens (≤64)");
  if (!fm.description) err(file, "description missing");
  else if (/: | #/.test(fm.description) && !/^["']/.test(fm.descriptionRaw)) err(file, "unquoted description contains ': ' or ' #' (invalid YAML)");
  else if (fm.description.length >= 1024) err(file, `description is ${fm.description.length} chars (must be < 1024)`);
}

// Relative links in every Markdown file.
const linkRe = /\[[^\]]*\]\(([^)\s]+)\)/g;
for (const file of walk(root).filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(file, "utf8").replace(/```[\s\S]*?```/g, ""); // ignore code fences
  for (const [, href] of text.matchAll(linkRe)) {
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const target = resolve(dirname(file), decodeURI(href.split("#")[0]));
    if (!existsSync(target)) err(file, `broken link: ${href}`);
  }
}

for (const f of [".claude-plugin/plugin.json", ".claude-plugin/marketplace.json"]) {
  try { JSON.parse(readFileSync(join(root, f), "utf8")); } catch (e) { err(join(root, f), `invalid JSON: ${e.message}`); }
}

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n✗ ${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`✓ ${skills.length} skills valid, links resolve`);
