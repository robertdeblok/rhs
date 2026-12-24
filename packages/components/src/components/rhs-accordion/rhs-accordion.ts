import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

/**
 * Eén uitklapbaar onderdeel binnen een `<rhs-accordion>`, opgebouwd met native `<details>` en `<summary>`.
 *
 * @summary Uitklapbaar accordeon-item op basis van native `<details>`/`<summary>`.
 * @tag rhs-accordion-item
 * @slot - Inhoud die zichtbaar wordt zodra het item is geopend.
 * @fires {CustomEvent<{ open: boolean; title: string }>} rhs-toggle - Wordt afgevuurd wanneer het item opent of sluit.
 * @csspart details - Het onderliggende `<details>`-element.
 * @csspart summary - Het onderliggende `<summary>`-element.
 */
@customElement('rhs-accordion-item')
export class RhsAccordionItem extends LitElement {
  static override styles = css`
    :host {
      display: block;
      border-top: var(--rhs-border-width-thin) solid var(--rhs-color-border);
    }

    :host(:last-of-type) {
      border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border);
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-accordion-item__details {
      margin: 0;
    }

    .rhs-accordion-item__summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rhs-space-md);
      list-style: none;
      cursor: pointer;
      padding: var(--rhs-space-md) var(--rhs-space-sm);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
      background-color: var(--rhs-color-surface);
      transition: background-color var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    .rhs-accordion-item__summary::-webkit-details-marker {
      display: none;
    }

    .rhs-accordion-item__summary:hover {
      background-color: var(--rhs-color-surface-subtle);
    }

    .rhs-accordion-item__summary:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: calc(var(--rhs-border-width-focus) * -1);
    }

    .rhs-accordion-item__icon {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      flex-shrink: 0;
      transition: transform var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    .rhs-accordion-item__details[open] .rhs-accordion-item__icon {
      transform: rotate(180deg);
    }

    .rhs-accordion-item__content {
      padding: var(--rhs-space-sm) var(--rhs-space-sm) var(--rhs-space-lg);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
    }
  `;

  /**
   * Zichtbare titel in de `<summary>`-balk van het accordeon-item.
   */
  @property({ type: String })
  override title = '';

  /**
   * Geeft aan of het item geopend is.
   */
  @property({ type: Boolean, reflect: true })
  open = false;

  private emitToggle(open: boolean): void {
    this.dispatchEvent(
      new CustomEvent('rhs-toggle', {
        bubbles: true,
        composed: true,
        detail: {
          open,
          title: (this.title ?? '').trim(),
        },
      })
    );
  }

  /** @internal */
  closeFromAccordion(): void {
    if (!this.open) return;
    this.open = false;
    this.emitToggle(false);
  }

  private handleToggle(event: Event): void {
    const details = event.currentTarget as HTMLDetailsElement;
    const nextOpen = details.open;
    if (this.open === nextOpen) {
      return;
    }
    this.open = nextOpen;
    this.emitToggle(nextOpen);
  }

  override render() {
    const cleanTitle = (this.title ?? '').trim() || 'Meer informatie';
    return html`
      <details
        part="details"
        class="rhs-accordion-item__details"
        ?open=${this.open}
        @toggle=${this.handleToggle}
      >
        <summary part="summary" class="rhs-accordion-item__summary">
          <span>${cleanTitle}</span>
          ${renderIconSvg('chevron-down', 'rhs-accordion-item__icon')}
        </summary>
        <div class="rhs-accordion-item__content">
          <slot></slot>
        </div>
      </details>
    `;
  }
}

/**
 * Container voor één of meer `<rhs-accordion-item>`-onderdelen, met optionele sectiekop en `single`-modus.
 *
 * @summary Uitklapbare vragenlijst of sectie op basis van `<rhs-accordion-item>`.
 * @tag rhs-accordion
 * @slot - Eén of meer `<rhs-accordion-item>`-elementen.
 * @csspart heading - De optionele kop boven de accordeon.
 */
@customElement('rhs-accordion')
export class RhsAccordion extends LitElement {
  static override styles = css`
    :host {
      display: block;
      max-width: var(--rhs-size-content-narrow);
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-accordion__heading {
      margin: 0 0 var(--rhs-space-md) 0;
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-h2);
      line-height: var(--rhs-font-line-height-h2);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }
  `;

  /**
   * Optionele kop boven de accordeon.
   */
  @property({ type: String })
  heading = '';

  /**
   * Kopniveau (`2` t/m `6`, standaard `2`) voor de optionele kop.
   */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel = 2;

  /**
   * Sluit automatisch andere geopende items zodra één item wordt geopend.
   */
  @property({ type: Boolean, reflect: true })
  single = false;

  private get resolvedHeadingLevel(): number {
    const lvl = Number(this.headingLevel);
    if (Number.isInteger(lvl) && lvl >= 2 && lvl <= 6) {
      return lvl;
    }
    warnDev(
      'rhs-accordion',
      `Ongeldige waarde "${this.headingLevel}" voor attribuut "heading-level". Toegestaan: 2 t/m 6. Valt terug op 2.`
    );
    return 2;
  }

  private get accordionItems(): RhsAccordionItem[] {
    return Array.from(this.children).filter(
      (child): child is RhsAccordionItem => child.tagName.toLowerCase() === 'rhs-accordion-item'
    );
  }

  private enforceSingleOpen(keepOpen?: EventTarget | null): void {
    if (!this.single) return;
    let keptOne = false;
    for (const item of this.accordionItems) {
      if (!item.open) continue;
      if (keepOpen) {
        if (item !== keepOpen) {
          item.closeFromAccordion();
        }
      } else if (!keptOne) {
        keptOne = true;
      } else {
        item.closeFromAccordion();
      }
    }
  }

  private handleChildToggle = (event: Event): void => {
    if (!this.single) return;
    const customEvent = event as CustomEvent<{ open: boolean }>;
    if (!customEvent.detail?.open) return;
    this.enforceSingleOpen(event.target);
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('rhs-toggle', this.handleChildToggle);
  }

  override disconnectedCallback(): void {
    this.removeEventListener('rhs-toggle', this.handleChildToggle);
    super.disconnectedCallback();
  }

  protected override updated(): void {
    if (this.single) {
      this.enforceSingleOpen();
    }
  }

  private renderHeading() {
    const cleanHeading = (this.heading ?? '').trim();
    if (!cleanHeading) return nothing;
    switch (this.resolvedHeadingLevel) {
      case 2:
        return html`<h2 part="heading" class="rhs-accordion__heading">${cleanHeading}</h2>`;
      case 3:
        return html`<h3 part="heading" class="rhs-accordion__heading">${cleanHeading}</h3>`;
      case 4:
        return html`<h4 part="heading" class="rhs-accordion__heading">${cleanHeading}</h4>`;
      case 5:
        return html`<h5 part="heading" class="rhs-accordion__heading">${cleanHeading}</h5>`;
      default:
        return html`<h6 part="heading" class="rhs-accordion__heading">${cleanHeading}</h6>`;
    }
  }

  override render() {
    return html`
      <div class="rhs-accordion">
        ${this.renderHeading()}
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-accordion': RhsAccordion;
    'rhs-accordion-item': RhsAccordionItem;
  }
}
