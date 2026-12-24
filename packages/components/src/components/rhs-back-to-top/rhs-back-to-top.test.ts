import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-back-to-top.js';
import type { RhsBackToTop } from './rhs-back-to-top.js';

describe('rhs-back-to-top', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een native link met standaardlabel en target', async () => {
    const el = document.createElement('rhs-back-to-top') as RhsBackToTop;
    document.body.appendChild(el);
    await el.updateComplete;

    const link = el.shadowRoot?.querySelector<HTMLAnchorElement>('a');
    expect(link?.getAttribute('href')).toBe('#top');
    expect(link?.textContent?.trim()).toBe('Terug naar boven');
  });

  it('waarschuwt bij target zonder # en valt terug op #top', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-back-to-top') as RhsBackToTop;
    el.target = 'boven';
    el.label = 'Naar boven';
    document.body.appendChild(el);
    await el.updateComplete;

    const link = el.shadowRoot?.querySelector<HTMLAnchorElement>('a');
    expect(link?.getAttribute('href')).toBe('#top');
    expect(link?.textContent?.trim()).toBe('Naar boven');
    expect(warnSpy).toHaveBeenCalled();
  });

  it('onderschept geen Ctrl- of Cmd-klik zodat openen in nieuw tabblad blijft werken', async () => {
    const topEl = document.createElement('div');
    topEl.id = 'top';
    document.body.appendChild(topEl);

    const el = document.createElement('rhs-back-to-top') as RhsBackToTop;
    document.body.appendChild(el);
    await el.updateComplete;

    const link = el.shadowRoot?.querySelector<HTMLAnchorElement>('a');
    expect(link).not.toBeNull();
    const ctrlEvent = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    link?.dispatchEvent(ctrlEvent);
    expect(ctrlEvent.defaultPrevented).toBe(false);
  });
});
