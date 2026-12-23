import { LitElement, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

const STYLE_TAG_ID = 'rhs-table-styles';

/**
 * Tabel met Rijksoverheid.nl-vormgeving, gebaseerd op een echte native HTML `<table>`.
 * Ondersteunt twee gebruiksmodi:
 * 1. **Native tabel**: plaats een echte `<table>` binnen `<rhs-table>` (blijft leesbaar zonder JavaScript).
 * 2. **Prototype-generator**: geef `rows`, `columns` en `caption` op zonder binnenste `<table>`.
 *
 * @summary Toegankelijke Rijksoverheid.nl-tabel met horzontaal scrollen op smalle schermen en cijferkolommen.
 * @tag rhs-table
 * @slot - Optionele native HTML `<table>` met `<caption>`, `<thead>`, `<tbody>`, `<th>` en `<td>`.
 */
@customElement('rhs-table')
export class RhsTable extends LitElement {
  static override styles = css`
    rhs-table {
      display: block;
      width: 100%;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    rhs-table .rhs-table__scroll {
      width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border-radius: var(--rhs-radius-none);
    }

    rhs-table .rhs-table__scroll:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    rhs-table table {
      width: 100%;
      border-collapse: collapse;
      border-spacing: 0;
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-table);
      line-height: var(--rhs-font-line-height-table);
      color: var(--rhs-color-text);
      background-color: var(--rhs-color-surface);
    }

    rhs-table caption {
      caption-side: top;
      text-align: left;
      font-size: var(--rhs-font-size-caption);
      line-height: var(--rhs-font-line-height-caption);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text);
      padding-bottom: var(--rhs-space-sm);
    }

    rhs-table th,
    rhs-table td {
      padding: var(--rhs-space-md);
      text-align: left;
      vertical-align: top;
      border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border);
    }

    rhs-table thead th {
      background-color: var(--rhs-color-table-header);
      font-weight: var(--rhs-font-weight-semibold);
      border-bottom: var(--rhs-border-width-medium) solid var(--rhs-color-field-border);
    }

    rhs-table tbody tr:hover {
      background-color: var(--rhs-color-table-row-hover);
    }

    rhs-table[row-headers] tbody th,
    rhs-table[row-headers] tbody tr > :first-child {
      font-weight: var(--rhs-font-weight-semibold);
      background-color: var(--rhs-color-surface-subtle);
    }

    rhs-table[no-column-headers] thead {
      display: none;
    }

    rhs-table .rhs-table__cell--numeric {
      text-align: right;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    rhs-table .rhs-table__hint {
      display: none;
      margin: var(--rhs-space-xs) 0 0;
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    rhs-table .rhs-table__hint[data-overflow='true'] {
      display: block;
    }
  `;

  /**
   * Aantal rijen voor een gegenereerde voorbeeldtabel (wordt genegeerd als er een native `<table>` aanwezig is).
   */
  @property({ type: Number })
  rows = 2;

  /**
   * Aantal kolommen voor een gegenereerde voorbeeldtabel (wordt genegeerd als er een native `<table>` aanwezig is).
   */
  @property({ type: Number })
  columns = 2;

  /**
   * Bijschrift (`<caption>`) van de tabel. Verplicht bij een gegenereerde tabel zonder eigen `<caption>`.
   */
  @property({ type: String })
  caption = '';

  /**
   * Maakt de eerste kolom visueel en semantisch op als rijkoppen (`scope="row"`).
   */
  @property({ type: Boolean, attribute: 'row-headers', reflect: true })
  rowHeaders = false;

  /**
   * Verbergt de kolomkoppen (`<thead>`) wanneer een tabel geen kolomkoppen nodig heeft.
   */
  @property({ type: Boolean, attribute: 'no-column-headers', reflect: true })
  noColumnHeaders = false;

  /**
   * Komma-gescheiden lijst met 1-gebaseerde kolomnummers die rechts worden uitgelijnd (bijv. `"2,3"`).
   */
  @property({ type: String, attribute: 'numeric-columns' })
  numericColumns = '';

  private resizeObserver: ResizeObserver | null = null;
  private hasNativeTable = false;

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.ensureGlobalStyles();
    this.detectNativeTable();
    this.syncTableDom();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  protected override updated(): void {
    this.syncTableDom();
  }

  private ensureGlobalStyles(): void {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = RhsTable.styles.cssText;
    document.head.appendChild(styleEl);
  }

  private detectNativeTable(): void {
    const existingTable = this.querySelector('table');
    this.hasNativeTable = Boolean(existingTable && !existingTable.hasAttribute('data-rhs-generated'));
  }

  private parsePositiveInt(attr: string, value: number, fallback: number): number {
    if (Number.isInteger(value) && value >= 1) {
      return value;
    }
    warnDev(
      'rhs-table',
      `Ongeldige waarde "${value}" voor attribuut "${attr}". Gebruik een geheel getal >= 1. Valt terug op ${fallback}.`
    );
    return fallback;
  }

  private parseNumericColumns(): Set<number> {
    const result = new Set<number>();
    const raw = (this.numericColumns ?? '').trim();
    if (!raw) return result;

    for (const part of raw.split(',')) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const num = Number(trimmed);
      if (Number.isInteger(num) && num >= 1) {
        result.add(num);
      } else {
        warnDev(
          'rhs-table',
          `Ongeldig kolomnummer "${trimmed}" in attribuut "numeric-columns". Gebruik positieve gehele getallen, bijv. "2,3".`
        );
      }
    }
    return result;
  }

  private ensureScrollContainer(): HTMLDivElement {
    let container = Array.from(this.children).find(
      (el): el is HTMLDivElement => el.tagName === 'DIV' && el.classList.contains('rhs-table__scroll')
    );
    if (!container) {
      container = document.createElement('div');
      container.className = 'rhs-table__scroll';
      container.tabIndex = 0;
      container.setAttribute('role', 'region');
      this.appendChild(container);
    }
    return container;
  }

  private ensureScrollHint(): HTMLParagraphElement {
    let hint = Array.from(this.children).find(
      (el): el is HTMLParagraphElement => el.tagName === 'P' && el.classList.contains('rhs-table__hint')
    );
    if (!hint) {
      hint = document.createElement('p');
      hint.className = 'rhs-table__hint';
      hint.textContent = 'Veeg of scroll horizontaal om de hele tabel te bekijken.';
      this.appendChild(hint);
    }
    return hint;
  }

  private buildGeneratedTable(): HTMLTableElement {
    const rowCount = this.parsePositiveInt('rows', this.rows, 2);
    const colCount = this.parsePositiveInt('columns', this.columns, 2);

    const captionText = (this.caption ?? '').trim();
    if (!captionText) {
      warnDev(
        'rhs-table',
        'Attribuut "caption" is verplicht bij een gegenereerde tabel zonder eigen <caption>. Valt terug op "Tabel".'
      );
    }

    const table = document.createElement('table');
    table.setAttribute('data-rhs-generated', 'true');

    const captionEl = document.createElement('caption');
    captionEl.textContent = captionText || 'Tabel';
    table.appendChild(captionEl);

    if (!this.noColumnHeaders) {
      const thead = document.createElement('thead');
      const headRow = document.createElement('tr');
      for (let c = 1; c <= colCount; c += 1) {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = `Kolom ${c}`;
        headRow.appendChild(th);
      }
      thead.appendChild(headRow);
      table.appendChild(thead);
    }

    const tbody = document.createElement('tbody');
    for (let r = 1; r <= rowCount; r += 1) {
      const tr = document.createElement('tr');
      for (let c = 1; c <= colCount; c += 1) {
        if (this.rowHeaders && c === 1) {
          const th = document.createElement('th');
          th.scope = 'row';
          th.textContent = `Rij ${r}`;
          tr.appendChild(th);
        } else {
          const td = document.createElement('td');
          td.textContent = `Waarde ${r},${c}`;
          tr.appendChild(td);
        }
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);

    return table;
  }

  private applyTableEnhancements(table: HTMLTableElement, container: HTMLDivElement): void {
    // Caption aanvullen bij native tabel als die nog ontbreekt en caption-attribuut is gezet
    const captionText = (this.caption ?? '').trim();
    let captionEl = table.querySelector('caption');
    if (!captionEl && captionText) {
      captionEl = document.createElement('caption');
      captionEl.textContent = captionText;
      captionEl.setAttribute('data-rhs-caption', 'true');
      table.prepend(captionEl);
    } else if (captionEl?.hasAttribute('data-rhs-caption')) {
      captionEl.textContent = captionText;
    }

    const regionLabel = captionEl?.textContent?.trim() || captionText || 'Gegevenstabel';
    container.setAttribute('aria-label', regionLabel);

    // Numerieke kolommen (1-gebaseerd)
    const numericCols = this.parseNumericColumns();
    const rows = table.querySelectorAll('tr');
    rows.forEach((row) => {
      const cells = Array.from(row.children).filter(
        (el): el is HTMLTableCellElement => el.tagName === 'TH' || el.tagName === 'TD'
      );
      cells.forEach((cell, idx) => {
        const colIndex = idx + 1;
        cell.classList.toggle('rhs-table__cell--numeric', numericCols.has(colIndex));
      });
    });

    // Scope="row" op eerste th in tbody als row-headers actief is
    if (this.rowHeaders) {
      const bodyRows = table.querySelectorAll('tbody tr');
      bodyRows.forEach((row) => {
        const first = row.firstElementChild;
        if (first && first.tagName === 'TH' && !first.hasAttribute('scope')) {
          first.setAttribute('scope', 'row');
        }
      });
    }
  }

  private updateOverflowHint(container: HTMLDivElement, hint: HTMLParagraphElement): void {
    const hasOverflow = container.scrollWidth > container.clientWidth + 1;
    hint.dataset.overflow = hasOverflow ? 'true' : 'false';
  }

  private syncTableDom(): void {
    this.detectNativeTable();
    const container = this.ensureScrollContainer();
    const hint = this.ensureScrollHint();

    let table: HTMLTableElement | null = null;

    if (this.hasNativeTable) {
      table = this.querySelector<HTMLTableElement>('table:not([data-rhs-generated])');
      if (table && table.parentElement !== container) {
        container.appendChild(table);
      }
      // Verwijder eventueel eerder gegenereerde tabel
      container.querySelectorAll('table[data-rhs-generated]').forEach((el) => el.remove());
    } else {
      table = this.buildGeneratedTable();
      container.replaceChildren(table);
    }

    if (table) {
      this.applyTableEnhancements(table, container);
    }

    this.updateOverflowHint(container, hint);

    if (typeof ResizeObserver !== 'undefined' && !this.resizeObserver) {
      this.resizeObserver = new ResizeObserver(() => {
        this.updateOverflowHint(container, hint);
      });
      this.resizeObserver.observe(container);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-table': RhsTable;
  }
}
