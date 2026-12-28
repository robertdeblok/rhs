import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

export type RhsSocialNetwork = 'x' | 'linkedin' | 'youtube' | 'instagram' | 'facebook' | 'rss';

const NETWORK_LABELS: Record<RhsSocialNetwork, string> = {
  x: 'X',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  instagram: 'Instagram',
  facebook: 'Facebook',
  rss: 'RSS',
};

function isKnownNetwork(value: string): value is RhsSocialNetwork {
  return Object.prototype.hasOwnProperty.call(NETWORK_LABELS, value);
}

/**
 * `<rhs-social-link>` — Enkele social-medialink binnen `<rhs-social-links>`.
 *
 * @element rhs-social-link
 * @slot - Optionele eigen linktekst (standaard de netwerknaam).
 */
@customElement('rhs-social-link')
export class RhsSocialLink extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-social-link {
      display: inline-flex;
      align-items: center;
      gap: var(--rhs-space-xs);
      min-height: var(--rhs-size-button-height-sm);
      padding: var(--rhs-space-xs) var(--rhs-space-md);
      box-sizing: border-box;
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border);
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-action);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      text-decoration: underline;
      text-underline-offset: var(--rhs-space-2xs);
    }

    .rhs-social-link:hover {
      background-color: var(--rhs-color-surface-subtle);
      border-color: var(--rhs-color-action);
    }

    .rhs-social-link:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-social-link__icon {
      width: var(--rhs-size-icon-sm);
      height: var(--rhs-size-icon-sm);
      flex: 0 0 auto;
    }

    .sr-only {
      position: absolute;
      width: var(--rhs-border-width-thin);
      height: var(--rhs-border-width-thin);
      padding: var(--rhs-space-0);
      margin: calc(var(--rhs-border-width-thin) * -1);
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: var(--rhs-space-0);
    }
  `;

  /** Netwerknaam: `x`, `linkedin`, `youtube`, `instagram`, `facebook` of `rss`. */
  @property({ type: String, reflect: true })
  network: RhsSocialNetwork = 'linkedin';

  /** URL naar het sociale-mediakanaal. */
  @property({ type: String })
  href = '';

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'listitem');
    }
  }

  private get resolvedNetwork(): RhsSocialNetwork {
    const raw = (this.network ?? '').toLowerCase();
    if (isKnownNetwork(raw)) {
      return raw;
    }
    warnDev(
      'rhs-social-link',
      `Ongeldige waarde "${this.network}" voor attribuut "network". Toegestaan: ${Object.keys(NETWORK_LABELS).join(', ')}. Valt terug op "linkedin".`
    );
    return 'linkedin';
  }

  override render() {
    const net = this.resolvedNetwork;
    const defaultLabel = NETWORK_LABELS[net];
    const cleanHref = (this.href ?? '').trim() || '#';
    const isExternal = net !== 'rss';

    return html`
      <a
        class="rhs-social-link"
        href=${cleanHref}
        rel=${isExternal ? 'noopener noreferrer' : nothing}
      >
        <slot>${defaultLabel}</slot>
        ${isExternal
          ? html`${renderIconSvg('external', 'rhs-social-link__icon')}<span class="sr-only"> (externe website)</span>`
          : nothing}
      </a>
    `;
  }
}

/**
 * `<rhs-social-links>` — Blok met links naar sociale-mediakanalen van een ministerie of organisatie.
 *
 * @element rhs-social-links
 * @slot - Plaats `<rhs-social-link>`-elementen in dit blok.
 * @csspart section - De buitenste `<section>`-container.
 */
@customElement('rhs-social-links')
export class RhsSocialLinks extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-social-links {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-md);
    }

    .rhs-social-links__heading {
      margin: var(--rhs-space-0);
      font-size: var(--rhs-font-size-h3);
      line-height: var(--rhs-font-line-height-h3);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }

    .rhs-social-links__list {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rhs-space-sm);
    }
  `;

  /** Kop boven de sociale-mediakanalen. */
  @property({ type: String })
  heading = 'Volg ons op sociale media';

  /** Kopniveau (`2` t/m `6`, standaard `2`). */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel: 2 | 3 | 4 | 5 | 6 = 2;

  private get resolvedHeadingLevel(): 2 | 3 | 4 | 5 | 6 {
    const n = Number(this.headingLevel);
    if (Number.isInteger(n) && n >= 2 && n <= 6) {
      return n as 2 | 3 | 4 | 5 | 6;
    }
    warnDev(
      'rhs-social-links',
      `Ongeldige waarde "${this.headingLevel}" voor attribuut "heading-level". Gebruik 2 t/m 6. Valt terug op 2.`
    );
    return 2;
  }

  private renderHeading() {
    const text = (this.heading ?? '').trim();
    if (!text) return nothing;
    switch (this.resolvedHeadingLevel) {
      case 3:
        return html`<h3 class="rhs-social-links__heading">${text}</h3>`;
      case 4:
        return html`<h4 class="rhs-social-links__heading">${text}</h4>`;
      case 5:
        return html`<h5 class="rhs-social-links__heading">${text}</h5>`;
      case 6:
        return html`<h6 class="rhs-social-links__heading">${text}</h6>`;
      case 2:
      default:
        return html`<h2 class="rhs-social-links__heading">${text}</h2>`;
    }
  }

  override render() {
    return html`
      <section part="section" class="rhs-social-links" aria-label=${(this.heading ?? '').trim() || 'Sociale media'}>
        ${this.renderHeading()}
        <div class="rhs-social-links__list" role="list">
          <slot></slot>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-social-links': RhsSocialLinks;
    'rhs-social-link': RhsSocialLink;
  }
}
