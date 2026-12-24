import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const FOOTER_SLOT_STYLE_ID = 'rhs-footer-light-styles';

const FOOTER_LIGHT_CSS = `
  rhs-footer h2,
  rhs-footer h3,
  rhs-footer h4 {
    margin: 0 0 var(--rhs-space-md) 0;
    font-size: var(--rhs-font-size-lg);
    line-height: var(--rhs-font-line-height-lg);
    font-weight: var(--rhs-font-weight-semibold);
    color: var(--rhs-color-text-inverse);
  }

  rhs-footer ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--rhs-space-sm);
  }

  rhs-footer a {
    color: var(--rhs-color-text-inverse);
    text-decoration: underline;
    text-underline-offset: var(--rhs-space-2xs);
  }

  rhs-footer a:hover {
    text-decoration-thickness: var(--rhs-border-width-medium);
  }

  rhs-footer a:focus-visible {
    outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
    outline-offset: var(--rhs-border-focus-offset);
  }
`;

/**
 * Blauwe footer met kenmerkende afgeronde hoek, payoff en linkkolommen.
 *
 * Plaats kolommen als gewone HTML-elementen (bijv. `<section>` met een kop en `<ul>`)
 * in de tag, zodat de inhoud ook zonder JavaScript leesbaar blijft.
 *
 * @element rhs-footer
 * @slot - Kolommen met links (bijv. Service, Over deze site).
 * @csspart footer - Het native `<footer>`-element.
 */
@customElement('rhs-footer')
export class RhsFooter extends LitElement {
  /** Payoff of slogan links in de footer. */
  @property({ type: String })
  payoff = 'De Rijksoverheid. Voor Nederland';

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof document !== 'undefined' && !document.getElementById(FOOTER_SLOT_STYLE_ID)) {
      const styleEl = document.createElement('style');
      styleEl.id = FOOTER_SLOT_STYLE_ID;
      styleEl.textContent = FOOTER_LIGHT_CSS;
      document.head.appendChild(styleEl);
    }
  }

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-footer {
      background-color: var(--rhs-color-brand);
      color: var(--rhs-color-text-inverse);
      border-top-left-radius: var(--rhs-radius-brand-corner);
    }

    .rhs-footer__inner {
      max-width: var(--rhs-size-content-wide);
      margin: 0 auto;
      padding: var(--rhs-space-2xl) var(--rhs-space-lg);
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--rhs-space-xl);
    }

    @media (min-width: 48rem) {
      .rhs-footer__inner {
        grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
        align-items: start;
      }
    }

    .rhs-footer__payoff {
      margin: 0;
      font-size: var(--rhs-font-size-h3);
      line-height: var(--rhs-font-line-height-h3);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text-inverse);
    }

    .rhs-footer__columns {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
      gap: var(--rhs-space-xl);
    }

    ::slotted(*) {
      color: var(--rhs-color-text-inverse);
    }

    ::slotted(a) {
      color: var(--rhs-color-text-inverse);
    }
  `;

  override render() {
    const cleanPayoff = (this.payoff ?? '').trim();

    return html`
      <footer part="footer" class="rhs-footer">
        <div class="rhs-footer__inner">
          ${cleanPayoff ? html`<p class="rhs-footer__payoff">${cleanPayoff}</p>` : nothing}
          <div class="rhs-footer__columns">
            <slot></slot>
          </div>
        </div>
      </footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-footer': RhsFooter;
  }
}
