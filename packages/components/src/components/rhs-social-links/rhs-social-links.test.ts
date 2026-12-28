import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-social-links.js';
import type { RhsSocialLinks, RhsSocialLink } from './rhs-social-links.js';

describe('rhs-social-links', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert sociale-mediakanalen met externe markering en waarschuwt bij ongeldig netwerk', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-social-links') as RhsSocialLinks;
    el.heading = 'Volg Rijksoverheid';
    el.innerHTML = `
      <rhs-social-link network="linkedin" href="https://linkedin.com"></rhs-social-link>
      <rhs-social-link network="onbekend" href="https://example.nl"></rhs-social-link>
    `;
    document.body.appendChild(el);
    await el.updateComplete;

    const links = el.querySelectorAll<RhsSocialLink>('rhs-social-link');
    await links[0]?.updateComplete;
    await links[1]?.updateComplete;

    expect(el.shadowRoot?.querySelector('h2')?.textContent).toBe('Volg Rijksoverheid');
    expect(links[0]?.getAttribute('role')).toBe('listitem');
    expect(links[0]?.shadowRoot?.querySelector('.sr-only')?.textContent).toContain('externe website');
    expect(warnSpy).toHaveBeenCalled();
  });
});
