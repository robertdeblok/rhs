/**
 * Controleert dat componenten geen losse hex-kleurcodes of pixelmaten buiten packages/tokens gebruiken.
 */
import fs from 'node:fs';
import path from 'node:path';

const COMPONENTS_DIR = path.resolve('packages/components/src/components');

function walk(dir) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (entry.name.endsWith('.ts') && !entry.name.endsWith('.test.ts')) {
      files.push(full);
    }
  }
  return files;
}

const errors = [];
const HEX_COLOR = /#[0-9a-fA-F]{3,8}\b/g;
const RAW_PX = /(?<![\w-])\d+(?:\.\d+)?px\b/g;

for (const file of walk(COMPONENTS_DIR)) {
  const src = fs.readFileSync(file, 'utf8');
  // Alleen CSS-blokken (css`...`) controleren op losse kleuren/px
  const cssBlocks = [...src.matchAll(/css`([\s\S]*?)`/g)];
  for (const match of cssBlocks) {
    const block = match[1];
    // Strip comments
    const cleaned = block.replace(/\/\*[\s\S]*?\*\//g, '');
    const lines = cleaned.split('\n');
    for (const line of lines) {
      // Sta 0px of media-query breakpoints met commentaar niet toe zonder token; 0 zonder eenheid is ok
      const hexMatches = line.match(HEX_COLOR);
      if (hexMatches) {
        errors.push(`${path.relative(process.cwd(), file)}: losse kleurcode gevonden (${hexMatches.join(', ')}): ${line.trim()}`);
      }
      const pxMatches = line.match(RAW_PX);
      if (pxMatches) {
        // Sta alleen @media (...) breakpoints of 0px/1px? Nee: geen losse px-maten in component-CSS!
        // Alleen 1px in .visually-hidden clip/width/height voor schermlezers is toegestaan via commentaar /* sr-only */
        if (!line.includes('/* sr-only */')) {
          errors.push(`${path.relative(process.cwd(), file)}: losse px-maat gevonden (${pxMatches.join(', ')}): ${line.trim()}`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Token-controle mislukt — gebruik design tokens uit @rhs/tokens:\n');
  for (const err of errors) {
    console.error('  -', err);
  }
  process.exit(1);
}

console.log('Token-controle geslaagd: geen losse kleurcodes of px-maten in component-CSS.');
