import { afterEach, describe, expect, it } from 'vitest';
import './rhs-image.js';
import type { RhsImage } from './rhs-image.js';

describe('rhs-image', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('rendert native <figure>, <img>, <figcaption> en vergroot-dialog bij enlargeable', async () => {
    const el = document.createElement('rhs-image') as RhsImage;
    el.setAttribute('src', 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>');
    el.setAttribute('alt', 'Voorbeeld');
    el.setAttribute('caption', 'Onderschrift');
    el.setAttribute('credits', 'Ministerie');
    el.setAttribute('enlargeable', '');
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('figure')).not.toBeNull();
    expect(el.shadowRoot?.querySelector('img')?.getAttribute('alt')).toBe('Voorbeeld');
    expect(el.shadowRoot?.querySelector('figcaption')?.textContent).toContain('Onderschrift');
    expect(el.shadowRoot?.querySelector('figcaption')?.textContent).toContain('Beeld: Ministerie');
    expect(el.shadowRoot?.querySelector('dialog')).not.toBeNull();
    expect(el.shadowRoot?.querySelector('button.rhs-image__enlarge')).not.toBeNull();
  });

  it('rendert niets als src leeg is', async () => {
    const el = document.createElement('rhs-image') as RhsImage;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('figure')).toBeNull();
  });
});
