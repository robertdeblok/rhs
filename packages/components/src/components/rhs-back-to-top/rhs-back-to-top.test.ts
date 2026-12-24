import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-back-to-top.js';
import type { RhsBackToTop } from './rhs-back-to-top.js';

describe('rhs-back-to-top', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een native link met standaardlabel en target', async () => {
    const el = document.createElement('rhs-back-to-top') as RhsBackToTop;
    document.body.appendChild(el);
    await el.updateComplete;

    const link = el.shadowRoot?.querySelector<HTMLAnchorElement>('a');
    expect(link?.getAttribute('href')).toBe('#top');
    expect(link?.textContent?.trim()).toBe('Terug naar boven');
  });

  it('waarschuwt bij target zonder # en normaliseert deze', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-back-to-top') as RhsBackToTop;
    el.target = 'boven';
    el.label = 'Naar boven';
    document.body.appendChild(el);
    await el.updateComplete;

    const link = el.shadowRoot?.querySelector<HTMLAnchorElement>('a');
    expect(link?.getAttribute('href')).toBe('#boven');
    expect(link?.textContent?.trim()).toBe('Naar boven');
    expect(warnSpy).toHaveBeenCalled();
  });
});
