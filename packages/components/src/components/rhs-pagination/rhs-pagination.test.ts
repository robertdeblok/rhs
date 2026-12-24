import { describe, it, expect, vi, afterEach } from 'vitest';
import './rhs-pagination.js';
import type { RhsPagination } from './rhs-pagination.js';

describe('rhs-pagination', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('rendert paginanummers, huidige pagina, vorige/volgende en vuurt rhs-page-change', async () => {
    const el = document.createElement('rhs-pagination') as RhsPagination;
    el.current = 3;
    el.total = 10;
    el.hrefTemplate = '#pagina-{page}';
    document.body.appendChild(el);
    await el.updateComplete;

    const currentEl = el.shadowRoot?.querySelector('[aria-current="page"]');
    expect(currentEl?.textContent?.trim()).toBe('3');
    expect(el.shadowRoot?.querySelector('a[rel="prev"]')?.getAttribute('href')).toBe('#pagina-2');
    expect(el.shadowRoot?.querySelector('a[rel="next"]')?.getAttribute('href')).toBe('#pagina-4');
    expect(el.shadowRoot?.querySelector('.rhs-pagination__ellipsis')).not.toBeNull();

    const pageChange = vi.fn((e: Event) => e.preventDefault());
    el.addEventListener('rhs-page-change', pageChange);
    el.shadowRoot?.querySelector<HTMLAnchorElement>('a[rel="next"]')?.click();
    expect(pageChange).toHaveBeenCalledTimes(1);
    expect((pageChange.mock.calls[0]?.[0] as CustomEvent).detail).toEqual({ page: 4 });
  });

  it('waarschuwt bij ongeldige current of total en valt terug op 1', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = document.createElement('rhs-pagination') as RhsPagination;
    el.current = 99;
    el.total = 5;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('1');
    expect(warnSpy).toHaveBeenCalled();
  });

  it('negeert Ctrl- of Cmd-klik zodat openen in nieuw tabblad blijft werken', async () => {
    const el = document.createElement('rhs-pagination') as RhsPagination;
    el.current = 2;
    el.total = 5;
    document.body.appendChild(el);
    await el.updateComplete;

    const handler = vi.fn((e: Event) => e.preventDefault());
    el.addEventListener('rhs-page-change', handler);

    const nextLink = el.shadowRoot?.querySelector<HTMLAnchorElement>('a[rel="next"]');
    const ctrlEvent = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    nextLink?.dispatchEvent(ctrlEvent);

    expect(handler).not.toHaveBeenCalled();
    expect(ctrlEvent.defaultPrevented).toBe(false);
  });
});
