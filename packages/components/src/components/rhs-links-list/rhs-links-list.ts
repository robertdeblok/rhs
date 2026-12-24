import { LitElement, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

const STYLE_TAG_ID = 'rhs-links-list-styles';

/**
 * Lijst van links, optioneel met sectiekop en weergave in één of twee kolommen.
 * Houdt de onderliggende `<ul>`/`<li>`/`<a>` in de Light DOM zodat links zonder JavaScript blijven werken.
 *
 * @summary Linklijst met optionele kop en 1 of 2 kolommen.
 * @tag rhs-links-list
 * @slot - Native `<ul>` met `<li><a href="...">...</a></li>` of `<rhs-link>`-items.
 */
@customElement('rhs-links-list')
export class RhsLinksList extends LitElement {
  static override styles = css`
    rhs-links-list {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    rhs-links-list[hidden] {
      display: none;
    }

    rhs-links-list .rhs-links-list__heading {
      margin: 0 0 var(--rhs-space-md) 0;
      font-size: var(--rhs-font-size-h3);
      line-height: var(--rhs-font-line-height-h3);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }

    rhs-links-list ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--rhs-space-sm) var(--rhs-space-xl);
    }

    @media (min-width: 48rem) {
      rhs-links-list[data-columns='2'] ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    rhs-links-list li {
      border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border-subtle);
      padding-bottom: var(--rhs-space-sm);
    }

    rhs-links-list a {
      color: var(--rhs-color-action);
      text-decoration: underline;
      text-underline-offset: var(--rhs-space-2xs);
      font-weight: var(--rhs-font-weight-medium);
    }

    rhs-links-list a:hover {
      color: var(--rhs-color-brand);
    }

    rhs-links-list a:visited {
      color: var(--rhs-color-visited);
    }

    rhs-links-list a:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }
  `;

  /**
   * Optionele kop boven de linklijst.
   */
  @property({ type: String })
  heading = '';

  /**
   * Kopniveau (`2` t/m `6`, standaard `2`) voor de optionele kop.
   */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel = 2;

  /**
   * Aantal kolommen op bredere schermen (`1` of `2`, standaard `1`).
   */
  @property({ type: Number, reflect: true })
  columns = 1;

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.ensureGlobalStyles();
    this.syncList();
  }

  protected override updated(): void {
    this.syncList();
  }

  private ensureGlobalStyles(): void {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = RhsLinksList.styles.cssText;
    document.head.appendChild(styleEl);
  }

  private get resolvedColumns(): number {
    const cols = Number(this.columns);
    if (cols === 1 || cols === 2) {
      return cols;
    }
    warnDev(
      'rhs-links-list',
      `Ongeldige waarde "${this.columns}" voor attribuut "columns". Toegestaan: 1 of 2. Valt terug op 1.`
    );
    return 1;
  }

  private get resolvedHeadingLevel(): number {
    const lvl = Number(this.headingLevel);
    if (Number.isInteger(lvl) && lvl >= 2 && lvl <= 6) {
      return lvl;
    }
    warnDev(
      'rhs-links-list',
      `Ongeldige waarde "${this.headingLevel}" voor attribuut "heading-level". Toegestaan: 2 t/m 6. Valt terug op 2.`
    );
    return 2;
  }

  private syncList(): void {
    this.dataset.columns = String(this.resolvedColumns);

    const ul = this.querySelector('ul');
    if (ul && !ul.hasAttribute('role')) {
      ul.setAttribute('role', 'list');
    }

    const cleanHeading = (this.heading ?? '').trim();
    const existingHeading = this.querySelector<HTMLElement>('[data-rhs-generated="heading"]');

    if (!cleanHeading) {
      existingHeading?.remove();
      return;
    }

    const desiredTag = `h${this.resolvedHeadingLevel}`;
    if (existingHeading && existingHeading.tagName.toLowerCase() === desiredTag) {
      existingHeading.textContent = cleanHeading;
    } else {
      existingHeading?.remove();
      const headingEl = document.createElement(desiredTag);
      headingEl.setAttribute('data-rhs-generated', 'heading');
      headingEl.className = 'rhs-links-list__heading';
      headingEl.textContent = cleanHeading;
      this.prepend(headingEl);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-links-list': RhsLinksList;
  }
}
