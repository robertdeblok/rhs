import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-text-area.js';
import type { RhsTextArea } from './rhs-text-area.js';

describe('rhs-text-area', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert een tekstvak met tekenteller en foutstatus', async () => {
    const el = document.createElement('rhs-text-area') as RhsTextArea;
    el.label = 'Uw vraag';
    el.name = 'vraag';
    el.maxlength = 500;
    el.value = 'Hallo';
    el.error = 'Vul uw vraag in.';
    document.body.appendChild(el);
    await el.updateComplete;

    const area = el.shadowRoot?.querySelector('textarea');
    expect(area?.getAttribute('aria-invalid')).toBe('true');
    expect(el.shadowRoot?.querySelector('.rhs-field__counter')?.textContent).toContain('5 van 500');
  });

  it('waarschuwt bij ongeldig rows-aantal en valt terug op 4', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-text-area') as RhsTextArea;
    el.label = 'Bericht';
    el.rows = 0;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('textarea')?.getAttribute('rows')).toBe('4');
    expect(warnSpy).toHaveBeenCalled();
  });
});
