import { describe, it, expect, vi, afterEach } from 'vitest';
import '../rhs-links-list/rhs-links-list.js';
import './rhs-link-groups.js';
import type { RhsLinkGroups } from './rhs-link-groups.js';

describe('rhs-link-groups', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('stelt kolommen in en geeft heading-level door aan rhs-links-list kinderen', async () => {
    const groups = document.createElement('rhs-link-groups') as RhsLinkGroups;
    groups.columns = 3;
    groups.headingLevel = 3;
    groups.innerHTML = `
      <rhs-links-list heading="Loon"><ul><li><a href="#a">Minimumloon</a></li></ul></rhs-links-list>
      <rhs-links-list heading="Verlof"><ul><li><a href="#b">Vakantiedagen</a></li></ul></rhs-links-list>
    `;
    document.body.appendChild(groups);
    await groups.updateComplete;

    expect(groups.dataset.columns).toBe('3');
    const lists = groups.querySelectorAll('rhs-links-list');
    expect(lists[0]?.getAttribute('heading-level')).toBe('3');
    expect(lists[1]?.getAttribute('heading-level')).toBe('3');

    groups.headingLevel = 4;
    await groups.updateComplete;
    expect(lists[0]?.getAttribute('heading-level')).toBe('4');
    expect(lists[1]?.getAttribute('heading-level')).toBe('4');
  });

  it('waarschuwt bij ongeldig aantal kolommen en valt terug op 3', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const groups = document.createElement('rhs-link-groups') as RhsLinkGroups;
    groups.columns = 5;
    document.body.appendChild(groups);
    await groups.updateComplete;

    expect(groups.dataset.columns).toBe('3');
    expect(warnSpy).toHaveBeenCalled();
  });
});
