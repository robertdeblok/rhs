import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-breadcrumbs.js';
import type { RhsBreadcrumbs } from './rhs-breadcrumbs.js';

describe('rhs-breadcrumbs', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een <nav> in Shadow DOM zonder Light DOM-kinderen te verplaatsen', async () => {
    const el = document.createElement('rhs-breadcrumbs') as RhsBreadcrumbs;
    el.label = 'Navigatiepad';
    el.innerHTML =
      '<ol><li><a href="#home">Home</a></li><li><a href="#werk">Werk</a></li><li><span>Minimumloon</span></li></ol>';
    document.body.appendChild(el);
    await el.updateComplete;

    const nav = el.shadowRoot?.querySelector('nav');
    const ol = el.querySelector('ol');
    const items = el.querySelectorAll('li');
    expect(nav?.getAttribute('aria-label')).toBe('Navigatiepad');
    expect(ol?.parentElement).toBe(el);
    expect(ol?.getAttribute('role')).toBe('list');
    expect(items.length).toBe(3);
    expect(items[2]?.getAttribute('aria-current')).toBe('page');
  });

  it('waarschuwt wanneer kruimels zonder <ol> worden aangeleverd', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-breadcrumbs') as RhsBreadcrumbs;
    el.innerHTML = '<a href="#home">Home</a><span>Thema Werk</span>';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('nav')?.getAttribute('aria-label')).toBe('Kruimelpad');
    expect(warnSpy).toHaveBeenCalled();
  });
});
