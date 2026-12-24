import { describe, it, expect, afterEach } from 'vitest';
import './rhs-breadcrumbs.js';
import type { RhsBreadcrumbs } from './rhs-breadcrumbs.js';

describe('rhs-breadcrumbs', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('wikkelt directe links en huidige pagina in <nav> en <ol> met aria-current', async () => {
    const el = document.createElement('rhs-breadcrumbs') as RhsBreadcrumbs;
    el.label = 'Navigatiepad';
    el.innerHTML = '<a href="#home">Home</a><a href="#werk">Werk</a><span>Minimumloon</span>';
    document.body.appendChild(el);
    await el.updateComplete;

    const nav = el.querySelector('nav');
    const ol = el.querySelector('ol');
    const items = el.querySelectorAll('li');
    expect(nav?.getAttribute('aria-label')).toBe('Navigatiepad');
    expect(ol?.getAttribute('role')).toBe('list');
    expect(items.length).toBe(3);
    expect(items[2]?.getAttribute('aria-current')).toBe('page');
  });

  it('behoudt een aangeleverde <ol> en gebruikt standaardlabel Kruimelpad', async () => {
    const el = document.createElement('rhs-breadcrumbs') as RhsBreadcrumbs;
    el.innerHTML =
      '<ol><li><a href="#home">Home</a></li><li><span>Thema Werk</span></li></ol>';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.querySelector('nav')?.getAttribute('aria-label')).toBe('Kruimelpad');
    expect(el.querySelectorAll('ol').length).toBe(1);
    expect(el.querySelectorAll('li')[1]?.getAttribute('aria-current')).toBe('page');
  });
});
