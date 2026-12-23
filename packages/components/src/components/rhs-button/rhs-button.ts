import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { isKnownIcon, renderIconSvg, RHS_ICONS } from '../../utils/icons.js';
import { validateEnum, warnDev } from '../../utils/warn.js';

export const RHS_BUTTON_VARIANTS = ['default', 'cta', 'ghost', 'link', 'white', 'gray'] as const;
export type RhsButtonVariant = (typeof RHS_BUTTON_VARIANTS)[number];

export const RHS_BUTTON_SIZES = ['small', 'medium', 'large'] as const;
export type RhsButtonSize = (typeof RHS_BUTTON_SIZES)[number];

export const RHS_BUTTON_ICON_POSITIONS = ['start', 'end'] as const;
export type RhsButtonIconPosition = (typeof RHS_BUTTON_ICON_POSITIONS)[number];

export const RHS_BUTTON_TYPES = ['button', 'submit', 'reset'] as const;
export type RhsButtonType = (typeof RHS_BUTTON_TYPES)[number];

/**
 * Knop voor een actie of navigatie volgens de Rijksoverheid.nl-vormgeving.
 * Gebruikt een native `<button>` voor acties en een native `<a>` wanneer `href` is ingesteld.
 *
 * @summary Herbruikbare Rijksoverheid.nl-knop met varianten, maten en icoonondersteuning.
 * @tag rhs-button
 * @slot - Tekstlabel van de knop (ook vereist als toegankelijke naam bij `icon-only`).
 * @fires rhs-click - Wordt afgevuurd bij activeren van een niet-uitgeschakelde knop.
 * @csspart button - Het onderliggende native `<button>`- of `<a>`-element.
 */
@customElement('rhs-button')
export class RhsButton extends LitElement {
  static formAssociated = true;

