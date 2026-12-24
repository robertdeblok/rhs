import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarningsForTests } from '../../utils/warn.js';
import './rhs-link.js';
import type { RhsLink } from './rhs-link.js';

describe('rhs-link', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
    vi.restoreAllMocks();
  });

  it('rendert een native <a> met href', async () => {
    const el = document.createElement('rhs-link') as RhsLink;
    el.setAttribute('href', '/onderwerpen/minimumloon');
    el.textContent = 'Minimumloon';
    document.body.appendChild(el);
    await el.updateComplete;

    const anchor = el.shadowRoot?.querySelector('a');
    expect(anchor).not.toBeNull();
    expect(anchor?.getAttribute('href')).toBe('/onderwerpen/minimumloon');
    expect(anchor?.getAttribute('rel')).toBeNull();
    expect(el.shadowRoot?.querySelector('svg')).toBeNull();
  });

  it('voegt extern icoon, rel="noopener noreferrer" en (externe website) toe bij external', async () => {
    const el = document.createElement('rhs-link') as RhsLink;
    el.setAttribute('href', 'https://wetten.overheid.nl');
    el.setAttribute('external', '');
    el.textContent = 'Wettenbank';
    document.body.appendChild(el);
    await el.updateComplete;

    const anchor = el.shadowRoot?.querySelector('a');
    expect(anchor?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(el.shadowRoot?.querySelector('svg')).not.toBeNull();
    expect(el.shadowRoot?.querySelector('.rhs-link__sr-only')?.textContent).toContain(
      '(externe website)'
    );
  });

  it('ondersteunt een eigen icoon en waarschuwt bij ongeldig icoon', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-link') as RhsLink;
    el.setAttribute('href', '/brochure.pdf');
    el.setAttribute('icon', 'download');
    el.textContent = 'Brochure';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('svg')).not.toBeNull();
    expect(warnSpy).not.toHaveBeenCalled();

    el.setAttribute('icon', 'ongeldig');
    await el.updateComplete;
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('[rhs-link]'));
  });
});
