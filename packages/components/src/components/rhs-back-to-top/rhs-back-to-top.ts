import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

/**
 * Link om snel terug te keren naar de bovenkant van de pagina.
 *
 * @element rhs-back-to-top
 * @csspart link - Het native `<a>`-element.
 */
@customElement('rhs-back-to-top')
export class RhsBackToTop extends LitElement {
  /** Doelanker bovenaan de pagina (standaard `#top`). */
  @property({ type: String })
  target = '#top';

  /** Zichtbare linktekst (standaard `Terug naar boven`). */
  @property({ type: String })
  label = 'Terug naar boven';

  static override styles = css`
    :host {
      display: inline-block;
      font-family: var(--rhs-font-family-sans);
    }

    .rhs-back-to-top {
      display: inline-flex;
      align-items: center;
      gap: var(--rhs-space-sm);
      min-height: var(--rhs-size-button-height-sm);
      padding: var(--rhs-space-sm) var(--rhs-space-md);
      background-color: var(--rhs-color-surface-subtle);
      color: var(--rhs-color-action);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      text-decoration: none;
    }

    .rhs-back-to-top:hover {
      background-color: var(--rhs-color-surface-hover);
      text-decoration: underline;
    }

    .rhs-back-to-top:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-back-to-top__icon {
      width: var(--rhs-size-icon-sm);
      height: var(--rhs-size-icon-sm);
      flex-shrink: 0;
    }
  `;

  private get safeTarget(): string {
    const raw = (this.target ?? '').trim();
    if (!raw) return '#top';
    if (!raw.startsWith('#')) {
      warnDev(
        'rhs-back-to-top',
        `Ongeldige waarde "${this.target}" voor attribuut "target". Gebruik een anker met "#", bijv. "#top". Valt terug op "#top".`
      );
      return '#top';
    }
    return raw;
  }

  private handleClick(event: MouseEvent): void {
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

    const targetId = this.safeTarget.slice(1);
    const targetEl = targetId ? document.getElementById(targetId) : null;
    if (!targetEl) return;

    event.preventDefault();
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof targetEl.scrollIntoView === 'function') {
      targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
    if (!targetEl.hasAttribute('tabindex')) {
      targetEl.setAttribute('tabindex', '-1');
    }
    targetEl.focus({ preventScroll: true });
  }

  override render() {
    const cleanLabel = (this.label ?? '').trim() || 'Terug naar boven';

    return html`
      <a
        part="link"
        class="rhs-back-to-top"
        href=${this.safeTarget}
        @click=${this.handleClick}
      >
        ${renderIconSvg('arrow-up', 'rhs-back-to-top__icon')}
        <span>${cleanLabel}</span>
      </a>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-back-to-top': RhsBackToTop;
  }
}
