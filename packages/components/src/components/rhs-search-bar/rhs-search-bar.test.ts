import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-search-bar.js';
import type { RhsSearchBar } from './rhs-search-bar.js';

describe('rhs-search-bar', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('vuurt rhs-search bij indienen en rhs-clear bij wissen', async () => {
    const el = document.createElement('rhs-search-bar') as RhsSearchBar;
    el.label = 'Zoek op Rijksoverheid';
    el.value = 'minimumloon';
    el.clearable = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const searchHandler = vi.fn();
    const clearHandler = vi.fn();
    el.addEventListener('rhs-search', searchHandler);
    el.addEventListener('rhs-clear', clearHandler);

    const form = el.shadowRoot?.querySelector('form');
    form?.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(searchHandler).toHaveBeenCalledTimes(1);
    expect((searchHandler.mock.calls[0]?.[0] as CustomEvent).detail).toEqual({
      value: 'minimumloon',
    });

    const clearBtn = el.shadowRoot?.querySelector<HTMLButtonElement>('.rhs-search-bar__clear');
    expect(clearBtn).not.toBeNull();
    clearBtn?.click();
    await el.updateComplete;

    expect(el.value).toBe('');
    expect(clearHandler).toHaveBeenCalledTimes(1);
    expect(el.shadowRoot?.querySelector('.rhs-search-bar__clear')).toBeNull();
  });

  it('waarschuwt bij een ongeldige maxlength', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-search-bar') as RhsSearchBar;
    el.maxlength = -5;
    document.body.appendChild(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input');
    expect(input?.hasAttribute('maxlength')).toBe(false);
    expect(warnSpy).toHaveBeenCalled();
  });

  it('blijft heel wanneer het value-attribuut wordt verwijderd bij clearable', async () => {
    const el = document.createElement('rhs-search-bar') as RhsSearchBar;
    el.setAttribute('value', 'minimumloon');
    el.setAttribute('clearable', '');
    document.body.appendChild(el);
    await el.updateComplete;

    el.removeAttribute('value');
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('input')?.value).toBe('');
    expect(el.shadowRoot?.querySelector('.rhs-search-bar__clear')).toBeNull();
  });
});
