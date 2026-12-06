#!/usr/bin/env node
// Checks that cards use the shared design tokens (src/styles/tokens.ts)
// instead of literal colours or Home Assistant theme variables.
// Rules: .claude/skills/card-style-tokens/SKILL.md
//
// Usage: node scripts/check-style-tokens.mjs [card-name ...]
// Exits with 1 when it finds a problem.

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, basename } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const cardsDir = join(root, 'src', 'cards');

const NAMED_COLORS =
  'red|green|blue|yellow|orange|purple|violet|pink|gray|grey|cyan|magenta|brown|' +
  'lime|navy|teal|olive|maroon|silver|gold|indigo|white|black';

const checks = [
  {
    re: /#[0-9a-fA-F]{3,8}\b/g,
    msg: 'hex colour: use a --hap-* token',
  },
  {
    re: /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g,
    msg: 'colour function: use a --hap-* token (tints: color-mix with a token)',
  },
  {
    re: /var\(\s*--(?!hap-)(?:[\w-]*-color|rgb-[\w-]+|ha-card-background|card-background)\b/g,
    msg: 'HA theme variable used directly: use the --hap-* token that maps it',
  },
];

// Named colours only in styles files; `white`/`black` are fine inside color-mix().
const namedColor = new RegExp(`(?<![\\w-])(${NAMED_COLORS})(?![\\w-])`, 'g');

function stripComments(text) {
  // Keep newlines so line numbers stay right.
  return text
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
    .replace(/^(\s*)\/\/.*$/gm, '$1');
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    // Generated icon modules hold SVG markup, which may use neutral shading
    // (white, black, var(--hap-*, <fallback>)); see the boolean-status-card requirements.
    const skip = path.endsWith('.test.ts') || path.endsWith('.generated.ts');
    return path.endsWith('.ts') && !skip ? [path] : [];
  });
}

const wanted = process.argv.slice(2);
for (const card of wanted) {
  if (!existsSync(join(cardsDir, card))) {
    console.error(`Unknown card: ${card} (folders: ${readdirSync(cardsDir).join(', ')})`);
    process.exit(2);
  }
}
const dirs = wanted.length ? wanted.map((c) => join(cardsDir, c)) : [cardsDir];
const files = dirs.flatMap(walk);

const findings = [];

for (const file of files) {
  const rel = relative(root, file);
  const text = stripComments(readFileSync(file, 'utf8'));
  const lines = text.split('\n');
  const isStyles = basename(file) === 'styles.ts';

  lines.forEach((line, i) => {
    for (const { re, msg } of checks) {
      for (const m of line.matchAll(re)) findings.push(`${rel}:${i + 1}: ${msg} (${m[0]})`);
    }
    if (isStyles && !line.includes('color-mix(')) {
      for (const m of line.matchAll(namedColor)) {
        if (m[1] === 'transparent') continue;
        findings.push(`${rel}:${i + 1}: named colour: use a --hap-* token (${m[0]})`);
      }
    }
  });

  if (isStyles) {
    const animates = /animation(?:-name)?\s*:\s*(?!none)[\w-]/.test(text);
    if (animates && !text.includes('prefers-reduced-motion')) {
      findings.push(`${rel}:1: animations without a prefers-reduced-motion override`);
    }
  }
}

if (findings.length) {
  console.error(findings.join('\n'));
  console.error(
    `\n${findings.length} style token problem(s). See .claude/skills/card-style-tokens/SKILL.md`,
  );
  process.exit(1);
}
console.log(`Style tokens: ${files.length} file(s) checked, no problems.`);
