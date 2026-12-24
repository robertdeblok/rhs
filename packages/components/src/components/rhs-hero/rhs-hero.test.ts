import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-hero.js';
import type { RhsHero } from './rhs-hero.js';

describe('rhs-hero', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert hoogte-, blok- en credits-varianten en waarschuwt bij ongeldige waarden', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-hero') as RhsHero;
    el.height = 'high';
    el.block = 'attention';
    el.credits = 'Beeld: Rijksoverheid';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.rhs-hero--high')).not.toBeNull();
    expect(el.shadowRoot?.querySelector('.rhs-hero__block--attention')).not.toBeNull();
    expect(el.shadowRoot?.querySelector('.rhs-hero__credits')?.textContent).toBe('Beeld: Rijksoverheid');

    (el as unknown as { height: string }).height = 'giant';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.rhs-hero--low')).not.toBeNull();
    expect(warnSpy).toHaveBeenCalled();
  });
});
