import { beforeEach, describe, expect, it, vi } from 'vitest';
import './rhs-table.js';
import type { RhsTable } from './rhs-table.js';
import { resetWarningsForTests } from '../../utils/warn.js';

async function mountTable(markup: string): Promise<RhsTable> {
  const container = document.createElement('div');
  container.innerHTML = markup;
  document.body.appendChild(container);
  const el = container.querySelector('rhs-table') as RhsTable;
  await el.updateComplete;
  return el;
}

describe('rhs-table', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    resetWarningsForTests();
  });

  it('genereert een native <table> met caption, kolommen en rijen zonder binnenste tabel', async () => {
    const el = await mountTable('<rhs-table rows="3" columns="4" caption="Voorbeeldtabel"></rhs-table>');
    const table = el.querySelector('table');
    expect(table).not.toBeNull();
    expect(table?.querySelector('caption')?.textContent).toBe('Voorbeeldtabel');
    expect(table?.querySelectorAll('thead th')).toHaveLength(4);
    expect(table?.querySelectorAll('tbody tr')).toHaveLength(3);
    expect(table?.querySelectorAll('tbody tr:first-child td')).toHaveLength(4);
  });

  it('behoudt native <table> en negeert rows en columns wanneer een tabel aanwezig is', async () => {
    const el = await mountTable(`
      <rhs-table rows="10" columns="10" row-headers numeric-columns="2">
        <table>
          <caption>Minimumloon per uur naar leeftijd</caption>
          <thead>
            <tr><th scope="col">Leeftijd</th><th scope="col">Per uur</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">21 jaar en ouder</th><td>€ 15,29</td></tr>
            <tr><th scope="row">20 jaar</th><td>€ 13,38</td></tr>
          </tbody>
        </table>
      </rhs-table>
    `);

    const table = el.querySelector('table');
    expect(table?.hasAttribute('data-rhs-generated')).toBe(false);
    expect(table?.querySelectorAll('tbody tr')).toHaveLength(2);
    expect(table?.querySelectorAll('thead th')).toHaveLength(2);
    expect(table?.querySelector('caption')?.textContent).toBe('Minimumloon per uur naar leeftijd');

    // Kolom 2 is numeriek uitgelijnd
    const headCol2 = table?.querySelectorAll('thead th')[1];
    const bodyCol2 = table?.querySelectorAll('tbody tr:first-child > *')[1];
    expect(headCol2?.classList.contains('rhs-table__cell--numeric')).toBe(true);
    expect(bodyCol2?.classList.contains('rhs-table__cell--numeric')).toBe(true);
  });

  it('ondersteunt row-headers en no-column-headers in gegenereerde tabel', async () => {
    const el = await mountTable(
      '<rhs-table rows="2" columns="3" caption="Zonder kop" row-headers no-column-headers numeric-columns="2,3"></rhs-table>'
    );
    expect(el.querySelector('thead')).toBeNull();
    const firstRowTh = el.querySelector('tbody tr:first-child th[scope="row"]');
    expect(firstRowTh?.textContent).toBe('Rij 1');
    const numericCells = el.querySelectorAll('tbody td.rhs-table__cell--numeric');
    expect(numericCells).toHaveLength(4);
  });

  it('stelt toetsenbord-toegankelijke scrollregio in zonder native tabel te verplaatsen', async () => {
    const el = await mountTable(
      '<rhs-table><table><caption>Tarieven 2027</caption><tbody><tr><td>A</td></tr></tbody></table></rhs-table>'
    );
    const table = el.querySelector('table');
    expect(table?.parentElement).toBe(el);
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('tabindex')).toBe('0');
    expect(el.getAttribute('aria-label')).toBe('Tarieven 2027');
    // Simuleer React unmount van de child-tabel zonder fout
    expect(() => el.removeChild(table!)).not.toThrow();
  });

  it('waarschuwt in ontwikkeling bij ontbrekende caption of ongeldige getallen', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mountTable('<rhs-table rows="0" columns="-2" numeric-columns="2,abc"></rhs-table>');
    expect(el.querySelector('caption')?.textContent).toBe('Tabel');
    expect(el.querySelectorAll('tbody tr')).toHaveLength(2);
    expect(el.querySelectorAll('thead th')).toHaveLength(2);
    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it('werkt zonder fouten bij verwijderen van numeric-columns en caption attributen', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const el = await mountTable(
      '<rhs-table rows="2" columns="2" caption="Oude titel" numeric-columns="2"></rhs-table>'
    );
    expect(el.querySelectorAll('.rhs-table__cell--numeric').length).toBeGreaterThan(0);

    el.removeAttribute('numeric-columns');
    el.removeAttribute('caption');
    await el.updateComplete;

    expect(el.querySelectorAll('.rhs-table__cell--numeric')).toHaveLength(0);
    expect(el.querySelector('caption')?.textContent).toBe('Tabel');
    warnSpy.mockRestore();
  });
});
