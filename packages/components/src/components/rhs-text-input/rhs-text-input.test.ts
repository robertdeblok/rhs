import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-text-input.js';
import type { RhsTextInput } from './rhs-text-input.js';

describe('rhs-text-input', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('koppelt label, hulptekst en foutmelding via aria-describedby en vuurt rhs-input', async () => {
    const el = document.createElement('rhs-text-input') as RhsTextInput;
    el.label = 'E-mailadres';
    el.name = 'email';
    el.type = 'email';
    el.helpText = 'We gebruiken uw e-mail alleen voor het antwoord.';
    el.error = 'Vul een geldig e-mailadres in.';
    el.required = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector<HTMLInputElement>('input');
    expect(input?.getAttribute('aria-invalid')).toBe('true');
    expect(input?.getAttribute('aria-describedby')).toContain('-help');
    expect(input?.getAttribute('aria-describedby')).toContain('-error');

    const received: string[] = [];
    el.addEventListener('rhs-input', (e) => {
      received.push((e as CustomEvent<{ value: string }>).detail.value);
    });
    if (input) {
      input.value = 'test@example.nl';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    expect(received).toEqual(['test@example.nl']);
  });

  it('waarschuwt bij ongeldig type en valt terug op text', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-text-input') as RhsTextInput;
    el.label = 'Naam';
    (el as unknown as { type: string }).type = 'color';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('input')?.getAttribute('type')).toBe('text');
    expect(warnSpy).toHaveBeenCalled();
  });
});
