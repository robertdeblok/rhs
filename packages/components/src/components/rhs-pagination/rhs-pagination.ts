import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

type PageToken = number | 'ellipsis';

/**
 * Paginering voor zoekresultaten en lange lijsten met `Vorige`, paginanummers en `Volgende`.
 *
 * @element rhs-pagination
 * @fires rhs-page-change - Afgevuurd bij klikken op een paginalink (`detail: { page }`).
 * @csspart nav - Het native `<nav>`-element.
 */
@customElement('rhs-pagination')
export class RhsPagination extends LitElement {
  /** Huidige actieve pagina (1-gebaseerd). */
  @property({ type: Number })
  current = 1;

  /** Totaal aantal pagina's (minimaal 1). */
  @property({ type: Number })
  total = 1;

  /** Toegankelijke naam van het `<nav>`-landmark (standaard `Paginering`). */
  @property({ type: String })
  label = 'Paginering';

  /** URL-sjabloon met `{page}` als plaatshouder (bijv. `?page={page}`). */
  @property({ type: String, attribute: 'href-template' })
  hrefTemplate = '?page={page}';

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-pagination__list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--rhs-space-xs);
    }

    .rhs-pagination__link,
    .rhs-pagination__current,
    .rhs-pagination__ellipsis {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--rhs-space-xs);
      min-width: var(--rhs-size-button-height-sm);
      min-height: var(--rhs-size-button-height-sm);
      padding: 0 var(--rhs-space-md);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      box-sizing: border-box;
    }

    .rhs-pagination__link {
      color: var(--rhs-color-action);
      background-color: var(--rhs-color-surface);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border);
      text-decoration: none;
      font-weight: var(--rhs-font-weight-semibold);
    }

    .rhs-pagination__link:hover {
      background-color: var(--rhs-color-surface-subtle);
      text-decoration: underline;
    }

    .rhs-pagination__link:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-pagination__current {
      background-color: var(--rhs-color-brand);
      color: var(--rhs-color-text-inverse);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-brand);
      font-weight: var(--rhs-font-weight-bold);
    }

    .rhs-pagination__ellipsis {
      color: var(--rhs-color-text-muted);
      min-width: auto;
      padding: 0 var(--rhs-space-xs);
    }

    .rhs-pagination__icon {
      width: var(--rhs-size-icon-sm);
      height: var(--rhs-size-icon-sm);
      flex-shrink: 0;
    }
  `;

  private get resolvedTotal(): number {
    const val = Number(this.total);
    if (!Number.isInteger(val) || val < 1) {
      warnDev(
        'rhs-pagination',
        `Ongeldige waarde "${this.total}" voor attribuut "total". Gebruik een geheel getal >= 1. Valt terug op 1.`
      );
      return 1;
    }
    return val;
  }

  private get resolvedCurrent(): number {
    const total = this.resolvedTotal;
    const val = Number(this.current);
    if (!Number.isInteger(val) || val < 1 || val > total) {
      warnDev(
        'rhs-pagination',
        `Ongeldige waarde "${this.current}" voor attribuut "current" (moet tussen 1 en ${total} liggen). Valt terug op 1.`
      );
      return 1;
    }
    return val;
  }

  private buildHref(page: number): string {
    const template = (this.hrefTemplate ?? '').trim() || '?page={page}';
    return template.includes('{page}') ? template.replace(/\{page\}/g, String(page)) : `${template}${page}`;
  }

  private getPageTokens(current: number, total: number): PageToken[] {
    if (total <= 7) {
      return Array.from({ length: total }, (_, idx) => idx + 1);
    }
    const pages = new Set<number>([1, total, current]);
    if (current - 1 > 1) pages.add(current - 1);
    if (current + 1 < total) pages.add(current + 1);

    const sorted = Array.from(pages).sort((a, b) => a - b);
    const tokens: PageToken[] = [];
    for (let i = 0; i < sorted.length; i++) {
      const page = sorted[i]!;
      const prev = sorted[i - 1];
      if (prev !== undefined && page - prev > 1) {
        tokens.push('ellipsis');
      }
      tokens.push(page);
    }
    return tokens;
  }

  private handlePageClick(event: MouseEvent, page: number): void {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const changeEvent = new CustomEvent('rhs-page-change', {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { page },
    });
    const notCanceled = this.dispatchEvent(changeEvent);
    if (!notCanceled) {
      event.preventDefault();
    }
  }

  override render() {
    const total = this.resolvedTotal;
    const current = this.resolvedCurrent;
    const cleanLabel = (this.label ?? '').trim() || 'Paginering';
    const tokens = this.getPageTokens(current, total);

    return html`
      <nav part="nav" class="rhs-pagination" aria-label=${cleanLabel}>
        <ol class="rhs-pagination__list" role="list">
          ${current > 1
            ? html`
                <li>
                  <a
                    class="rhs-pagination__link"
                    href=${this.buildHref(current - 1)}
                    rel="prev"
                    aria-label="Vorige pagina"
                    @click=${(e: MouseEvent) => this.handlePageClick(e, current - 1)}
                  >
                    ${renderIconSvg('chevron-left', 'rhs-pagination__icon')}
                    <span>Vorige</span>
                  </a>
                </li>
              `
            : nothing}
          ${tokens.map((token) =>
            token === 'ellipsis'
              ? html`<li class="rhs-pagination__ellipsis" aria-hidden="true">…</li>`
              : token === current
                ? html`
                    <li>
                      <span
                        class="rhs-pagination__current"
                        aria-current="page"
                        aria-label=${`Pagina ${token}, huidige pagina`}
                      >
                        ${token}
                      </span>
                    </li>
                  `
                : html`
                    <li>
                      <a
                        class="rhs-pagination__link"
                        href=${this.buildHref(token)}
                        aria-label=${`Pagina ${token}`}
                        @click=${(e: MouseEvent) => this.handlePageClick(e, token)}
                      >
                        ${token}
                      </a>
                    </li>
                  `
          )}
          ${current < total
            ? html`
                <li>
                  <a
                    class="rhs-pagination__link"
                    href=${this.buildHref(current + 1)}
                    rel="next"
                    aria-label="Volgende pagina"
                    @click=${(e: MouseEvent) => this.handlePageClick(e, current + 1)}
                  >
                    <span>Volgende</span>
                    ${renderIconSvg('chevron-right', 'rhs-pagination__icon')}
                  </a>
                </li>
              `
            : nothing}
        </ol>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-pagination': RhsPagination;
  }
}
