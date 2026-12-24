import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

export type RhsCardVariant = 'default' | 'solid' | 'photo';
export type RhsCardHeadingLevel = 2 | 3 | 4 | 5 | 6;

const VALID_VARIANTS: readonly RhsCardVariant[] = ['default', 'solid', 'photo'];

/**
 * `<rhs-card>` — Kaart voor uitgelichte onderwerpen, nieuwsberichten of fotokaarten.
 *
 * @element rhs-card
 * @slot - Korte samenvatting of extra inhoud van de kaart.
 * @csspart card - De buitenste `<article>`-container.
 * @csspart link - De kaartlink (`<a>`) wanneer `href` is ingesteld.
 * @csspart media - De afbeeldingscontainer (`<figure>`).
 * @csspart body - Het tekstgedeelte van de kaart.
 */
@customElement('rhs-card')
export class RhsCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      height: 100%;
    }

    .rhs-card {
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      box-sizing: border-box;
      border-radius: var(--rhs-radius-card);
      overflow: hidden;
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-text);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border-subtle);
      transition: border-color var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    .rhs-card--solid {
      background-color: var(--rhs-color-brand);
      color: var(--rhs-color-text-inverse);
      border-color: var(--rhs-color-brand);
    }

    .rhs-card--photo {
      background-color: var(--rhs-color-surface-subtle);
      border-color: var(--rhs-color-border);
    }

    .rhs-card--linked:hover {
      border-color: var(--rhs-color-action);
    }

    .rhs-card--solid.rhs-card--linked:hover {
      background-color: var(--rhs-color-brand-hover);
      border-color: var(--rhs-color-brand-hover);
    }

    .rhs-card__figure {
      margin: var(--rhs-space-0);
      background-color: var(--rhs-color-surface-subtle);
    }

    .rhs-card--solid .rhs-card__figure {
      background-color: var(--rhs-color-brand);
    }

    .rhs-card__image {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
    }

    .rhs-card--photo .rhs-card__image {
      aspect-ratio: 4 / 3;
    }

    .rhs-card__credits {
      padding: var(--rhs-space-xs) var(--rhs-space-lg) var(--rhs-space-0);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    .rhs-card--solid .rhs-card__credits {
      color: var(--rhs-color-text-inverse);
    }

    .rhs-card__body {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-sm);
      padding: var(--rhs-space-lg);
      flex: 1 1 auto;
    }

    .rhs-card__date {
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    .rhs-card--solid .rhs-card__date {
      color: var(--rhs-color-text-inverse);
    }

    .rhs-card__heading {
      margin: var(--rhs-space-0);
      font-size: var(--rhs-font-size-h4);
      line-height: var(--rhs-font-line-height-h4);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }

    .rhs-card--solid .rhs-card__heading {
      color: var(--rhs-color-text-inverse);
    }

    .rhs-card__link {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: var(--rhs-space-2xs);
      display: inline-flex;
      align-items: center;
      gap: var(--rhs-space-xs);
    }

    .rhs-card__link::after {
      content: '';
      position: absolute;
      inset: var(--rhs-space-0);
    }

    .rhs-card__link:hover {
      color: var(--rhs-color-action);
    }

    .rhs-card--solid .rhs-card__link:hover {
      color: var(--rhs-color-text-inverse);
    }

    .rhs-card__link:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-card__icon {
      width: var(--rhs-size-icon-sm);
      height: var(--rhs-size-icon-sm);
      flex: 0 0 auto;
    }

    .rhs-card__content {
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
    }

    .rhs-card--solid .rhs-card__content {
      color: var(--rhs-color-text-inverse);
    }

    .rhs-card__content ::slotted(p) {
      margin: var(--rhs-space-0);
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

  /** Visuele variant: `default`, `solid` (logoblauw) of `photo`. */
  @property({ type: String, reflect: true })
  variant: RhsCardVariant = 'default';

  /** Bestemmings-URL van de kaart. */
  @property({ type: String })
  href = '';

  /** Titel van de kaart. */
  @property({ type: String })
  override title = '';

  /** Kopniveau van de kaarttitel (`2` t/m `6`, standaard `3`). */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel: RhsCardHeadingLevel = 3;

  /** URL van de kaartafbeelding. */
  @property({ type: String })
  image = '';

  /** Alt-tekst voor de afbeelding (leeg voor decoratieve afbeelding). */
  @property({ type: String, attribute: 'image-alt' })
  imageAlt = '';

  /** Beeldvermelding / fotocredits onder de afbeelding. */
  @property({ type: String })
  credits = '';

  /** Publicatiedatum (bijv. voor nieuwsberichten). */
  @property({ type: String })
  date = '';

  /** Markeert de link als externe website met icoon en schermlezertekst. */
  @property({ type: Boolean, reflect: true })
  external = false;

  private get resolvedVariant(): RhsCardVariant {
    if (VALID_VARIANTS.includes(this.variant)) {
      return this.variant;
    }
    warnDev(
      'rhs-card',
      `Ongeldige waarde "${this.variant}" voor attribuut "variant". Toegestaan: ${VALID_VARIANTS.join(', ')}. Valt terug op "default".`
    );
    return 'default';
  }

  private get resolvedHeadingLevel(): RhsCardHeadingLevel {
    const n = Number(this.headingLevel);
    if (Number.isInteger(n) && n >= 2 && n <= 6) {
      return n as RhsCardHeadingLevel;
    }
    warnDev(
      'rhs-card',
      `Ongeldige waarde "${this.headingLevel}" voor attribuut "heading-level". Gebruik 2 t/m 6. Valt terug op 3.`
    );
    return 3;
  }

  private renderTitleInner() {
    const cleanTitle = (this.title ?? '').trim();
    const cleanHref = (this.href ?? '').trim();
    if (!cleanHref) {
      return cleanTitle;
    }
    return html`
      <a
        part="link"
        class="rhs-card__link"
        href=${cleanHref}
        rel=${this.external ? 'noopener noreferrer' : nothing}
      >
        <span>${cleanTitle}</span>
        ${this.external
          ? html`${renderIconSvg('external', 'rhs-card__icon')}<span class="sr-only"> (externe website)</span>`
          : nothing}
      </a>
    `;
  }

  private renderHeading() {
    const cleanTitle = (this.title ?? '').trim();
    if (!cleanTitle) return nothing;
    const inner = this.renderTitleInner();
    switch (this.resolvedHeadingLevel) {
      case 2:
        return html`<h2 class="rhs-card__heading">${inner}</h2>`;
      case 4:
        return html`<h4 class="rhs-card__heading">${inner}</h4>`;
      case 5:
        return html`<h5 class="rhs-card__heading">${inner}</h5>`;
      case 6:
        return html`<h6 class="rhs-card__heading">${inner}</h6>`;
      case 3:
      default:
        return html`<h3 class="rhs-card__heading">${inner}</h3>`;
    }
  }

  override render() {
    const variant = this.resolvedVariant;
    const cleanImage = (this.image ?? '').trim();
    const cleanCredits = (this.credits ?? '').trim();
    const cleanDate = (this.date ?? '').trim();
    const cleanHref = (this.href ?? '').trim();

    return html`
      <article
        part="card"
        class="rhs-card rhs-card--${variant} ${cleanHref ? 'rhs-card--linked' : ''}"
      >
        ${cleanImage
          ? html`
              <figure part="media" class="rhs-card__figure">
                <img class="rhs-card__image" src=${cleanImage} alt=${this.imageAlt ?? ''} loading="lazy" />
                ${cleanCredits
                  ? html`<figcaption class="rhs-card__credits">${cleanCredits}</figcaption>`
                  : nothing}
              </figure>
            `
          : nothing}
        <div part="body" class="rhs-card__body">
          ${cleanDate ? html`<time class="rhs-card__date">${cleanDate}</time>` : nothing}
          ${this.renderHeading()}
          <div class="rhs-card__content">
            <slot></slot>
          </div>
        </div>
      </article>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-card': RhsCard;
  }
}
