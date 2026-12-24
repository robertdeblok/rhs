import { describe, it, expect, afterEach } from 'vitest';
import './rhs-feedback.js';
import type { RhsFeedback } from './rhs-feedback.js';

describe('rhs-feedback', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('toont bevestiging na klikken op Ja en vuurt rhs-feedback', async () => {
    const el = document.createElement('rhs-feedback') as RhsFeedback;
    document.body.appendChild(el);
    await el.updateComplete;

    const answers: string[] = [];
    el.addEventListener('rhs-feedback', (e) => {
      answers.push((e as CustomEvent<{ answer: string }>).detail.answer);
    });

    const buttons = el.shadowRoot?.querySelectorAll<HTMLButtonElement>('button');
    buttons?.[0]?.click();
    await el.updateComplete;

    expect(answers).toEqual(['yes']);
    expect(el.shadowRoot?.querySelector('[role="status"]')?.textContent).toContain('Bedankt voor uw feedback');
  });
});
