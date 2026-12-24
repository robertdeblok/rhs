import { describe, it, expect, afterEach } from 'vitest';
import './rhs-checkbox-group.js';
import type { RhsCheckboxGroup } from './rhs-checkbox-group.js';

describe('rhs-checkbox-group', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('vuurt rhs-change met alle aangevinkte waarden', async () => {
    const el = document.createElement('rhs-checkbox-group') as RhsCheckboxGroup;
    el.legend = 'Onderwerpen';
    el.name = 'onderwerpen';
    el.innerHTML = `
      <label><input type="checkbox" value="werk"> Werk</label>
      <label><input type="checkbox" value="wonen"> Wonen</label>
    `;
    document.body.appendChild(el);
    await el.updateComplete;

    const received: string[][] = [];
    el.addEventListener('rhs-change', (e) => {
      received.push((e as CustomEvent<{ values: string[] }>).detail.values);
    });
    const boxes = el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    if (boxes[0]) {
      boxes[0].checked = true;
      boxes[0].dispatchEvent(new Event('change', { bubbles: true }));
    }
    expect(received).toEqual([['werk']]);
  });
});
