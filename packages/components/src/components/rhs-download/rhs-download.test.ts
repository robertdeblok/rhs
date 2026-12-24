import { afterEach, describe, expect, it } from 'vitest';
import './rhs-download.js';
import type { RhsDownload } from './rhs-download.js';

describe('rhs-download', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('rendert een native <a download> met titel, ISO-datetime en metadata', async () => {
    const el = document.createElement('rhs-download') as RhsDownload;
    el.setAttribute('href', '/doc.pdf');
    el.setAttribute('title', 'Overzicht 2027');
    el.setAttribute('type', 'Publicatie');
    el.setAttribute('date', '23 december 2026');
    el.setAttribute('format', 'PDF');
    el.setAttribute('size', '240 kB');
    el.setAttribute('pages', "4 pagina's");
    document.body.appendChild(el);
    await el.updateComplete;

    const anchor = el.shadowRoot?.querySelector('a');
    expect(anchor?.getAttribute('href')).toBe('/doc.pdf');
    expect(anchor?.hasAttribute('download')).toBe(true);
    expect(el.shadowRoot?.querySelector('.rhs-download__title')?.textContent).toBe('Overzicht 2027');
    expect(el.shadowRoot?.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-23');
    expect(el.shadowRoot?.querySelectorAll('li').length).toBe(5);
  });
});
