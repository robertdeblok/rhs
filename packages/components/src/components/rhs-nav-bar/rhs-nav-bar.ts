import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * Blauwe titelbalk met kenmerkende afgeronde hoek en ruimte voor navigatie of zoekveld.
 *
 * @element rhs-nav-bar
 * @slot - Optionele hoofdnavigatie of zoekbalk in de titelbalk.
 * @csspart bar - De buitenste titelbalkcontainer.
 */
@customElement('rhs-nav-bar')
export class RhsNavBar extends LitElement {
  /** Zichtbare titel of sitenaam in de titelbalk. */
  @property({ type: String, attribute: 'page-title' })
  pageTitle = '';

  /** Optionele ondertitel of toelichting onder de titel. */
  @property({ type: String })
  subtitle = '';

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-nav-bar {
      background-color: var(--rhs-color-brand);
      color: var(--rhs-color-text-inverse);
      border-bottom-right-radius: var(--rhs-radius-brand-corner);
    }

    .rhs-nav-bar__inner {
      max-width: var(--rhs-size-content-wide);
      margin: 0 auto;
      padding: var(--rhs-space-lg);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--rhs-space-lg);
    }

    .rhs-nav-bar__heading {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
      min-width: 0;
    }

    .rhs-nav-bar__title {
      margin: 0;
      font-size: var(--rhs-font-size-h3);
      line-height: var(--rhs-font-line-height-h3);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text-inverse);
    }

    .rhs-nav-bar__subtitle {
      margin: 0;
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text-inverse);
    }

    .rhs-nav-bar__slot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--rhs-space-md);
      max-width: 100%;
    }

    ::slotted(a) {
      color: var(--rhs-color-text-inverse);
      text-decoration: none;
      font-weight: var(--rhs-font-weight-semibold);
      padding: var(--rhs-space-xs) var(--rhs-space-sm);
    }

    ::slotted(a:hover) {
      text-decoration: underline;
    }

    ::slotted(a:focus-visible) {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }
  `;

  override render() {
    const title = (this.pageTitle ?? '').trim();
    const sub = (this.subtitle ?? '').trim();

    return html`
      <div part="bar" class="rhs-nav-bar">
        <div class="rhs-nav-bar__inner">
          ${title || sub
            ? html`
                <div class="rhs-nav-bar__heading">
                  ${title ? html`<p class="rhs-nav-bar__title">${title}</p>` : nothing}
                  ${sub ? html`<p class="rhs-nav-bar__subtitle">${sub}</p>` : nothing}
                </div>
              `
            : nothing}
          <div class="rhs-nav-bar__slot">
            <slot></slot>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-nav-bar': RhsNavBar;
  }
}
