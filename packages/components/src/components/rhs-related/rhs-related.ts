import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

let relatedIdCounter = 0;

/**
 * "Zie ook"-blok met gerelateerde verwijzingen in een native `<aside>`-landmark.
 *
 * @element rhs-related
 * @slot - Lijst met gerelateerde links (bijv. `<ul>` of `<rhs-links-list>`).
 * @csspart aside - Het native `<aside>`-element.
 */
@customElement('rhs-related')
export class RhsRelated extends LitElement {
  /** Kop boven het blok (standaard `Zie ook`). */
  @property({ type: String })
  heading = 'Zie ook';

  /** Kopniveau (`2` t/m `6`, standaard `2`). */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel = 2;

  private readonly headingId = `rhs-related-heading-${++relatedIdCounter}`;

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    .rhs-related {
      background-color: var(--rhs-color-surface-subtle);
      border-top: var(--rhs-border-width-accent) solid var(--rhs-color-brand);
      padding: var(--rhs-space-lg);
    }

    .rhs-related__heading {
      margin: 0 0 var(--rhs-space-md) 0;
      font-size: var(--rhs-font-size-h3);
      line-height: var(--rhs-font-line-height-h3);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }
  `;

  private get resolvedHeadingLevel(): number {
    const lvl = Number(this.headingLevel);
    if (Number.isInteger(lvl) && lvl >= 2 && lvl <= 6) {
      return lvl;
    }
    warnDev(
      'rhs-related',
      `Ongeldige waarde "${this.headingLevel}" voor attribuut "heading-level". Toegestaan: 2 t/m 6. Valt terug op 2.`
    );
    return 2;
  }

  private renderHeading(text: string) {
    switch (this.resolvedHeadingLevel) {
      case 3:
        return html`<h3 id=${this.headingId} class="rhs-related__heading">${text}</h3>`;
      case 4:
        return html`<h4 id=${this.headingId} class="rhs-related__heading">${text}</h4>`;
      case 5:
        return html`<h5 id=${this.headingId} class="rhs-related__heading">${text}</h5>`;
      case 6:
        return html`<h6 id=${this.headingId} class="rhs-related__heading">${text}</h6>`;
      default:
        return html`<h2 id=${this.headingId} class="rhs-related__heading">${text}</h2>`;
    }
  }

  override render() {
    const cleanHeading = (this.heading ?? '').trim() || 'Zie ook';

    return html`
      <aside part="aside" class="rhs-related" aria-labelledby=${this.headingId}>
        ${this.renderHeading(cleanHeading)}
        <slot></slot>
      </aside>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-related': RhsRelated;
  }
}
