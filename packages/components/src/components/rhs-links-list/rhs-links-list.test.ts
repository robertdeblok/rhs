import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarningsForTests } from '../../utils/warn.js';
import './rhs-links-list.js';
import type { RhsLinksList } from './rhs-links-list.js';

describe('rhs-links-list', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
    vi.restoreAllMocks();
  });

  it('behoudt native Light DOM lijst, zet role="list" en rendert optionele kop', async () => {
    const el = document.createElement('rhs-links-list') as RhsLinksList;
    el.setAttribute('heading', 'Zie ook');
    el.setAttribute('heading-level', '3');
    el.setAttribute('columns', '2');
    el.innerHTML = '<ul><li><a href="#a">Item A</a></li><li><a href="#b">Item B</a></li></ul>';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot).toBeNull();
    expect(el.querySelector('h3')?.textContent).toBe('Zie ook');
    expect(el.querySelector('ul')?.getAttribute('role')).toBe('list');
    expect(el.dataset.columns).toBe('2');
  });

  it('waarschuwt bij ongeldig columns of heading-level en valt terug op standaard', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-links-list') as RhsLinksList;
    el.setAttribute('heading', 'Kop');
    el.setAttribute('heading-level', '1');
    el.setAttribute('columns', '4');
    el.innerHTML = '<ul><li><a href="#a">Item A</a></li></ul>';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.querySelector('h2')).not.toBeNull();
    expect(el.dataset.columns).toBe('1');
    expect(warnSpy).toHaveBeenCalledTimes(2);
  });
});
