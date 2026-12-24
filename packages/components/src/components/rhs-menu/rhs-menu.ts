import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { isKnownIcon, renderIconSvg, type RhsIconName } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

/**
 * Navigatiemenu met ondersteuning voor standaard- en prominente weergave.
 *
 * @element rhs-menu
 * @slot - Een of meer `<rhs-menu-item>`-elementen.
 * @csspart nav - Het native `<nav>`-element.
 */
@customElement('rhs-menu')
export class RhsMenu extends LitElement {
  /** Toont de menu-items als prominente tegels met beschrijving en icoon. */
  @property({ type: Boolean, reflect: true })
  prominent = false;

  /** Toegankelijke naam van het `<nav>`-landmark (standaard `Menu`). */
  @property({ type: String })
  label = 'Menu';

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-menu__list {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
    }

    :host([prominent]) .rhs-menu__list {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--rhs-space-md);
    }

    @media (min-width: 48rem) {
      :host([prominent]) .rhs-menu__list {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (min-width: 62rem) {
      :host([prominent]) .rhs-menu__list {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
  `;

  protected override updated(): void {
    const items = Array.from(this.children).filter(
      (child): child is RhsMenuItem => child.tagName.toLowerCase() === 'rhs-menu-item'
    );
    for (const item of items) {
      item.toggleAttribute('data-prominent', this.prominent);
    }
  }

  override render() {
    const cleanLabel = (this.label ?? '').trim() || 'Menu';
    return html`
      <nav part="nav" class="rhs-menu" aria-label=${cleanLabel}>
        <div class="rhs-menu__list" role="list">
          <slot></slot>
        </div>
      </nav>
    `;
  }
}

/**
 * Menu-item binnen `<rhs-menu>` met titel, optionele beschrijving, icoon en huidige-pagina-status.
 *
 * @element rhs-menu-item
 * @csspart link - Het native `<a>`-element.
 */
@customElement('rhs-menu-item')
export class RhsMenuItem extends LitElement {
  /** Bestemmings-URL van het menu-item. */
  @property({ type: String })
  href = '#';

  /** Zichtbare titel van het menu-item. */
  @property({ type: String })
  override title = '';

  /** Optionele korte toelichting onder de titel (vooral gebruikt bij `prominent`). */
  @property({ type: String })
  description = '';

  /** Optioneel icoon uit de RHS-iconenset. */
  @property({ type: String })
  icon = '';

  /** Markeert dit menu-item als de huidige pagina (`aria-current="page"`). */
  @property({ type: Boolean, reflect: true })
  current = false;

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-menu-item__link {
      display: flex;
      align-items: flex-start;
      gap: var(--rhs-space-md);
      padding: var(--rhs-space-md);
      color: var(--rhs-color-action);
      background-color: var(--rhs-color-surface);
      border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border-subtle);
      text-decoration: none;
      transition: background-color var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    :host([data-prominent]) .rhs-menu-item__link {
      height: 100%;
      box-sizing: border-box;
      background-color: var(--rhs-color-surface-subtle);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border);
      border-left: var(--rhs-border-width-accent) solid var(--rhs-color-brand);
      border-radius: var(--rhs-radius-card);
      padding: var(--rhs-space-lg);
    }

    .rhs-menu-item__link:hover {
      background-color: var(--rhs-color-surface-hover);
    }

    .rhs-menu-item__link:hover .rhs-menu-item__title {
      text-decoration: underline;
    }

    .rhs-menu-item__link:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    :host([current]) .rhs-menu-item__link {
      background-color: var(--rhs-color-info-bg);
      border-left: var(--rhs-border-width-accent) solid var(--rhs-color-action);
      color: var(--rhs-color-brand);
    }

    .rhs-menu-item__icon {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      flex-shrink: 0;
      margin-top: var(--rhs-space-2xs);
      color: var(--rhs-color-brand);
    }

    .rhs-menu-item__body {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
      min-width: 0;
    }

    .rhs-menu-item__title {
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }

    .rhs-menu-item__description {
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'listitem');
    }
    const parent = this.parentElement;
    if (parent && parent.tagName.toLowerCase() === 'rhs-menu') {
      this.toggleAttribute('data-prominent', parent.hasAttribute('prominent'));
    }
  }

  private get validIcon(): RhsIconName | null {
    const raw = (this.icon ?? '').trim();
    if (!raw) return null;
    if (isKnownIcon(raw)) return raw;
    warnDev(
      'rhs-menu-item',
      `Onbekend icoon "${this.icon}" voor attribuut "icon". Het icoon wordt overgeslagen.`
    );
    return null;
  }

  override render() {
    const cleanHref = (this.href ?? '').trim() || '#';
    const cleanTitle = (this.title ?? '').trim();
    const cleanDesc = (this.description ?? '').trim();
    const iconName = this.validIcon;

    return html`
      <a
        part="link"
        class="rhs-menu-item__link"
        href=${cleanHref}
        aria-current=${this.current ? 'page' : nothing}
      >
        ${iconName ? renderIconSvg(iconName, 'rhs-menu-item__icon') : nothing}
        <span class="rhs-menu-item__body">
          ${cleanTitle ? html`<span class="rhs-menu-item__title">${cleanTitle}</span>` : nothing}
          ${cleanDesc
            ? html`<span class="rhs-menu-item__description">${cleanDesc}</span>`
            : nothing}
          <slot></slot>
        </span>
      </a>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-menu': RhsMenu;
    'rhs-menu-item': RhsMenuItem;
  }
}
