import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';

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
 * Downloadblok voor documenten met native `<a download>`, downloadicoon en documentmetadata.
 *
 * @summary Documentdownload met titel en metadata (type, datum, formaat, grootte en aantal pagina's).
 * @tag rhs-download
 * @csspart link - Het onderliggende native `<a>`-element.
 */
@customElement('rhs-download')
export class RhsDownload extends LitElement {
  static override styles = css`
    :host {
      display: block;
      max-width: var(--rhs-size-content-narrow);
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-download {
      display: flex;
      align-items: flex-start;
      gap: var(--rhs-space-md);
      padding: var(--rhs-space-md);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border);
      background-color: var(--rhs-color-surface);
      text-decoration: none;
      color: var(--rhs-color-text);
      font-family: var(--rhs-font-family-sans);
      transition: background-color var(--rhs-motion-duration-fast) var(--rhs-motion-easing),
        border-color var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    .rhs-download:hover {
      background-color: var(--rhs-color-surface-subtle);
      border-color: var(--rhs-color-action);
    }

    .rhs-download:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-download__icon {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      color: var(--rhs-color-action);
      flex-shrink: 0;
      margin-top: var(--rhs-space-2xs);
    }

    .rhs-download__body {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
    }

    .rhs-download__title {
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-action);
      text-decoration: underline;
    }

    .rhs-download:hover .rhs-download__title {
      color: var(--rhs-color-brand);
    }

    .rhs-download__meta {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rhs-space-sm);
      list-style: none;
      margin: 0;
      padding: 0;
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    .rhs-download__meta-item {
      display: inline-flex;
      align-items: center;
    }

    .rhs-download__meta-item + .rhs-download__meta-item::before {
      content: '|';
      margin-right: var(--rhs-space-sm);
      color: var(--rhs-color-field-border);
    }
  `;

  /**
   * URL van het te downloaden bestand.
   */
  @property({ type: String })
  href = '';

  /**
   * Zichtbare titel van het document.
   */
  @property({ type: String })
  override title = '';

  /**
   * Documenttype (bijv. `Publicatie`, `Brochure`, `Formulier`).
   */
  @property({ type: String })
  type = '';

  /**
   * Publicatiedatum (bijv. `23 december 2026`).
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

  /**
   * Optioneel aantal pagina's (bijv. `12 pagina's`).
   */
  @property({ type: String })
  pages = '';

  override render() {
    const cleanHref = (this.href ?? '').trim();
    const cleanTitle = (this.title ?? '').trim() || 'Document downloaden';
    const cleanType = (this.type ?? '').trim();
    const cleanDate = (this.date ?? '').trim();
    const cleanFormat = (this.format ?? '').trim();
    const cleanSize = (this.size ?? '').trim();
    const cleanPages = (this.pages ?? '').trim();
    const isoDate = cleanDate ? toIsoDate(cleanDate) : null;
    const hasMeta = Boolean(cleanType || cleanDate || cleanFormat || cleanSize || cleanPages);

    return html`
      <a part="link" class="rhs-download" href=${cleanHref || nothing} download>
        ${renderIconSvg('download', 'rhs-download__icon')}
        <span class="rhs-download__body">
          <span class="rhs-download__title">${cleanTitle}</span>
          ${hasMeta
            ? html`
                <ul role="list" class="rhs-download__meta">
                  ${cleanType ? html`<li class="rhs-download__meta-item">${cleanType}</li>` : nothing}
                  ${cleanDate
                    ? html`<li class="rhs-download__meta-item">
                        ${isoDate ? html`<time datetime=${isoDate}>${cleanDate}</time>` : cleanDate}
                      </li>`
                    : nothing}
                  ${cleanFormat ? html`<li class="rhs-download__meta-item">${cleanFormat}</li>` : nothing}
                  ${cleanSize ? html`<li class="rhs-download__meta-item">${cleanSize}</li>` : nothing}
                  ${cleanPages ? html`<li class="rhs-download__meta-item">${cleanPages}</li>` : nothing}
                </ul>
              `
            : nothing}
        </span>
      </a>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-download': RhsDownload;
  }
}
