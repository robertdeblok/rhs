import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const DUTCH_MONTHS: Record<string, string> = {
  januari: '01',
  februari: '02',
  maart: '03',
  april: '04',
  mei: '05',
  juni: '06',
  juli: '07',
  augustus: '08',
  september: '09',
  oktober: '10',
  november: '11',
  december: '12',
};

function toIsoDate(value: string): string | null {
  if (/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/.test(value)) {
    return value;
  }
  const dutchMatch = value.toLowerCase().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/);
  if (dutchMatch) {
    const [, day, monthName, year] = dutchMatch;
    const month = Object.prototype.hasOwnProperty.call(DUTCH_MONTHS, monthName)
      ? DUTCH_MONTHS[monthName]
      : undefined;
    if (month) {
      return `${year}-${month}-${day.padStart(2, '0')}`;
    }
  }
  return null;
}

/**
 * Metadata-regel voor nieuwsberichten, publicaties en documenten (type, datum, bestandsformaat en grootte).
 *
 * @summary Compacte metadataregel voor type, publicatiedatum, formaat en bestandsgrootte.
 * @tag rhs-meta-data
 * @csspart list - De onderliggende `<ul>`-lijst met metadata-items.
 */
@customElement('rhs-meta-data')
export class RhsMetaData extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-meta-data {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--rhs-space-sm);
      list-style: none;
      margin: 0;
      padding: 0;
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    .rhs-meta-data__item {
      display: inline-flex;
      align-items: center;
    }

    .rhs-meta-data__item + .rhs-meta-data__item::before {
      content: '|';
      margin-right: var(--rhs-space-sm);
      color: var(--rhs-color-field-border);
    }

    .rhs-meta-data__type {
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text);
    }
  `;

  /**
   * Type bericht of document (bijv. `Nieuwsbericht`, `Publicatie`, `Formulier`).
   */
  @property({ type: String })
  type = '';

  /**
   * Publicatie- of wijzigingsdatum (bijv. `23 december 2026`).
   */
  @property({ type: String })
  date = '';

  /**
   * Bestandsformaat (bijv. `PDF`, `ODT`).
   */
  @property({ type: String })
  format = '';

  /**
   * Bestandsgrootte (bijv. `240 kB`).
   */
  @property({ type: String })
  size = '';

  override render() {
    const cleanType = (this.type ?? '').trim();
    const cleanDate = (this.date ?? '').trim();
    const cleanFormat = (this.format ?? '').trim();
    const cleanSize = (this.size ?? '').trim();

    if (!cleanType && !cleanDate && !cleanFormat && !cleanSize) {
      return nothing;
    }

    const isoDate = cleanDate ? toIsoDate(cleanDate) : null;

    return html`
      <ul part="list" role="list" class="rhs-meta-data">
        ${cleanType
          ? html`<li class="rhs-meta-data__item rhs-meta-data__type">${cleanType}</li>`
          : nothing}
        ${cleanDate
          ? html`<li class="rhs-meta-data__item">
              ${isoDate ? html`<time datetime=${isoDate}>${cleanDate}</time>` : cleanDate}
            </li>`
          : nothing}
        ${cleanFormat
          ? html`<li class="rhs-meta-data__item">${cleanFormat}</li>`
          : nothing}
        ${cleanSize
          ? html`<li class="rhs-meta-data__item">${cleanSize}</li>`
          : nothing}
      </ul>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-meta-data': RhsMetaData;
  }
}
