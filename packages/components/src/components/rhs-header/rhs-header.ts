import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

/**
 * Header met neutraal rijkslogo-vlak, organisatienaam en skiplink.
 *
 * Het officiële rijkslogo is bewust vervangen door een neutraal kleurvlak
 * totdat het gelicentieerde bestand wordt aangeleverd.
 *
 * @element rhs-header
 * @slot - Optionele extra navigatie- of hulplinks aan de rechterzijde van de header.
 * @csspart header - Het buitenste `<header>`-element.
 * @csspart brand - De link met logo-vlak en organisatienaam.
 * @csspart skip - De skiplink naar de hoofdinhoud.
 */
@customElement('rhs-header')
export class RhsHeader extends LitElement {
  /** Hoofdorganisatie naast het logo-vlak. */
  @property({ type: String })
  organisation = 'Rijksoverheid';

  /** Optionele suborganisatie onder de hoofdorganisatie (bijv. ministerie). */
  @property({ type: String, attribute: 'sub-organisation' })
  subOrganisation = '';

  /** Bestemmings-URL van het logo en de organisatienaam. */
  @property({ type: String, attribute: 'home-href' })
  homeHref = '/';

  /** Anker-ID van de hoofdinhoud voor de skiplink (bijv. `#main-content`). */
  @property({ type: String, attribute: 'skip-target' })
  skipTarget = '#main-content';

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
      background-color: var(--rhs-color-surface);
    }

    .rhs-header {
      position: relative;
      border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border-subtle);
      background-color: var(--rhs-color-surface);
    }

    .rhs-header__skip {
      position: absolute;
      left: var(--rhs-space-lg);
      top: var(--rhs-space-sm);
      z-index: 10;
      padding: var(--rhs-space-sm) var(--rhs-space-lg);
      background-color: var(--rhs-color-brand);
      color: var(--rhs-color-text-inverse);
      font-size: var(--rhs-font-size-base);
      font-weight: var(--rhs-font-weight-semibold);
      text-decoration: underline;
      clip-path: inset(50%);
      overflow: hidden;
      white-space: nowrap;
      width: var(--rhs-border-width-thin);
      height: var(--rhs-border-width-thin);
    }

    .rhs-header__skip:focus-visible {
      clip-path: none;
      width: auto;
      height: auto;
      overflow: visible;
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-header__inner {
      max-width: var(--rhs-size-content-wide);
      margin: 0 auto;
      padding: 0 var(--rhs-space-lg) var(--rhs-space-lg);
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--rhs-space-lg);
    }

    .rhs-header__brand {
      display: inline-flex;
      align-items: flex-end;
      gap: var(--rhs-space-md);
      color: var(--rhs-color-text);
      text-decoration: none;
      min-width: 0;
    }

    .rhs-header__brand:hover .rhs-header__org {
      text-decoration: underline;
    }

    .rhs-header__brand:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-header__mark {
      display: inline-block;
      flex-shrink: 0;
      width: var(--rhs-size-logo-mark-width);
      height: var(--rhs-size-logo-mark-height);
      background-color: var(--rhs-color-brand);
    }

    .rhs-header__titles {
      display: flex;
      flex-direction: column;
      padding-bottom: var(--rhs-space-xs);
      min-width: 0;
    }

    .rhs-header__org {
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
      font-weight: var(--rhs-font-weight-bold);
      color: var(--rhs-color-brand);
    }

    .rhs-header__sub-org {
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      font-weight: var(--rhs-font-weight-regular);
      color: var(--rhs-color-text-muted);
    }

    .rhs-header__utility {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--rhs-space-md);
      padding-top: var(--rhs-space-sm);
    }
  `;

  private get safeSkipTarget(): string {
    const raw = (this.skipTarget ?? '').trim();
    if (!raw) return '#main-content';
    if (!raw.startsWith('#')) {
      warnDev(
        'rhs-header',
        `Ongeldige waarde "${this.skipTarget}" voor attribuut "skip-target". Gebruik een anker met "#", bijv. "#main-content". Valt terug op "#main-content".`
      );
      return '#main-content';
    }
    return raw;
  }

  private get safeHomeHref(): string {
    const raw = (this.homeHref ?? '').trim();
    return raw || '/';
  }

  override render() {
    const org = (this.organisation ?? '').trim() || 'Rijksoverheid';
    const subOrg = (this.subOrganisation ?? '').trim();

    return html`
      <header part="header" class="rhs-header">
        <a part="skip" class="rhs-header__skip" href=${this.safeSkipTarget}>
          Ga direct naar inhoud
        </a>
        <div class="rhs-header__inner">
          <a part="brand" class="rhs-header__brand" href=${this.safeHomeHref}>
            <span class="rhs-header__mark" aria-hidden="true"></span>
            <span class="rhs-header__titles">
              <span class="rhs-header__org">${org}</span>
              ${subOrg ? html`<span class="rhs-header__sub-org">${subOrg}</span>` : nothing}
            </span>
          </a>
          <div class="rhs-header__utility">
            <slot></slot>
          </div>
        </div>
      </header>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-header': RhsHeader;
  }
}