  static override styles = css`
    :host {
      display: inline-block;
      vertical-align: middle;
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-button {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--rhs-space-sm);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      font-weight: var(--rhs-font-weight-semibold);
      line-height: var(--rhs-font-line-height-base);
      text-decoration: none;
      border-width: var(--rhs-border-width-medium);
      border-style: solid;
      border-radius: var(--rhs-radius-none);
      cursor: pointer;
      transition:
        background-color var(--rhs-motion-duration-fast) var(--rhs-motion-easing),
        border-color var(--rhs-motion-duration-fast) var(--rhs-motion-easing),
        color var(--rhs-motion-duration-fast) var(--rhs-motion-easing);
    }

    /* Maten: 40, 48, 56 px */
    .rhs-button--small {
      min-height: var(--rhs-size-button-height-sm);
      padding: var(--rhs-space-xs) var(--rhs-size-button-padding-x-sm);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
    }

    .rhs-button--medium {
      min-height: var(--rhs-size-button-height-md);
      padding: var(--rhs-space-sm) var(--rhs-size-button-padding-x-md);
    }

    .rhs-button--large {
      min-height: var(--rhs-size-button-height-lg);
      padding: var(--rhs-space-md) var(--rhs-size-button-padding-x-lg);
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
    }

    .rhs-button--icon-only.rhs-button--small {
      min-width: var(--rhs-size-button-height-sm);
      padding: var(--rhs-space-xs);
    }

    .rhs-button--icon-only.rhs-button--medium {
      min-width: var(--rhs-size-button-height-md);
      padding: var(--rhs-space-sm);
    }

    .rhs-button--icon-only.rhs-button--large {
      min-width: var(--rhs-size-button-height-lg);
      padding: var(--rhs-space-md);
    }

    /* Varianten */
    .rhs-button--default {
      background-color: var(--rhs-color-action);
      border-color: var(--rhs-color-action);
      color: var(--rhs-color-text-inverse);
    }

    .rhs-button--default:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-action-hover);
      border-color: var(--rhs-color-action-hover);
    }

    .rhs-button--default:active:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-action-active);
      border-color: var(--rhs-color-action-active);
    }

    .rhs-button--cta {
      background-color: var(--rhs-color-cta);
      border-color: var(--rhs-color-cta);
      color: var(--rhs-color-text-inverse);
    }

    .rhs-button--cta:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-cta-hover);
      border-color: var(--rhs-color-cta-hover);
    }

    .rhs-button--cta:active:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-cta-active);
      border-color: var(--rhs-color-cta-active);
    }

    .rhs-button--ghost {
      background-color: var(--rhs-color-transparent);
      border-color: var(--rhs-color-action);
      color: var(--rhs-color-action);
    }

    .rhs-button--ghost:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-surface-subtle);
      border-color: var(--rhs-color-action-hover);
      color: var(--rhs-color-action-hover);
    }

    .rhs-button--ghost:active:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-surface-hover);
    }

    .rhs-button--link {
      background-color: var(--rhs-color-transparent);
      border-color: var(--rhs-color-transparent);
      color: var(--rhs-color-action);
      text-decoration: underline;
      text-underline-offset: var(--rhs-space-xs);
      padding-inline: var(--rhs-space-xs);
    }

    .rhs-button--link:hover:not(:disabled):not([aria-disabled='true']) {
      color: var(--rhs-color-brand);
      background-color: var(--rhs-color-surface-subtle);
    }

    .rhs-button--white {
      background-color: var(--rhs-color-surface);
      border-color: var(--rhs-color-brand);
      color: var(--rhs-color-brand);
    }

    .rhs-button--white:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-surface-subtle);
      border-color: var(--rhs-color-brand-hover);
      color: var(--rhs-color-brand-hover);
    }

    .rhs-button--gray {
      background-color: var(--rhs-color-surface-subtle);
      border-color: var(--rhs-color-field-border);
      color: var(--rhs-color-text);
    }

    .rhs-button--gray:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--rhs-color-surface-hover);
      border-color: var(--rhs-color-text);
    }

    /* Zichtbare focusrand (WCAG 2.2 AA) */
    .rhs-button:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
      box-shadow: 0 0 0 var(--rhs-border-width-medium) var(--rhs-color-focus-outline);
    }

    /* Uitgeschakeld */
    .rhs-button:disabled,
    .rhs-button[aria-disabled='true'] {
      background-color: var(--rhs-color-disabled-bg);
      border-color: var(--rhs-color-disabled-border);
      color: var(--rhs-color-disabled-text);
      cursor: not-allowed;
      text-decoration: none;
    }

    .rhs-button__icon {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      flex-shrink: 0;
    }

    .rhs-button--small .rhs-button__icon {
      width: var(--rhs-size-icon-sm);
      height: var(--rhs-size-icon-sm);
    }

    .rhs-button--large .rhs-button__icon {
      width: var(--rhs-size-icon-lg);
      height: var(--rhs-size-icon-lg);
    }

    .rhs-button__label--sr-only {
      position: absolute;
      width: var(--rhs-border-width-thin);
      height: var(--rhs-border-width-thin);
      padding: 0;
      margin: calc(var(--rhs-border-width-thin) * -1);
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  `;

  /**
   * Visuele variant van de knop (`default`, `cta`, `ghost`, `link`, `white`, `gray`).
   */
  @property({ type: String, reflect: true })
  variant: RhsButtonVariant = 'default';

  /**
   * Grootte van de knop (`small` = 40 px, `medium` = 48 px, `large` = 56 px).
   */
  @property({ type: String, reflect: true })
  size: RhsButtonSize = 'medium';

  /**
   * Optionele icoonnaam naast het knoplabel (bijv. `arrow-right`, `download`, `search`).
   */
  @property({ type: String })
  icon = '';

  /**
   * Plaatsing van het icoon ten opzichte van de tekst (`start` of `end`).
   */
  @property({ type: String, attribute: 'icon-position' })
  iconPosition: RhsButtonIconPosition = 'start';

  /**
   * Toont alleen het icoon visueel; de slotttekst blijft beschikbaar voor schermlezers.
   */
  @property({ type: Boolean, attribute: 'icon-only', reflect: true })
  iconOnly = false;

  /**
   * Maakt van de knop een native link (`<a>`) naar het opgegeven adres.
   */
  @property({ type: String })
  href = '';

