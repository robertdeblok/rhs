import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

export const RHS_HEADING_LEVELS = [1, 2, 3, 4, 5, 6] as const;
export type RhsHeadingLevel = (typeof RHS_HEADING_LEVELS)[number];

export const RHS_HEADING_APPEARANCES = ['1', '2', '3', '4', '5', '6'] as const;
export type RhsHeadingAppearance = (typeof RHS_HEADING_APPEARANCES)[number] | '';

/**
 * Koptekst met instelbaar semantisch kopniveau (`h1` t/m `h6`) en onafhankelijke visuele opmaak (`appearance`).
 *
 * @summary Semantische kop (`h1`–`h6`) met Rijksoverheid.nl typografietokens.
 * @tag rhs-heading
 * @slot - Tekst van de kop.
 * @csspart heading - Het onderliggende native `<h1>` t/m `<h6>`-element.
 */
@customElement('rhs-heading')
export class RhsHeading extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-heading {
      margin: 0 0 var(--rhs-space-md) 0;
      font-family: var(--rhs-font-family-sans);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }

    .rhs-heading--1 {
      font-size: var(--rhs-font-size-page-title);
      line-height: var(--rhs-font-line-height-page-title);
      margin-bottom: var(--rhs-space-lg);
    }

    .rhs-heading--2 {
      font-size: var(--rhs-font-size-h2);
      line-height: var(--rhs-font-line-height-h2);
      margin-bottom: var(--rhs-space-md);
    }

    .rhs-heading--3 {
      font-size: var(--rhs-font-size-h3);
      line-height: var(--rhs-font-line-height-h3);
      margin-bottom: var(--rhs-space-sm);
    }

    .rhs-heading--4 {
      font-size: var(--rhs-font-size-h4);
      line-height: var(--rhs-font-line-height-h4);
      margin-bottom: var(--rhs-space-sm);
    }

    .rhs-heading--5 {
      font-size: var(--rhs-font-size-h5);
      line-height: var(--rhs-font-line-height-h5);
      margin-bottom: var(--rhs-space-xs);
    }

    .rhs-heading--6 {
      font-size: var(--rhs-font-size-h6);
      line-height: var(--rhs-font-line-height-h6);
      margin-bottom: var(--rhs-space-xs);
    }
  `;

  /**
   * Semantisch kopniveau (`1` t/m `6`), bepaalt het gerenderde HTML-element (`<h1>` t/m `<h6>`).
   */
  @property({ type: Number, reflect: true })
  level: RhsHeadingLevel = 2;

  /**
   * Visuele grootte (`1` t/m `6`), los van het semantische kopniveau. Leeg volgt `level`.
   */
  @property({ type: String, reflect: true })
  appearance: RhsHeadingAppearance = '';

  private get resolvedLevel(): RhsHeadingLevel {
    const num = Number(this.level);
    if (Number.isInteger(num) && num >= 1 && num <= 6) {
      return num as RhsHeadingLevel;
    }
    warnDev(
      'rhs-heading',
      `Ongeldige waarde "${this.level}" voor attribuut "level". Toegestaan: 1 t/m 6. Valt terug op 2.`
    );
    return 2;
  }

  private get resolvedAppearance(): string {
    const raw = (this.appearance ?? '').trim();
    if (!raw) {
      return String(this.resolvedLevel);
    }
    if ((RHS_HEADING_APPEARANCES as readonly string[]).includes(raw)) {
      return raw;
    }
    warnDev(
      'rhs-heading',
      `Ongeldige waarde "${raw}" voor attribuut "appearance". Toegestaan: 1 t/m 6. Valt terug op level (${this.resolvedLevel}).`
    );
    return String(this.resolvedLevel);
  }

  override render() {
    const lvl = this.resolvedLevel;
    const cls = `rhs-heading rhs-heading--${this.resolvedAppearance}`;

    switch (lvl) {
      case 1:
        return html`<h1 part="heading" class=${cls}><slot></slot></h1>`;
      case 2:
        return html`<h2 part="heading" class=${cls}><slot></slot></h2>`;
      case 3:
        return html`<h3 part="heading" class=${cls}><slot></slot></h3>`;
      case 4:
        return html`<h4 part="heading" class=${cls}><slot></slot></h4>`;
      case 5:
        return html`<h5 part="heading" class=${cls}><slot></slot></h5>`;
      case 6:
        return html`<h6 part="heading" class=${cls}><slot></slot></h6>`;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-heading': RhsHeading;
  }
}
