import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

export type RhsTimelineHeadingLevel = 2 | 3 | 4 | 5 | 6;

/**
 * `<rhs-timeline-item>` — Enkele stap binnen `<rhs-timeline>` op basis van native `<details>`/`<summary>`.
 *
 * @element rhs-timeline-item
 * @slot - Inhoud van deze tijdlijnstap.
 * @fires rhs-toggle - Vuurt bij openen of sluiten met `{ open: boolean, title: string }`.
 */
@customElement('rhs-timeline-item')
export class RhsTimelineItem extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      padding-left: var(--rhs-space-2xl);
      padding-bottom: var(--rhs-space-lg);
      font-family: var(--rhs-font-family-sans);
    }

    :host::before {
      content: '';
      position: absolute;
      left: calc(var(--rhs-size-timeline-marker) / 2 - var(--rhs-border-width-medium) / 2);
      top: var(--rhs-space-lg);
      bottom: var(--rhs-space-0);
      width: var(--rhs-border-width-medium);
      background-color: var(--rhs-color-border);
    }

    :host(:last-of-type)::before {
      display: none;
    }

    .rhs-timeline-item__marker {
      position: absolute;
      left: var(--rhs-space-0);
      top: var(--rhs-space-md);
      width: var(--rhs-size-timeline-marker);
      height: var(--rhs-size-timeline-marker);
      border-radius: var(--rhs-radius-pill);
      background-color: var(--rhs-color-brand);
      border: var(--rhs-border-width-medium) solid var(--rhs-color-surface);
      box-sizing: border-box;
    }

    details {
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border-subtle);
      border-radius: var(--rhs-radius-sm);
      background-color: var(--rhs-color-surface);
    }

    summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rhs-space-md);
      padding: var(--rhs-space-md) var(--rhs-space-lg);
      color: var(--rhs-color-brand);
    }

    summary::-webkit-details-marker {
      display: none;
    }

    summary:hover {
      background-color: var(--rhs-color-surface-subtle);
    }

    summary:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-timeline-item__header {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-2xs);
    }

    .rhs-timeline-item__title {
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
      font-weight: var(--rhs-font-weight-semibold);
    }

    .rhs-timeline-item__subtitle {
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
      font-weight: var(--rhs-font-weight-regular);
    }

    .rhs-timeline-item__chevron {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      flex: 0 0 auto;
      transition: transform var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    details[open] .rhs-timeline-item__chevron {
      transform: rotate(180deg);
    }

    .rhs-timeline-item__body {
      padding: var(--rhs-space-0) var(--rhs-space-lg) var(--rhs-space-lg);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
    }

    .rhs-timeline-item__body ::slotted(p:first-child) {
      margin-top: var(--rhs-space-0);
    }

    .rhs-timeline-item__body ::slotted(p:last-child) {
      margin-bottom: var(--rhs-space-0);
    }
  `;

  /** Titel van deze stap in de tijdlijn. */
  @property({ type: String })
  override title = '';

  /** Ondertitel of datum/periode van deze stap. */
  @property({ type: String })
  subtitle = '';

  /** Of deze stap uitgeklapt is. */
  @property({ type: Boolean, reflect: true })
  open = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'listitem');
    }
  }

  private handleToggle(event: Event): void {
    const details = event.currentTarget as HTMLDetailsElement;
    if (this.open !== details.open) {
      this.open = details.open;
    }
    this.dispatchEvent(
      new CustomEvent('rhs-toggle', {
        bubbles: true,
        composed: true,
        detail: { open: this.open, title: this.title },
      })
    );
  }

  override render() {
    const cleanSubtitle = (this.subtitle ?? '').trim();
    return html`
      <span class="rhs-timeline-item__marker" aria-hidden="true"></span>
      <details ?open=${this.open} @toggle=${this.handleToggle}>
        <summary>
          <span class="rhs-timeline-item__header">
            <span class="rhs-timeline-item__title">${this.title}</span>
            ${cleanSubtitle
              ? html`<span class="rhs-timeline-item__subtitle">${cleanSubtitle}</span>`
              : nothing}
          </span>
          ${renderIconSvg('chevron-down', 'rhs-timeline-item__chevron')}
        </summary>
        <div class="rhs-timeline-item__body">
          <slot></slot>
        </div>
      </details>
    `;
  }
}

/**
 * `<rhs-timeline>` — Chronologische tijdlijn met uitklapbare stappen en optionele "Alles openen/sluiten"-knop.
 *
 * @element rhs-timeline
 * @slot - Plaats `<rhs-timeline-item>`-elementen in de tijdlijn.
 * @fires rhs-toggle-all - Vuurt wanneer alle stappen tegelijk worden geopend of gesloten met `{ open: boolean }`.
 */
@customElement('rhs-timeline')
export class RhsTimeline extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    .rhs-timeline__top {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--rhs-space-md);
      margin-bottom: var(--rhs-space-lg);
    }

    .rhs-timeline__heading {
      margin: var(--rhs-space-0);
      color: var(--rhs-color-brand);
      font-weight: var(--rhs-font-weight-semibold);
      font-size: var(--rhs-font-size-h2);
      line-height: var(--rhs-font-line-height-h2);
    }

    .rhs-timeline__intro {
      margin: var(--rhs-space-xs) var(--rhs-space-0) var(--rhs-space-0);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
    }

    .rhs-timeline__toggle-all {
      appearance: none;
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-action);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-action);
      padding: var(--rhs-space-xs) var(--rhs-space-md);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      font-weight: var(--rhs-font-weight-semibold);
      cursor: pointer;
    }

    .rhs-timeline__toggle-all:hover {
      background-color: var(--rhs-color-surface-subtle);
    }

    .rhs-timeline__toggle-all:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-timeline__items {
      list-style: none;
      margin: var(--rhs-space-0);
      padding: var(--rhs-space-0);
    }
  `;

  /** Titel boven de tijdlijn. */
  @property({ type: String })
  override title = '';

  /** Korte inleiding onder de titel. */
  @property({ type: String })
  introduction = '';

  /** Kopniveau van de titel (`2` t/m `6`, standaard `2`). */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel: RhsTimelineHeadingLevel = 2;

  /** Toont een knop om alle stappen tegelijk te openen of sluiten. */
  @property({ type: Boolean, attribute: 'toggle-all', reflect: true })
  toggleAll = false;

  @state()
  private allOpen = false;

  private get items(): RhsTimelineItem[] {
    return Array.from(this.children).filter(
      (el): el is RhsTimelineItem => el.tagName.toLowerCase() === 'rhs-timeline-item'
    );
  }

  private get resolvedHeadingLevel(): RhsTimelineHeadingLevel {
    const n = Number(this.headingLevel);
    if (Number.isInteger(n) && n >= 2 && n <= 6) {
      return n as RhsTimelineHeadingLevel;
    }
    warnDev(
      'rhs-timeline',
      `Ongeldige waarde "${this.headingLevel}" voor attribuut "heading-level". Gebruik 2 t/m 6. Valt terug op 2.`
    );
    return 2;
  }

  private syncAllOpenState = (): void => {
    const list = this.items;
    this.allOpen = list.length > 0 && list.every((item) => item.open);
  };

  private handleToggleAll(): void {
    const nextOpen = !this.allOpen;
    for (const item of this.items) {
      item.open = nextOpen;
    }
    this.allOpen = nextOpen;
    this.dispatchEvent(
      new CustomEvent('rhs-toggle-all', {
        bubbles: true,
        composed: true,
        detail: { open: nextOpen },
      })
    );
  }

  private renderHeading() {
    const cleanTitle = (this.title ?? '').trim();
    if (!cleanTitle) return nothing;
    switch (this.resolvedHeadingLevel) {
      case 3:
        return html`<h3 class="rhs-timeline__heading">${cleanTitle}</h3>`;
      case 4:
        return html`<h4 class="rhs-timeline__heading">${cleanTitle}</h4>`;
      case 5:
        return html`<h5 class="rhs-timeline__heading">${cleanTitle}</h5>`;
      case 6:
        return html`<h6 class="rhs-timeline__heading">${cleanTitle}</h6>`;
      case 2:
      default:
        return html`<h2 class="rhs-timeline__heading">${cleanTitle}</h2>`;
    }
  }

  override render() {
    const cleanTitle = (this.title ?? '').trim();
    const cleanIntro = (this.introduction ?? '').trim();
    const hasTop = Boolean(cleanTitle || cleanIntro || this.toggleAll);

    return html`
      <section class="rhs-timeline" @rhs-toggle=${this.syncAllOpenState}>
        ${hasTop
          ? html`
              <div class="rhs-timeline__top">
                <div>
                  ${this.renderHeading()}
                  ${cleanIntro ? html`<p class="rhs-timeline__intro">${cleanIntro}</p>` : nothing}
                </div>
                ${this.toggleAll
                  ? html`
                      <button
                        type="button"
                        class="rhs-timeline__toggle-all"
                        aria-expanded=${String(this.allOpen)}
                        @click=${this.handleToggleAll}
                      >
                        ${this.allOpen ? 'Alles sluiten' : 'Alles openen'}
                      </button>
                    `
                  : nothing}
              </div>
            `
          : nothing}
        <div class="rhs-timeline__items" role="list">
          <slot @slotchange=${this.syncAllOpenState}></slot>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-timeline': RhsTimeline;
    'rhs-timeline-item': RhsTimelineItem;
  }
}
