import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const srcPath = path.join(pkgRoot, 'src', 'tokens.json');
const distDir = path.join(pkgRoot, 'dist');

const tokens = JSON.parse(fs.readFileSync(srcPath, 'utf8'));

function flattenTokens(obj, prefix = []) {
  const entries = [];
  for (const [key, value] of Object.entries(obj)) {
    const next = [...prefix, key];
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      entries.push(...flattenTokens(value, next));
    } else {
      entries.push([`--rhs-${next.join('-')}`, String(value)]);
    }
  }
  return entries;
}

const flat = flattenTokens(tokens);
const cssLines = [
  '/* Gegenereerd uit packages/tokens/src/tokens.json — niet handmatig bewerken */',
  ':root {',
  ...flat.map(([name, val]) => `  ${name}: ${val};`),
  '}',
  '',
];
const cssContent = cssLines.join('\n');

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'tokens.css'), cssContent, 'utf8');

const jsContent = [
  '// Gegenereerd uit packages/tokens/src/tokens.json — niet handmatig bewerken',
  `export const tokens = ${JSON.stringify(tokens, null, 2)};`,
  `export const cssVariables = ${JSON.stringify(Object.fromEntries(flat), null, 2)};`,
  `export const tokensCss = ${JSON.stringify(cssContent)};`,
  '',
].join('\n');
fs.writeFileSync(path.join(distDir, 'index.js'), jsContent, 'utf8');

const dtsContent = [
  '// Gegenereerd uit packages/tokens/src/tokens.json — niet handmatig bewerken',
  `export declare const tokens: ${JSON.stringify(tokens, null, 2)};`,
  'export declare const cssVariables: Record<string, string>;',
  'export declare const tokensCss: string;',
  '',
].join('\n');
fs.writeFileSync(path.join(distDir, 'index.d.ts'), dtsContent, 'utf8');

console.log(`@rhs/tokens: ${flat.length} CSS-variabelen gegenereerd in dist/tokens.css`);
