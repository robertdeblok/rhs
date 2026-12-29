import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const tokensJson = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'src', 'tokens.json'), 'utf8'));

describe('@rhs/tokens', () => {
  it('bevat alle voorgeschreven Rijksoverheid.nl merkkleuren uit de briefing', () => {
    expect(tokensJson.color.brand).toBe('#154273');
    expect(tokensJson.color.link).toBe('#007bc7');
    expect(tokensJson.color.action).toBe('#01689b');
    expect(tokensJson.color.cta).toBe('#39870c');
    expect(tokensJson.color['cta-alt']).toBe('#ffb612');
    expect(tokensJson.color.text).toBe('#0f172a');
    expect(tokensJson.color['surface-subtle']).toBe('#f1f5f9');
    expect(tokensJson.color['table-header']).toBe('#e2e8f0');
    expect(tokensJson.color['field-border']).toBe('#64748b');
    expect(tokensJson.color.error).toBe('#d52b1e');
    expect(tokensJson.color.visited).toBe('#884488');
  });

  it('bevat knophoogtes (40, 48, 56 px), afrondingen, typografie en breekpunten', () => {
    expect(tokensJson.size['button-height-sm']).toBe('40px');
    expect(tokensJson.size['button-height-md']).toBe('48px');
    expect(tokensJson.size['button-height-lg']).toBe('56px');
    expect(tokensJson.radius.card).toBe('8px');
    expect(tokensJson.radius['brand-corner']).toBe('40px');
    expect(tokensJson.font['family-sans']).toContain("'Fira Sans'");
    expect(tokensJson.font['size-page-title']).toBe('40px');
    expect(tokensJson.font['line-height-page-title']).toBe('45px');
    expect(tokensJson.font['size-h2']).toBe('32px');
    expect(tokensJson.font['line-height-h2']).toBe('37px');
    expect(tokensJson.font['size-table']).toBe('16px');
    expect(tokensJson.space.md).toBe('12px');
    expect(tokensJson.breakpoint.sm).toBe('576px');
    expect(tokensJson.breakpoint.md).toBe('768px');
    expect(tokensJson.breakpoint.lg).toBe('992px');
    expect(tokensJson.breakpoint.xl).toBe('1200px');
    expect(tokensJson.size['content-narrow']).toBe('768px');
    expect(tokensJson.size['content-wide']).toBe('1168px');
  });

  it('genereert dist/tokens.css met :root CSS-variabelen', () => {
    const cssPath = path.join(pkgRoot, 'dist', 'tokens.css');
    expect(fs.existsSync(cssPath)).toBe(true);
    const css = fs.readFileSync(cssPath, 'utf8');
    expect(css).toContain(':root {');
    expect(css).toContain('--rhs-color-brand: #154273;');
    expect(css).toContain('--rhs-size-button-height-md: 48px;');
    expect(css).toContain('--rhs-space-md: 12px;');
  });
});
