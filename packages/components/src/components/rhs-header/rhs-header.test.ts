import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-header.js';
import type { RhsHeader } from './rhs-header.js';

describe('rhs-header', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een <header>, skiplink en logo-afbeelding met aanpasbare organisatie', async () => {
    const el = document.createElement('rhs-header') as RhsHeader;
    el.organisation = 'Rijksoverheid';
    el.subOrganisation = 'Ministerie van Sociale Zaken en Werkgelegenheid';
    el.homeHref = '/home';
    el.skipTarget = '#inhoud';
    document.body.appendChild(el);
    await el.updateComplete;

    const header = el.shadowRoot?.querySelector('header');
    const skip = el.shadowRoot?.querySelector<HTMLAnchorElement>('.rhs-header__skip');
    const brand = el.shadowRoot?.querySelector<HTMLAnchorElement>('.rhs-header__brand');
    const mark = el.shadowRoot?.querySelector<HTMLImageElement>('img.rhs-header__mark');
    expect(header).not.toBeNull();
    expect(skip?.getAttribute('href')).toBe('#inhoud');
    expect(brand?.getAttribute('href')).toBe('/home');
    expect(mark?.getAttribute('src')).toMatch(/^data:image\/png;base64,/);
    expect(el.shadowRoot?.textContent).toContain('Rijksoverheid');
    expect(el.shadowRoot?.textContent).toContain('Ministerie van Sociale Zaken en Werkgelegenheid');
  });

  it('waarschuwt bij een ongeldige skip-target zonder # en valt terug op #main-content', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-header') as RhsHeader;
    el.skipTarget = 'inhoud';
    document.body.appendChild(el);
    await el.updateComplete;

    const skip = el.shadowRoot?.querySelector<HTMLAnchorElement>('.rhs-header__skip');
    expect(skip?.getAttribute('href')).toBe('#main-content');
    expect(warnSpy).toHaveBeenCalled();
  });
});
