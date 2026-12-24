import { describe, it, expect, afterEach } from 'vitest';
import './rhs-radio-group.js';
import type { RhsRadioGroup } from './rhs-radio-group.js';

describe('rhs-radio-group', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('synchroniseert name, value en vuurt rhs-change bij selectie', async () => {
    const el = document.createElement('rhs-radio-group') as RhsRadioGroup;
    el.legend = 'Hoe wilt u antwoord ontvangen?';
    el.name = 'kanaal';
    el.value = 'email';
    el.innerHTML = `
      <label><input type="radio" value="email"> E-mail</label>
      <label><input type="radio" value="telefoon"> Telefoon</label>
    `;
    document.body.appendChild(el);
    await el.updateComplete;

    const radios = el.querySelectorAll<HTMLInputElement>('input[type="radio"]');
    expect(radios[0]?.name).toBe('kanaal');
    expect(radios[0]?.checked).toBe(true);

    const received: string[] = [];
    el.addEventListener('rhs-change', (e) => {
      received.push((e as CustomEvent<{ value: string }>).detail.value);
    });
    if (radios[1]) {
      radios[1].checked = true;
      radios[1].dispatchEvent(new Event('change', { bubbles: true }));
    }
    expect(received).toEqual(['telefoon']);
  });
});
