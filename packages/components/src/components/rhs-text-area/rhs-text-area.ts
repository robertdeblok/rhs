import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

let nextTextAreaId = 0;

/**
 * `<rhs-text-area>` — Meerregelig tekstvak met label, hulptekst, foutmelding en tekenteller.
 *
 * @element rhs-text-area
 * @fires rhs-input - Vuurt bij elke toetsaanslag met `{ value: string, name: string }`.
 * @fires rhs-change - Vuurt bij wijziging met `{ value: string, name: string }`.
 */
@customElement('rhs-text-area')
export class RhsTextArea extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    .rhs-field {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
    }

    .rhs-field--error {
      border-left: var(--rhs-border-width-accent) solid var(--rhs-color-error);
      padding-left: var(--rhs-space-md);
    }

    .rhs-field__label {
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text);
    }

    .rhs-field__required {
      color: var(--rhs-color-text-muted);
      font-weight: var(--rhs-font-weight-regular);
      font-size: var(--rhs-font-size-sm);
    }

    .rhs-field__help,
    .rhs-field__counter {
      margin: var(--rhs-space-0);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
    }

    .rhs-field__error {
      margin: var(--rhs-space-0);
      padding: var(--rhs-space-xs) var(--rhs-space-sm);
      background-color: var(--rhs-color-error-bg);
      color: var(--rhs-color-text);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      font-weight: var(--rhs-font-weight-semibold);
    }

    .rhs-field__textarea {
      width: 100%;
      max-width: 100%;
      padding: var(--rhs-space-sm) var(--rhs-space-md);
      box-sizing: border-box;
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
      background-color: var(--rhs-color-surface);
      border: var(--rhs-border-width-medium) solid var(--rhs-color-field-border);
      border-radius: var(--rhs-radius-none);
      resize: vertical;
    }

    .rhs-field--error .rhs-field__textarea {
      border-color: var(--rhs-color-error);
    }

    .rhs-field__textarea:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }
  `;

  static formAssociated = true;

  private internals: ElementInternals | null =
    typeof this.attachInternals === 'function' ? this.attachInternals() : null;

  private readonly uid = `rhs-text-area-${++nextTextAreaId}`;

  /** Zichtbaar label boven het tekstvak. */
  @property({ type: String })
  label = '';

  /** Veldnaam voor formulierverzending. */
  @property({ type: String })
  name = '';

  /** Aantal zichtbare tekstregels (standaard `4`). */
  @property({ type: Number })
  rows = 4;

  /** Huidige waarde van het tekstvak. */
  @property({ type: String })
  value = '';

  /** Optionele hulptekst onder het label. */
  @property({ type: String, attribute: 'help-text' })
  helpText = '';

  /** Foutmelding; zet het tekstvak in foutstatus. */
  @property({ type: String })
  error = '';

  /** Markeert het veld als verplicht. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Maximaal aantal tekens (toont automatisch een tekenteller). */
  @property({ type: Number })
  maxlength?: number;

  private get resolvedRows(): number {
    const n = Number(this.rows);
    if (Number.isInteger(n) && n >= 1 && n <= 40) {
      return n;
    }
    warnDev(
      'rhs-text-area',
      `Ongeldige waarde "${this.rows}" voor attribuut "rows". Gebruik een geheel getal tussen 1 en 40. Valt terug op 4.`
    );
    return 4;
  }

  override updated(): void {
    this.syncFormInternals();
  }

  private syncFormInternals(): void {
    if (!this.internals) return;
    this.internals.setFormValue(this.value ?? '');
    const area = this.shadowRoot?.querySelector<HTMLTextAreaElement>('textarea');
    if (area) {
      this.internals.setValidity(area.validity, area.validationMessage, area);
    }
  }

  private handleInput(event: Event): void {
    const area = event.currentTarget as HTMLTextAreaElement;
    this.value = area.value;
    this.syncFormInternals();
    this.dispatchEvent(
      new CustomEvent('rhs-input', {
        bubbles: true,
        composed: true,
        detail: { value: this.value, name: this.name ?? '' },
      })
    );
  }

  private handleChange(event: Event): void {
    const area = event.currentTarget as HTMLTextAreaElement;
    this.value = area.value;
    this.syncFormInternals();
    this.dispatchEvent(
      new CustomEvent('rhs-change', {
        bubbles: true,
        composed: true,
        detail: { value: this.value, name: this.name ?? '' },
      })
    );
  }

  override render() {
    const cleanHelp = (this.helpText ?? '').trim();
    const cleanError = (this.error ?? '').trim();
    const currentValue = this.value ?? '';
    const validMax =
      typeof this.maxlength === 'number' && Number.isInteger(this.maxlength) && this.maxlength > 0
        ? this.maxlength
        : undefined;
    const describedBy = [
      cleanHelp ? `${this.uid}-help` : '',
      cleanError ? `${this.uid}-error` : '',
      validMax ? `${this.uid}-counter` : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <div class="rhs-field ${cleanError ? 'rhs-field--error' : ''}">
        <label class="rhs-field__label" for=${this.uid}>
          ${this.label}
          ${this.required ? html` <span class="rhs-field__required">(verplicht)</span>` : nothing}
        </label>
        ${cleanHelp ? html`<p id="${this.uid}-help" class="rhs-field__help">${cleanHelp}</p>` : nothing}
        ${cleanError
          ? html`<p id="${this.uid}-error" class="rhs-field__error" role="alert">${cleanError}</p>`
          : nothing}
        <textarea
          id=${this.uid}
          class="rhs-field__textarea"
          name=${this.name ?? ''}
          rows=${this.resolvedRows}
          .value=${currentValue}
          ?required=${this.required}
          maxlength=${validMax ?? nothing}
          aria-invalid=${cleanError ? 'true' : nothing}
          aria-describedby=${describedBy || nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
        ></textarea>
        ${validMax
          ? html`
              <p id="${this.uid}-counter" class="rhs-field__counter" aria-live="polite">
                ${currentValue.length} van ${validMax} tekens gebruikt
              </p>
            `
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-text-area': RhsTextArea;
  }
}
