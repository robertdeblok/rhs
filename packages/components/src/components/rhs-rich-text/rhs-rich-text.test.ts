import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarningsForTests } from '../../utils/warn.js';
import './rhs-rich-text.js';
import type { RhsRichText } from './rhs-rich-text.js';

describe('rhs-rich-text', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
    vi.restoreAllMocks();
  });

  it('behoudt native Light DOM-inhoud en zet standaard data-attributen', async () => {
    const el = document.createElement('rhs-rich-text') as RhsRichText;
    el.innerHTML = '<p>Alinea met <a href="/test">link</a>.</p>';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot).toBeNull();
    expect(el.querySelector('p')).not.toBeNull();
    expect(el.dataset.size).toBe('default');
    expect(el.dataset.variant).toBe('default');
  });

  it('past size en variant toe en waarschuwt bij ongeldige waarden', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-rich-text') as RhsRichText;
    el.setAttribute('size', 'large');
    el.setAttribute('variant', 'important');
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.dataset.size).toBe('large');
    expect(el.dataset.variant).toBe('important');
    expect(warnSpy).not.toHaveBeenCalled();

    el.setAttribute('size', 'giant');
    el.setAttribute('variant', 'flashy');
    await el.updateComplete;

    expect(el.dataset.size).toBe('default');
    expect(el.dataset.variant).toBe('default');
    expect(warnSpy).toHaveBeenCalledTimes(2);
  });
});
