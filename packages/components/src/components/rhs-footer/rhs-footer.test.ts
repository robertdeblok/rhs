import { describe, it, expect, afterEach } from 'vitest';
import './rhs-footer.js';
import type { RhsFooter } from './rhs-footer.js';

describe('rhs-footer', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('rendert een native <footer> met payoff en linkkolommen', async () => {
    const el = document.createElement('rhs-footer') as RhsFooter;
    el.payoff = 'De Rijksoverheid. Voor Nederland';
    el.innerHTML =
      '<section><h2>Service</h2><ul><li><a href="#contact">Contact</a></li></ul></section>';
    document.body.appendChild(el);
    await el.updateComplete;

    const footer = el.shadowRoot?.querySelector('footer');
    expect(footer).not.toBeNull();
    expect(el.shadowRoot?.querySelector('.rhs-footer__payoff')?.textContent).toBe(
      'De Rijksoverheid. Voor Nederland'
    );
    expect(el.querySelector('a')?.textContent).toBe('Contact');
  });
});
