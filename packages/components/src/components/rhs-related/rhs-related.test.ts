import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-related.js';
import type { RhsRelated } from './rhs-related.js';

describe('rhs-related', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een <aside> gekoppeld aan het gekozen kopniveau', async () => {
    const el = document.createElement('rhs-related') as RhsRelated;
    el.heading = 'Gerelateerd';
    el.headingLevel = 3;
    el.innerHTML = '<ul><li><a href="#a">Vakantiegeld</a></li></ul>';
    document.body.appendChild(el);
    await el.updateComplete;

    const aside = el.shadowRoot?.querySelector('aside');
    const heading = el.shadowRoot?.querySelector('h3');
    expect(aside).not.toBeNull();
    expect(heading?.textContent).toBe('Gerelateerd');
    expect(aside?.getAttribute('aria-labelledby')).toBe(heading?.id);
  });

  it('waarschuwt bij ongeldig kopniveau en valt terug op h2', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-related') as RhsRelated;
    el.headingLevel = 1;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('h2')).not.toBeNull();
    expect(warnSpy).toHaveBeenCalled();
  });
});
