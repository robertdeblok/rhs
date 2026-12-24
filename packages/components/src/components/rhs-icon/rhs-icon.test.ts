import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarningsForTests } from '../../utils/warn.js';
import './rhs-icon.js';
import type { RhsIcon } from './rhs-icon.js';

describe('rhs-icon', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
    vi.restoreAllMocks();
  });

  it('rendert een decoratief SVG-icoon zonder label (aria-hidden="true")', async () => {
    const el = document.createElement('rhs-icon') as RhsIcon;
    el.setAttribute('name', 'download');
    document.body.appendChild(el);
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('part')).toBe('icon');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.getAttribute('role')).toBeNull();
  });

  it('rendert role="img" en aria-label wanneer label is gezet', async () => {
    const el = document.createElement('rhs-icon') as RhsIcon;
    el.setAttribute('name', 'warning');
    el.setAttribute('label', 'Waarschuwing');
    document.body.appendChild(el);
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('role')).toBe('img');
    expect(svg?.getAttribute('aria-label')).toBe('Waarschuwing');
    expect(svg?.getAttribute('aria-hidden')).toBeNull();
  });

  it('waarschuwt bij een onbekende icoonnaam (inclusief Object.prototype-sleutels) en rendert geen SVG', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-icon') as RhsIcon;
    el.setAttribute('name', 'constructor');
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('svg')).toBeNull();
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('[rhs-icon]'));
  });
});
