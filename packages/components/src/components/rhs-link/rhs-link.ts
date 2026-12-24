import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { isKnownIcon, renderIconSvg, RHS_ICONS } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

/**
 * Tekstlink volgens de Rijksoverheid.nl-vormgeving op basis van een native `<a>`.
 * Externe links (`external`) krijgen automatisch een extern icoon en de schermlezertoevoeging `(externe website)`.
 *
 * @summary Toegankelijke link met automatische ondersteuning voor externe websites en iconen.
 * @tag rhs-link
 * @slot - Zichtbare linktekst.
 * @csspart link - Het onderliggende native `<a>`-element.
 */
@customElement('rhs-link')
export class RhsLink extends LitElement {
  static override styles = css`
    :host {
      display: inline;
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-link {
      display: inline-flex;
      align-items: baseline;
      gap: var(--rhs-space-xs);
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-action);
      text-decoration: underline;
      text-underline-offset: var(--rhs-space-2xs);
      transition: color var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    .rhs-link:hover {
      color: var(--rhs-color-brand);
      text-decoration-thickness: var(--rhs-border-width-medium);
    }

    .rhs-link:visited {
      color: var(--rhs-color-visited);
    }

    .rhs-link:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
      background-color: var(--rhs-color-surface-subtle);
    }

    .rhs-link__icon {
      width: var(--rhs-size-icon-sm);
      height: var(--rhs-size-icon-sm);
      flex-shrink: 0;
      align-self: center;
    }

    .rhs-link__sr-only {
      position: absolute;
      width: var(--rhs-border-width-thin);
      height: var(--rhs-border-width-thin);
      padding: 0;
      margin: calc(var(--rhs-border-width-thin) * -1);
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `;

  /**
   * Doel-URL van de link.
   */
  @property({ type: String, reflect: true })
  href = '';

  /**
   * Markeert een link naar een andere website: voegt een extern icoon en `(externe website)` voor schermlezers toe.
   */
  @property({ type: Boolean, reflect: true })
  external = false;

  /**
   * Optionele icoonnaam naast de linktekst (bijv. `arrow-right`, `download`). Bij `external` wordt standaard `external` getoond.
   */
  @property({ type: String })
  icon = '';

  private resolveIcon() {
    const customIcon = (this.icon ?? '').trim();
    if (customIcon) {
      if (!isKnownIcon(customIcon)) {
        warnDev(
          'rhs-link',
          `Onbekend icoon "${customIcon}" voor attribuut "icon". Beschikbaar: ${RHS_ICONS.join(', ')}.`
        );
        return this.external ? renderIconSvg('external', 'rhs-link__icon') : nothing;
      }
      return renderIconSvg(customIcon, 'rhs-link__icon');
    }
    if (this.external) {
      return renderIconSvg('external', 'rhs-link__icon');
    }
    return nothing;
  }

  override render() {
    const cleanHref = (this.href ?? '').trim();
    const iconSvg = this.resolveIcon();

    return html`
      <a
        part="link"
        class="rhs-link"
        href=${cleanHref || nothing}
        rel=${this.external ? 'noopener noreferrer' : nothing}
      >
        <span><slot></slot></span>
        ${this.external
          ? html`<span class="rhs-link__sr-only"> (externe website)</span>`
          : nothing}
        ${iconSvg}
      </a>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-link': RhsLink;
  }
}
