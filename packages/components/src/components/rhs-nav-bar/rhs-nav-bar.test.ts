import { describe, it, expect, afterEach } from 'vitest';
import './rhs-nav-bar.js';
import type { RhsNavBar } from './rhs-nav-bar.js';

describe('rhs-nav-bar', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('toont titel, ondertitel en geslotte navigatie', async () => {
    const el = document.createElement('rhs-nav-bar') as RhsNavBar;
    el.pageTitle = 'Werk';
    el.subtitle = 'Alles over werk, loon en ontslag';
    el.innerHTML = '<a href="#actueel">Actueel</a><a href="#onderwerpen">Onderwerpen</a>';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.rhs-nav-bar__title')?.textContent).toBe('Werk');
    expect(el.shadowRoot?.querySelector('.rhs-nav-bar__subtitle')?.textContent).toBe(
      'Alles over werk, loon en ontslag'
    );
    expect(el.querySelectorAll('a').length).toBe(2);
  });

  it('laat het kopgedeelte weg als page-title en subtitle leeg zijn', async () => {
    const el = document.createElement('rhs-nav-bar') as RhsNavBar;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.rhs-nav-bar__heading')).toBeNull();
  });
});
