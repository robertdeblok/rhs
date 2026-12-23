import { beforeEach, describe, expect, it, vi } from 'vitest';
import './rhs-button.js';
import type { RhsButton } from './rhs-button.js';
import { resetWarningsForTests } from '../../utils/warn.js';

async function mountButton(markup: string): Promise<RhsButton> {
  const container = document.createElement('div');
  container.innerHTML = markup;
  document.body.appendChild(container);
  const el = container.querySelector('rhs-button') as RhsButton;
  await el.updateComplete;
  return el;
}

describe('rhs-button', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
  });

  it('rendert een native <button> met standaardwaarden', async () => {
    const el = await mountButton('<rhs-button>Opslaan</rhs-button>');
    const inner = el.shadowRoot?.querySelector('button');
    expect(inner).not.toBeNull();
    expect(inner?.getAttribute('type')).toBe('button');
    expect(inner?.className).toContain('rhs-button--default');
    expect(inner?.className).toContain('rhs-button--medium');
    expect(inner?.disabled).toBe(false);
  });

  it('ondersteunt alle 6 varianten en 3 maten', async () => {
    for (const variant of ['default', 'cta', 'ghost', 'link', 'white', 'gray']) {
      const el = await mountButton(`<rhs-button variant="${variant}">Test</rhs-button>`);
      const inner = el.shadowRoot?.querySelector('button');
      expect(inner?.className).toContain(`rhs-button--${variant}`);
    }
    for (const size of ['small', 'medium', 'large']) {
      const el = await mountButton(`<rhs-button size="${size}">Test</rhs-button>`);
      const inner = el.shadowRoot?.querySelector('button');
      expect(inner?.className).toContain(`rhs-button--${size}`);
    }
  });

  it('rendert een native <a> wanneer href is ingesteld', async () => {
    const el = await mountButton('<rhs-button href="https://www.rijksoverheid.nl">Naar site</rhs-button>');
    const anchor = el.shadowRoot?.querySelector('a');
    expect(anchor).not.toBeNull();
    expect(anchor?.getAttribute('href')).toBe('https://www.rijksoverheid.nl');
    expect(el.shadowRoot?.querySelector('button')).toBeNull();
  });

  it('schakelt link uit met aria-disabled en tabindex=-1 wanneer disabled + href', async () => {
    const el = await mountButton('<rhs-button href="/test" disabled>Uitgeschakeld</rhs-button>');
    const anchor = el.shadowRoot?.querySelector('a');
    expect(anchor?.hasAttribute('href')).toBe(false);
    expect(anchor?.getAttribute('aria-disabled')).toBe('true');
    expect(anchor?.getAttribute('tabindex')).toBe('-1');
  });

  it('toont icoon op start of end en verbergt label visueel bij icon-only', async () => {
    const elStart = await mountButton('<rhs-button icon="download" icon-position="start">Download</rhs-button>');
    const btnStart = elStart.shadowRoot?.querySelector('button');
    expect(btnStart?.firstElementChild?.tagName.toLowerCase()).toBe('svg');

    const elEnd = await mountButton('<rhs-button icon="arrow-right" icon-position="end">Verder</rhs-button>');
    const btnEnd = elEnd.shadowRoot?.querySelector('button');
    expect(btnEnd?.lastElementChild?.tagName.toLowerCase()).toBe('svg');

    const elOnly = await mountButton('<rhs-button icon="search" icon-only>Zoeken</rhs-button>');
    const label = elOnly.shadowRoot?.querySelector('.rhs-button__label--sr-only');
    expect(label).not.toBeNull();

    // Zonder geldig icoon blijft het label zichtbaar bij icon-only
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const elNoIcon = await mountButton('<rhs-button icon-only>Zoeken</rhs-button>');
    expect(elNoIcon.shadowRoot?.querySelector('.rhs-button__label--sr-only')).toBeNull();
    expect(elNoIcon.shadowRoot?.querySelector('.rhs-button__label')).not.toBeNull();
    const elBadIcon = await mountButton('<rhs-button icon="onbekend" icon-only>Zoeken</rhs-button>');
    expect(elBadIcon.shadowRoot?.querySelector('.rhs-button__label--sr-only')).toBeNull();
    expect(elBadIcon.shadowRoot?.querySelector('.rhs-button__label')).not.toBeNull();
    warnSpy.mockRestore();
  });

  it('vuurt rhs-click af bij activeren en niet wanneer disabled', async () => {
    const el = await mountButton('<rhs-button variant="cta">Verzenden</rhs-button>');
    const onClick = vi.fn();
    el.addEventListener('rhs-click', onClick);
    el.shadowRoot?.querySelector('button')?.click();
    expect(onClick).toHaveBeenCalledTimes(1);

    el.disabled = true;
    await el.updateComplete;
    el.shadowRoot?.querySelector('button')?.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('ondersteunt type="submit" en type="reset" binnen een formulier', async () => {
    const form = document.createElement('form');
    form.innerHTML = '<rhs-button type="submit">Verstuur</rhs-button><rhs-button type="reset">Wis</rhs-button>';
    document.body.appendChild(form);
    const submitBtn = form.querySelector('rhs-button[type="submit"]') as RhsButton;
    const resetBtn = form.querySelector('rhs-button[type="reset"]') as RhsButton;
    await submitBtn.updateComplete;
    await resetBtn.updateComplete;

    const requestSubmitSpy = vi.spyOn(form, 'requestSubmit').mockImplementation(() => {});
    const resetSpy = vi.spyOn(form, 'reset').mockImplementation(() => {});

    submitBtn.shadowRoot?.querySelector('button')?.click();
    resetBtn.shadowRoot?.querySelector('button')?.click();

    expect(requestSubmitSpy).toHaveBeenCalledTimes(1);
    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  it('neemt disabled-status over van een bovenliggende <fieldset disabled>', async () => {
    const form = document.createElement('form');
    form.innerHTML = '<fieldset disabled><rhs-button type="submit">Verstuur</rhs-button></fieldset>';
    document.body.appendChild(form);
    const btn = form.querySelector('rhs-button') as RhsButton;
    await btn.updateComplete;

    const inner = btn.shadowRoot?.querySelector('button');
    expect(inner?.disabled).toBe(true);

    const requestSubmitSpy = vi.spyOn(form, 'requestSubmit').mockImplementation(() => {});
    inner?.click();
    expect(requestSubmitSpy).not.toHaveBeenCalled();

    // Ook via formDisabledCallback
    btn.formDisabledCallback(true);
    await btn.updateComplete;
    expect(btn.shadowRoot?.querySelector('button')?.disabled).toBe(true);

    // Native link (met href) blijft wel actief binnen <fieldset disabled>
    form.innerHTML = '<fieldset disabled><rhs-button href="/help">Help</rhs-button></fieldset>';
    const linkBtn = form.querySelector('rhs-button') as RhsButton;
    await linkBtn.updateComplete;
    const anchor = linkBtn.shadowRoot?.querySelector('a');
    expect(anchor?.getAttribute('href')).toBe('/help');
    expect(anchor?.hasAttribute('aria-disabled')).toBe(false);
  });

  it('valt terug op standaardwaarde en waarschuwt bij ongeldige attributen', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mountButton(
      '<rhs-button variant="paars" size="mega" icon="onbekend" icon-position="boven" type="fout">Test</rhs-button>'
    );
    const inner = el.shadowRoot?.querySelector('button');
    expect(inner?.className).toContain('rhs-button--default');
    expect(inner?.className).toContain('rhs-button--medium');
    expect(inner?.getAttribute('type')).toBe('button');
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });
});
