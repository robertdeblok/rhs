import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

export type RhsHeroHeight = 'low' | 'high';
export type RhsHeroBlock = 'top-tasks' | 'text' | 'attention';

const VALID_HEIGHTS: readonly RhsHeroHeight[] = ['low', 'high'];
const VALID_BLOCKS: readonly RhsHeroBlock[] = ['top-tasks', 'text', 'attention'];

/**
 * `<rhs-hero>` — Hero-banner met achtergrondafbeelding en inhoudsblok (toptaken, tekst of attentie).
 *
 * @element rhs-hero
 * @slot - Inhoud voor het hero-blok (bijv. een `<rhs-links-list>` met toptaken, kop of tekstblok).
 * @csspart section - De buitenste `<section>`-container.
 * @csspart block - Het voorgrondblok in de hero.
 * @csspart credits - Beeldvermelding onderaan de hero.
 */
@customElement('rhs-hero')
export class RhsHero extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-hero {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: var(--rhs-size-hero-height-low);
      background-color: var(--rhs-color-brand);
      color: var(--rhs-color-text-inverse);
      overflow: hidden;
    }

    .rhs-hero--high {
      min-height: var(--rhs-size-hero-height-high);
    }

    .rhs-hero__bg {
      position: absolute;
      inset: var(--rhs-space-0);
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
    }

    .rhs-hero__scrim {
      position: absolute;
      inset: var(--rhs-space-0);
      background-color: var(--rhs-color-hero-overlay);
      z-index: 1;
    }

    .rhs-hero__inner {
      position: relative;
      z-index: 2;
      max-width: var(--rhs-size-content-wide);
      width: 100%;
      margin: var(--rhs-space-0) auto;
      padding: var(--rhs-space-2xl) var(--rhs-space-lg);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-md);
    }

    .rhs-hero__block {
      max-width: var(--rhs-size-hero-block-max);
      padding: var(--rhs-space-xl);
      box-sizing: border-box;
      border-radius: var(--rhs-radius-none);
    }

    .rhs-hero__block--top-tasks {
      background-color: var(--rhs-color-surface-overlay);
      color: var(--rhs-color-text);
      border-top: var(--rhs-border-width-accent) solid var(--rhs-color-brand);
    }

    .rhs-hero__block--text {
      background-color: var(--rhs-color-surface-overlay);
      color: var(--rhs-color-text);
    }

    .rhs-hero__block--attention {
      background-color: var(--rhs-color-cta-alt);
      color: var(--rhs-color-text);
    }

    .rhs-hero__credits {
      align-self: flex-end;
      margin: var(--rhs-space-0);
      padding: var(--rhs-space-xs) var(--rhs-space-sm);
      background-color: var(--rhs-color-backdrop);
      color: var(--rhs-color-text-inverse);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
    }
  `;

  /** Hoogtevariant: `low` of `high`. */
  @property({ type: String, reflect: true })
  height: RhsHeroHeight = 'low';

  /** URL van de achtergrondafbeelding. */
  @property({ type: String })
  image = '';

  /** Alt-tekst voor de afbeelding (leeg wanneer puur decoratief). */
  @property({ type: String, attribute: 'image-alt' })
  imageAlt = '';

  /** Beeldvermelding / fotocredits. */
  @property({ type: String })
  credits = '';

  /** Type voorgrondblok: `top-tasks`, `text` of `attention`. */
  @property({ type: String, reflect: true })
  block: RhsHeroBlock = 'top-tasks';

  private get resolvedHeight(): RhsHeroHeight {
    if (VALID_HEIGHTS.includes(this.height)) {
      return this.height;
    }
    warnDev(
      'rhs-hero',
      `Ongeldige waarde "${this.height}" voor attribuut "height". Toegestaan: ${VALID_HEIGHTS.join(', ')}. Valt terug op "low".`
    );
    return 'low';
  }

  private get resolvedBlock(): RhsHeroBlock {
    if (VALID_BLOCKS.includes(this.block)) {
      return this.block;
    }
    warnDev(
      'rhs-hero',
      `Ongeldige waarde "${this.block}" voor attribuut "block". Toegestaan: ${VALID_BLOCKS.join(', ')}. Valt terug op "top-tasks".`
    );
    return 'top-tasks';
  }

  override render() {
    const height = this.resolvedHeight;
    const block = this.resolvedBlock;
    const cleanImage = (this.image ?? '').trim();
    const cleanCredits = (this.credits ?? '').trim();

    return html`
      <section part="section" class="rhs-hero rhs-hero--${height}">
        ${cleanImage
          ? html`
              <img class="rhs-hero__bg" src=${cleanImage} alt=${this.imageAlt ?? ''} />
              <div class="rhs-hero__scrim" aria-hidden="true"></div>
            `
          : nothing}
        <div class="rhs-hero__inner">
          <div part="block" class="rhs-hero__block rhs-hero__block--${block}">
            <slot></slot>
          </div>
          ${cleanCredits
            ? html`<p part="credits" class="rhs-hero__credits">${cleanCredits}</p>`
            : nothing}
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-hero': RhsHero;
  }
}
