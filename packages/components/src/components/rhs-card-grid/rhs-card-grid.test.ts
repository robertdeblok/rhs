import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-card-grid.js';
import type { RhsCardGrid } from './rhs-card-grid.js';

describe('rhs-card-grid', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('past de juiste kolombreedteklasse toe en valt terug op medium bij ongeldige waarde', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-card-grid') as RhsCardGrid;
    el.columnWidth = 'large';
    document.body.appendChild(el);
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.rhs-card-grid--large')).not.toBeNull();

    (el as unknown as { columnWidth: string }).columnWidth = 'huge';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.rhs-card-grid--medium')).not.toBeNull();
    expect(warnSpy).toHaveBeenCalled();
  });
});
