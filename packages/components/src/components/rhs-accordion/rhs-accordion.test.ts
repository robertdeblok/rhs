import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarningsForTests } from '../../utils/warn.js';
import './rhs-accordion.js';
import type { RhsAccordion, RhsAccordionItem } from './rhs-accordion.js';

describe('rhs-accordion & rhs-accordion-item', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
    vi.restoreAllMocks();
  });

  it('rendert native <details>/<summary> en vuurt rhs-toggle bij openen', async () => {
    const accordion = document.createElement('rhs-accordion') as RhsAccordion;
    accordion.setAttribute('heading', 'Veelgestelde vragen');
    accordion.innerHTML = `
      <rhs-accordion-item title="Vraag 1"><p>Antwoord 1</p></rhs-accordion-item>
      <rhs-accordion-item title="Vraag 2"><p>Antwoord 2</p></rhs-accordion-item>
    `;
    document.body.appendChild(accordion);
    await accordion.updateComplete;

    const item1 = accordion.querySelector('rhs-accordion-item') as RhsAccordionItem;
    await item1.updateComplete;

    const details = item1.shadowRoot?.querySelector('details');
    expect(details).not.toBeNull();
    expect(item1.shadowRoot?.querySelector('summary')?.textContent).toContain('Vraag 1');

    const toggleSpy = vi.fn();
    item1.addEventListener('rhs-toggle', toggleSpy);
    if (details) {
      details.open = true;
      details.dispatchEvent(new Event('toggle'));
    }
    await item1.updateComplete;

    expect(item1.open).toBe(true);
    expect(toggleSpy).toHaveBeenCalledTimes(1);
  });

  it('sluit andere items in single-modus wanneer een item opent', async () => {
    const accordion = document.createElement('rhs-accordion') as RhsAccordion;
    accordion.setAttribute('single', '');
    accordion.innerHTML = `
      <rhs-accordion-item title="Vraag 1" open><p>Antwoord 1</p></rhs-accordion-item>
      <rhs-accordion-item title="Vraag 2"><p>Antwoord 2</p></rhs-accordion-item>
    `;
    document.body.appendChild(accordion);
    await accordion.updateComplete;

    const [item1, item2] = Array.from(accordion.querySelectorAll('rhs-accordion-item')) as RhsAccordionItem[];
    await Promise.all([item1.updateComplete, item2.updateComplete]);
    expect(item1.open).toBe(true);

    const details2 = item2.shadowRoot?.querySelector('details');
    expect(details2).not.toBeNull();
    if (details2) {
      details2.open = true;
      details2.dispatchEvent(new Event('toggle'));
    }
    await Promise.all([item1.updateComplete, item2.updateComplete]);

    expect(item2.open).toBe(true);
    expect(item1.open).toBe(false);
  });
});
