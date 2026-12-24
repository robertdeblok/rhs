import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-menu.js';
import type { RhsMenu, RhsMenuItem } from './rhs-menu.js';

describe('rhs-menu & rhs-menu-item', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een <nav> met menu-items, current-status en prominent attribuut', async () => {
    const menu = document.createElement('rhs-menu') as RhsMenu;
    menu.prominent = true;
    menu.label = 'Themamenu Werk';
    menu.innerHTML = `
      <rhs-menu-item href="#minimumloon" title="Minimumloon" description="Bedragen en regels" icon="arrow-right" current></rhs-menu-item>
      <rhs-menu-item href="#ontslag" title="Ontslag" icon="chevron-right"></rhs-menu-item>
    `;
    document.body.appendChild(menu);
    await menu.updateComplete;

    const first = menu.querySelector('rhs-menu-item') as RhsMenuItem;
    await first.updateComplete;

    expect(menu.shadowRoot?.querySelector('nav')?.getAttribute('aria-label')).toBe('Themamenu Werk');
    expect(first.hasAttribute('data-prominent')).toBe(true);
    expect(first.getAttribute('role')).toBe('listitem');
    expect(first.shadowRoot?.querySelector('a')?.getAttribute('aria-current')).toBe('page');
    expect(first.shadowRoot?.querySelector('svg')).not.toBeNull();
  });

  it('waarschuwt bij een onbekend icoon op rhs-menu-item', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const item = document.createElement('rhs-menu-item') as RhsMenuItem;
    item.title = 'Test';
    item.icon = 'bestaat-niet';
    document.body.appendChild(item);
    await item.updateComplete;

    expect(item.shadowRoot?.querySelector('svg')).toBeNull();
    expect(warnSpy).toHaveBeenCalled();
  });
});
