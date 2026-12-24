import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const STYLE_TAG_ID = 'rhs-breadcrumbs-styles';

const LIGHT_DOM_CSS = `
  rhs-breadcrumbs ol,
  rhs-breadcrumbs ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--rhs-space-xs) var(--rhs-space-sm);
  }

  rhs-breadcrumbs li {
    display: inline-flex;
    align-items: center;
    gap: var(--rhs-space-sm);
  }

  rhs-breadcrumbs li + li::before {
    content: '›';
    color: var(--rhs-color-text-muted);
  }

  rhs-breadcrumbs > a + a::before,
  rhs-breadcrumbs > a + span::before,
  rhs-breadcrumbs > span + a::before,
  rhs-breadcrumbs > span + span::before {
    content: '›';
    color: var(--rhs-color-text-muted);
    margin-right: var(--rhs-space-sm);
  }

  rhs-breadcrumbs a {
    color: var(--rhs-color-action);
    text-decoration: underline;
    text-underline-offset: var(--rhs-space-2xs);
  }

  rhs-breadcrumbs a:hover {
    color: var(--rhs-color-brand);
  }

  rhs-breadcrumbs a:focus-visible {
    outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
    outline-offset: var(--rhs-border-focus-offset);
  }

  rhs-breadcrumbs [aria-current='page'] {
    color: var(--rhs-color-text);
    font-weight: var(--rhs-font-weight-semibold);
    text-decoration: none;
  }
`;

/**
 * Kruimelpad met native `<nav>` en Light DOM `<ol>`/links zodat inhoud zonder JavaScript werkt
 * en frameworks zoals React kinderen zonder verplaatsing kunnen beheren.
 *
 * Plaats een `<ol>` met `<li><a href="...">...</a></li>` (of directe `<a>`/`<span>`-items) in de tag.
 *
 * @summary Kruimelpad met toegankelijke navigatiestructuur.
 * @tag rhs-breadcrumbs
 * @slot - Native `<ol>` met `<li>`-items of directe `<a>`/`<span>`-kruimels.
 * @csspart nav - Het native `<nav>`-element.
 */
@customElement('rhs-breadcrumbs')
export class RhsBreadcrumbs extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-breadcrumbs {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--rhs-space-xs) var(--rhs-space-sm);
    }
  `;

  /** Toegankelijke naam van het `<nav>`-landmark (standaard `Kruimelpad`). */
  @property({ type: String })
  label = 'Kruimelpad';

  override connectedCallback(): void {
    super.connectedCallback();
    this.ensureGlobalStyles();
  }

  protected override updated(): void {
    this.syncBreadcrumbs();
  }

  private ensureGlobalStyles(): void {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = LIGHT_DOM_CSS;
    document.head.appendChild(styleEl);
  }

  private syncBreadcrumbs(): void {
    const list = this.querySelector<HTMLOListElement | HTMLUListElement>('ol, ul');
    if (list && !list.hasAttribute('role')) {
      list.setAttribute('role', 'list');
    }

    const items = list ? Array.from(list.children) : Array.from(this.children);
    const lastItem = items[items.length - 1] as HTMLElement | undefined;
    if (lastItem) {
      const isLink = lastItem.tagName.toLowerCase() === 'a' || Boolean(lastItem.querySelector('a[href]'));
      if (!isLink && !lastItem.hasAttribute('aria-current')) {
        lastItem.setAttribute('aria-current', 'page');
      }
    }
  }

  override render() {
    const cleanLabel = (this.label ?? '').trim() || 'Kruimelpad';
    return html`
      <nav part="nav" class="rhs-breadcrumbs" aria-label=${cleanLabel}>
        <slot @slotchange=${this.syncBreadcrumbs}></slot>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-breadcrumbs': RhsBreadcrumbs;
  }
}
