import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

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

    return html`
      <ul part="list" class="rhs-meta-data">
        ${cleanType
          ? html`<li class="rhs-meta-data__item rhs-meta-data__type">${cleanType}</li>`
          : nothing}
        ${cleanDate
          ? html`<li class="rhs-meta-data__item"><time>${cleanDate}</time></li>`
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
