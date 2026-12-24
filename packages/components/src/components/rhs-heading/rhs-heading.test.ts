import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarningsForTests } from '../../utils/warn.js';
import './rhs-heading.js';
import type { RhsHeading } from './rhs-heading.js';

describe('rhs-heading', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
    vi.restoreAllMocks();
  });

  it('rendert standaard een native <h2> met class rhs-heading--2', async () => {
    const el = document.createElement('rhs-heading') as RhsHeading;
    el.textContent = 'Sectiekop';
    document.body.appendChild(el);
    await el.updateComplete;

    const h2 = el.shadowRoot?.querySelector('h2');
    expect(h2).not.toBeNull();
    expect(h2?.classList.contains('rhs-heading--2')).toBe(true);
  });

  it('koppelt level en appearance onafhankelijk', async () => {
    const el = document.createElement('rhs-heading') as RhsHeading;
    el.setAttribute('level', '3');
    el.setAttribute('appearance', '1');
    el.textContent = 'Grote subkop';
    document.body.appendChild(el);
    await el.updateComplete;

    const h3 = el.shadowRoot?.querySelector('h3');
    expect(h3).not.toBeNull();
    expect(h3?.classList.contains('rhs-heading--1')).toBe(true);
  });

  it('valt terug op level 2 en waarschuwt bij ongeldig level of appearance', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-heading') as RhsHeading;
    el.setAttribute('level', '9');
    el.setAttribute('appearance', '99');
    el.textContent = 'Ongeldige kop';
    document.body.appendChild(el);
    await el.updateComplete;

    const h2 = el.shadowRoot?.querySelector('h2');
    expect(h2).not.toBeNull();
    expect(h2?.classList.contains('rhs-heading--2')).toBe(true);
    expect(warnSpy).toHaveBeenCalledTimes(2);
  });
});