  /**
   * HTML-knoptype voor formulieren (`button`, `submit`, `reset`). Alleen actief zonder `href`.
   */
  @property({ type: String })
  type: RhsButtonType = 'button';

  /**
   * Schakelt de knop uit zodat deze niet bediend kan worden.
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  @state()
  private formDisabled = false;

  formDisabledCallback(disabled: boolean): void {
    this.formDisabled = disabled;
  }

  private get isEffectivelyDisabled(): boolean {
    if (this.href) {
      return this.disabled;
    }
    return this.disabled || this.formDisabled || Boolean(this.closest('fieldset[disabled]'));
  }

  private get resolvedVariant(): RhsButtonVariant {
    return validateEnum('rhs-button', 'variant', this.variant, RHS_BUTTON_VARIANTS, 'default');
  }

  private get resolvedSize(): RhsButtonSize {
    return validateEnum('rhs-button', 'size', this.size, RHS_BUTTON_SIZES, 'medium');
  }

  private get resolvedIconPosition(): RhsButtonIconPosition {
    return validateEnum(
      'rhs-button',
      'icon-position',
      this.iconPosition,
      RHS_BUTTON_ICON_POSITIONS,
      'start'
    );
  }

  private get resolvedType(): RhsButtonType {
    return validateEnum('rhs-button', 'type', this.type, RHS_BUTTON_TYPES, 'button');
  }

  private get resolvedIcon(): TemplateResultOrNothing {
    if (!this.icon) return nothing;
    if (!isKnownIcon(this.icon)) {
      warnDev(
        'rhs-button',
        `Onbekend icoon "${this.icon}" voor attribuut "icon". Beschikbaar: ${RHS_ICONS.join(', ')}.`
      );
      return nothing;
    }
    return renderIconSvg(this.icon);
  }

  private handleClick(event: MouseEvent): void {
    if (this.isEffectivelyDisabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    if (!this.href) {
      const form = this.closest('form');
      if (form) {
        if (this.resolvedType === 'submit') {
          form.requestSubmit();
        } else if (this.resolvedType === 'reset') {
          form.reset();
        }
      }
    }

    this.dispatchEvent(
      new CustomEvent('rhs-click', {
        bubbles: true,
        composed: true,
        detail: {
          variant: this.resolvedVariant,
          href: this.href || undefined,
        },
      })
    );
  }

  override render() {
    const variant = this.resolvedVariant;
    const size = this.resolvedSize;
    const iconPosition = this.resolvedIconPosition;
    const iconSvg = this.resolvedIcon;
    const isEffectiveIconOnly = this.iconOnly && iconSvg !== nothing;

    if (this.iconOnly && iconSvg === nothing) {
      warnDev('rhs-button', 'Attribuut "icon-only" is gezet zonder geldig "icon"-attribuut.');
    }

    const classes = [
      'rhs-button',
      `rhs-button--${variant}`,
      `rhs-button--${size}`,
      isEffectiveIconOnly ? 'rhs-button--icon-only' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const content = html`
      ${iconPosition === 'start' ? iconSvg : nothing}
      <span class=${isEffectiveIconOnly ? 'rhs-button__label--sr-only' : 'rhs-button__label'}>
        <slot></slot>
      </span>
      ${iconPosition === 'end' ? iconSvg : nothing}
    `;

    const isDisabled = this.isEffectivelyDisabled;

    if (this.href) {
      return html`
        <a
          part="button"
          class=${classes}
          href=${isDisabled ? nothing : this.href}
          aria-disabled=${isDisabled ? 'true' : nothing}
          tabindex=${isDisabled ? '-1' : nothing}
          @click=${this.handleClick}
        >
          ${content}
        </a>
      `;
    }

    return html`
      <button
        part="button"
        class=${classes}
        type=${this.resolvedType}
        ?disabled=${isDisabled}
        @click=${this.handleClick}
      >
        ${content}
      </button>
    `;
  }
}

type TemplateResultOrNothing = ReturnType<typeof renderIconSvg> | typeof nothing;

declare global {
  interface HTMLElementTagNameMap {
    'rhs-button': RhsButton;
  }
}
