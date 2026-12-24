import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-card.js';
import type { RhsCard } from './rhs-card.js';

describe('rhs-card', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een kaart met afbeelding, datum, kop en externe-linkmarkering', async () => {
    const el = document.createElement('rhs-card') as RhsCard;
    el.variant = 'solid';
    el.title = 'Minimumloon 2027';
    el.href = 'https://www.rijksoverheid.nl';
    el.date = '1 januari 2027';
    el.external = true;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('article')?.classList.contains('rhs-card--solid')).toBe(true);
    expect(el.shadowRoot?.querySelector('time')?.textContent).toBe('1 januari 2027');
    expect(el.shadowRoot?.querySelector('a')?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(el.shadowRoot?.querySelector('.sr-only')?.textContent).toContain('externe website');
  });

  it('waarschuwt bij ongeldige variant en valt terug op default', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-card') as RhsCard;
    (el as unknown as { variant: string }).variant = 'neon';
    el.title = 'Test';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('article')?.classList.contains('rhs-card--default')).toBe(true);
    expect(warnSpy).toHaveBeenCalled();
  });
});
