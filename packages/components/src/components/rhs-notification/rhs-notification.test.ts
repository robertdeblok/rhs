import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetWarningsForTests } from '../../utils/warn.js';
import './rhs-notification.js';
import type { RhsNotification } from './rhs-notification.js';

describe('rhs-notification', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
    vi.restoreAllMocks();
  });

  it('zet role="status" voor information/confirmation en role="alert" voor warning/error', async () => {
    const el = document.createElement('rhs-notification') as RhsNotification;
    el.setAttribute('type', 'information');
    el.setAttribute('heading', 'Info');
    el.innerHTML = '<p>Bericht</p>';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('[part="container"]')?.getAttribute('role')).toBe('status');

    el.setAttribute('type', 'error');
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('[part="container"]')?.getAttribute('role')).toBe('alert');
  });

  it('waarschuwt bij ongeldig type en valt terug op information', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-notification') as RhsNotification;
    el.setAttribute('type', 'onbekend');
    document.body.appendChild(el);
    await el.updateComplete;

    expect(
      el.shadowRoot?.querySelector('[part="container"]')?.classList.contains('rhs-notification--information')
    ).toBe(true);
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('[rhs-notification]'));
  });
});
