import { afterEach, describe, expect, it } from 'vitest';
import './rhs-meta-data.js';
import type { RhsMetaData } from './rhs-meta-data.js';

describe('rhs-meta-data', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('rendert alle ingevulde metadata-velden inclusief <time> voor datum', async () => {
    const el = document.createElement('rhs-meta-data') as RhsMetaData;
    el.setAttribute('type', 'Publicatie');
    el.setAttribute('date', '23 december 2026');
    el.setAttribute('format', 'PDF');
    el.setAttribute('size', '240 kB');
    document.body.appendChild(el);
    await el.updateComplete;

    const list = el.shadowRoot?.querySelector('ul');
    const items = el.shadowRoot?.querySelectorAll('li');
    const time = el.shadowRoot?.querySelector('time');
    expect(list?.getAttribute('role')).toBe('list');
    expect(items?.length).toBe(4);
    expect(time?.textContent).toBe('23 december 2026');
    expect(time?.getAttribute('datetime')).toBe('2026-12-23');
  });

  it('rendert niets als alle velden leeg zijn', async () => {
    const el = document.createElement('rhs-meta-data') as RhsMetaData;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('ul')).toBeNull();
  });

  it('laat lege optionele velden weg', async () => {
    const el = document.createElement('rhs-meta-data') as RhsMetaData;
    el.setAttribute('type', 'Nieuwsbericht');
    el.setAttribute('date', '14 december 2026');
    document.body.appendChild(el);
    await el.updateComplete;

    const items = el.shadowRoot?.querySelectorAll('li');
    expect(items?.length).toBe(2);
  });
});
