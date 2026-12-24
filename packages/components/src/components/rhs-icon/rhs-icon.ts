import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { isKnownIcon, renderLabeledIconSvg, RHS_ICONS } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

/**
 * Herbruikbaar SVG-icoon volgens de Rijksoverheid.nl-vormgeving.
 * Zonder `label` is het icoon decoratief (`aria-hidden="true"`); met `label` krijgt het `role="img"` en `aria-label`.
 *
 * @summary Herbruikbaar icoon; decoratief wanneer `label` leeg is.
 * @tag rhs-icon
 * @csspart icon - Het onderliggende `<svg>`-element.
 */
@customElement('rhs-icon')
export class RhsIcon extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      color: inherit;
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-icon__svg {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      display: block;
      flex-shrink: 0;
    }
  `;

  /**
   * Naam van het icoon (bijv. `arrow-right`, `download`, `external`, `info`, `search`, `warning`).
   */
  @property({ type: String, reflect: true })
  name = '';

  /**
   * Toegankelijke omschrijving voor schermlezers. Laat leeg voor een puur decoratief icoon.
   */
  @property({ type: String })
  label = '';

  override render() {
    const iconName = (this.name ?? '').trim();
    if (!iconName) {
      return nothing;
    }
    if (!isKnownIcon(iconName)) {
      warnDev(
        'rhs-icon',
        `Onbekend icoon "${iconName}" voor attribuut "name". Beschikbaar: ${RHS_ICONS.join(', ')}.`
      );
      return nothing;
    }
    const cleanLabel = (this.label ?? '').trim();
    return html`<span part="icon">${renderLabeledIconSvg(iconName, cleanLabel, 'rhs-icon__svg')}</span>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-icon': RhsIcon;
  }
}
