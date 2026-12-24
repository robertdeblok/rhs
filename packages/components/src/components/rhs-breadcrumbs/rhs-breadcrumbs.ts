import { LitElement, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const STYLE_TAG_ID = 'rhs-breadcrumbs-styles';

/**
 * Kruimelpad met native `<nav>` en `<ol>` in de Light DOM zodat links zonder JavaScript werken.
 *
 * Plaats een `<ol>` met `<li><a href="...">...</a></li>` (of directe `<a>`/`<span>`-items) in de tag.
 *
 * @summary Kruimelpad met toegankelijke navigatiestructuur.
 * @tag rhs-breadcrumbs
 * @slot - Native `<ol>` met `<li>`-items of directe `<a>`/`<span>`-kruimels.
 */
@customElement('rhs-breadcrumbs')
export class RhsBreadcrumbs extends LitElement {
  static override styles = css`
    rhs-breadcrumbs {
      display: block;
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    rhs-breadcrumbs[hidden] {
      display: none;
    }

    rhs-breadcrumbs nav {
      display: block;
    }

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

  /** Toegankelijke naam van het `<nav>`-landmark (standaard `Kruimelpad`). */
  @property({ type: String })
  label = 'Kruimelpad';

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.ensureGlobalStyles();
    this.syncBreadcrumbs();
  }

  protected override updated(): void {
    this.syncBreadcrumbs();
  }

  private ensureGlobalStyles(): void {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = RhsBreadcrumbs.styles.cssText;
    document.head.appendChild(styleEl);
  }

  private syncBreadcrumbs(): void {
    const cleanLabel = (this.label ?? '').trim() || 'Kruimelpad';

    let nav = Array.from(this.children).find(
      (child): child is HTMLElement => child.tagName.toLowerCase() === 'nav'
    );
    if (!nav) {
      nav = document.createElement('nav');
      nav.setAttribute('data-rhs-generated', 'nav');

      const existingList = Array.from(this.children).find(
        (child): child is HTMLOListElement | HTMLUListElement =>
          child.tagName.toLowerCase() === 'ol' || child.tagName.toLowerCase() === 'ul'
      );
      if (existingList) {
        nav.appendChild(existingList);
      } else {
        const directItems = Array.from(this.children);
        const ol = document.createElement('ol');
        ol.setAttribute('data-rhs-generated', 'list');
        for (const child of directItems) {
          const li = document.createElement('li');
          li.appendChild(child);
          ol.appendChild(li);
        }
        nav.appendChild(ol);
      }
      this.appendChild(nav);
    }

    nav.setAttribute('aria-label', cleanLabel);

    const list = nav.querySelector('ol, ul');
    if (list && !list.hasAttribute('role')) {
      list.setAttribute('role', 'list');
    }

    const items = list ? Array.from(list.children) : [];
    const lastItem = items[items.length - 1] as HTMLElement | undefined;
    if (lastItem) {
      const hasLink = lastItem.querySelector('a[href]');
      if (!hasLink && !lastItem.hasAttribute('aria-current')) {
        lastItem.setAttribute('aria-current', 'page');
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-breadcrumbs': RhsBreadcrumbs;
  }
}
