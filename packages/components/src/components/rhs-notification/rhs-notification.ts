import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { renderIconSvg, type RhsIconName } from '../../utils/icons.js';
import { validateEnum } from '../../utils/warn.js';

export const RHS_NOTIFICATION_TYPES = ['information', 'confirmation', 'warning', 'error'] as const;
export type RhsNotificationType = (typeof RHS_NOTIFICATION_TYPES)[number];

/**
 * Meldingsbalk voor informatie, bevestiging, waarschuwing of foutmelding.
 * Foutmeldingen gebruiken 15% `#d52b1e` op wit (`--rhs-color-error-bg`) met voldoende tekstcontrast (WCAG AA).
 *
 * @summary Toegankelijke melding (`information`, `confirmation`, `warning`, `error`).
 * @tag rhs-notification
 * @slot - Tekst of uitleg van de melding.
 * @csspart container - Het buitenste meldingselement met `role="status"` of `role="alert"`.
 */
@customElement('rhs-notification')
export class RhsNotification extends LitElement {
  static override styles = css`
    :host {
      display: block;
      max-width: var(--rhs-size-content-narrow);
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-notification {
      display: flex;
      align-items: flex-start;
      gap: var(--rhs-space-md);
      padding: var(--rhs-space-md) var(--rhs-space-lg);
      border-left: var(--rhs-border-width-accent) solid var(--rhs-color-action);
      background-color: var(--rhs-color-info-bg);
      color: var(--rhs-color-text);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
    }

    .rhs-notification--confirmation {
      border-left-color: var(--rhs-color-cta);
      background-color: var(--rhs-color-success-bg);
    }

    .rhs-notification--warning {
      border-left-color: var(--rhs-color-cta-alt);
      background-color: var(--rhs-color-warning-bg);
    }

    .rhs-notification--error {
      border-left-color: var(--rhs-color-error);
      background-color: var(--rhs-color-error-bg);
    }

    .rhs-notification__icon {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      flex-shrink: 0;
      margin-top: var(--rhs-space-2xs);
      color: var(--rhs-color-action);
    }

    .rhs-notification--confirmation .rhs-notification__icon {
      color: var(--rhs-color-cta);
    }

    .rhs-notification--warning .rhs-notification__icon {
      color: var(--rhs-color-text);
    }

    .rhs-notification--error .rhs-notification__icon {
      color: var(--rhs-color-error);
    }

    .rhs-notification__body {
      flex: 1;
      min-width: 0;
    }

    .rhs-notification__heading {
      margin: 0 0 var(--rhs-space-xs) 0;
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text);
    }
  `;

  /**
   * Type melding (`information`, `confirmation`, `warning`, `error`).
   */
  @property({ type: String, reflect: true })
  type: RhsNotificationType = 'information';

  /**
   * Optionele titel boven de meldingstekst.
   */
  @property({ type: String })
  heading = '';

  private iconForType(type: RhsNotificationType): RhsIconName {
    switch (type) {
      case 'confirmation':
        return 'check';
      case 'warning':
      case 'error':
        return 'warning';
      default:
        return 'info';
    }
  }

  override render() {
    const resolvedType = validateEnum(
      'rhs-notification',
      'type',
      this.type,
      RHS_NOTIFICATION_TYPES,
      'information'
    );
    const cleanHeading = (this.heading ?? '').trim();
    const ariaRole = resolvedType === 'error' || resolvedType === 'warning' ? 'alert' : 'status';

    return html`
      <div
        part="container"
        role=${ariaRole}
        class="rhs-notification rhs-notification--${resolvedType}"
      >
        ${renderIconSvg(this.iconForType(resolvedType), 'rhs-notification__icon')}
        <div class="rhs-notification__body">
          ${cleanHeading ? html`<p class="rhs-notification__heading">${cleanHeading}</p>` : nothing}
          <div><slot></slot></div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-notification': RhsNotification;
  }
}
