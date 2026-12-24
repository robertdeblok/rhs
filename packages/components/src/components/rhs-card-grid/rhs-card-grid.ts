import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

export type RhsCardGridWidth = 'small' | 'medium' | 'large';

const VALID_WIDTHS: readonly RhsCardGridWidth[] = ['small', 'medium', 'large'];

/**
 * `<rhs-card-grid>` — Responsief raster voor `<rhs-card>`-componenten.
 *
 * @element rhs-card-grid
 * @slot - Plaats `<rhs-card>`-elementen in het raster.
 * @csspart grid - De CSS-gridcontainer.
 */
@customElement('rhs-card-grid')
export class RhsCardGrid extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    .rhs-card-grid {
      display: grid;
      gap: var(--rhs-space-xl);
      grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--rhs-size-card-min-md)), 1fr));
      align-items: stretch;
    }

    .rhs-card-grid--small {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--rhs-size-card-min-sm)), 1fr));
    }

    .rhs-card-grid--large {
      grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--rhs-size-card-min-lg)), 1fr));
    }
  `;

  /** Minimale kolombreedte: `small`, `medium` of `large`. */
  @property({ type: String, attribute: 'column-width', reflect: true })
  columnWidth: RhsCardGridWidth = 'medium';

  private get resolvedColumnWidth(): RhsCardGridWidth {
    if (VALID_WIDTHS.includes(this.columnWidth)) {
      return this.columnWidth;
    }
    warnDev(
      'rhs-card-grid',
      `Ongeldige waarde "${this.columnWidth}" voor attribuut "column-width". Toegestaan: ${VALID_WIDTHS.join(', ')}. Valt terug op "medium".`
    );
    return 'medium';
  }

  override render() {
    const width = this.resolvedColumnWidth;
    return html`
      <div part="grid" class="rhs-card-grid rhs-card-grid--${width}">
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-card-grid': RhsCardGrid;
  }
}
