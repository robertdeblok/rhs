import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

export type RhsTextInputType = 'text' | 'email' | 'tel' | 'url' | 'number' | 'password' | 'search';

const VALID_TYPES: readonly RhsTextInputType[] = [
  'text',
  'email',
  'tel',
  'url',
  'number',
  'password',
  'search',
];

let nextInputId = 0;

/**
 * `<rhs-text-input>` — Enkelregelig tekstveld met label, hulptekst en foutmelding.
 *
 * @element rhs-text-input
 * @fires rhs-input - Vuurt bij elke toetsaanslag met `{ value: string, name: string }`.
 * @fires rhs-change - Vuurt bij wijziging met `{ value: string, name: string }`.
 */
@customElement('rhs-text-input')
export class RhsTextInput extends LitElement {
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

    .rhs-field__help {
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

    .rhs-field__input {
      width: 100%;
      max-width: 100%;
      min-height: var(--rhs-size-button-height-md);
      padding: var(--rhs-space-sm) var(--rhs-space-md);
      box-sizing: border-box;
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
      background-color: var(--rhs-color-surface);
      border: var(--rhs-border-width-medium) solid var(--rhs-color-field-border);
      border-radius: var(--rhs-radius-none);
    }

    .rhs-field--error .rhs-field__input {
      border-color: var(--rhs-color-error);
    }

    .rhs-field__input:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }
  `;

  static formAssociated = true;

  private internals: ElementInternals | null =
    typeof this.attachInternals === 'function' ? this.attachInternals() : null;

  private readonly uid = `rhs-text-input-${++nextInputId}`;

  /** Zichtbaar label boven het invoerveld. */
  @property({ type: String })
  label = '';

  /** Veldnaam voor formulierverzending. */
  @property({ type: String })
  name = '';

  /** HTML-invoertype: `text`, `email`, `tel`, `url`, `number`, `password`, `search`. */
  @property({ type: String })
  type: RhsTextInputType = 'text';

  /** Huidige waarde van het veld. */
  @property({ type: String })
  value = '';

  /** Optionele hulptekst onder het label. */
  @property({ type: String, attribute: 'help-text' })
  helpText = '';

  /** Foutmelding; zet het veld in foutstatus en koppelt via `aria-describedby`. */
  @property({ type: String })
  error = '';

  /** Markeert het veld als verplicht. */
  @property({ type: Boolean, reflect: true })
  required = false;

  /** Browser-autocomplete-hint (bijv. `email`, `name`, `tel`). */
  @property({ type: String })
  autocomplete = '';

  /** Maximaal aantal tekens. */
  @property({ type: Number })
  maxlength?: number;

  private get resolvedType(): RhsTextInputType {
    if (VALID_TYPES.includes(this.type)) {
      return this.type;
    }
    warnDev(
      'rhs-text-input',
      `Ongeldige waarde "${this.type}" voor attribuut "type". Toegestaan: ${VALID_TYPES.join(', ')}. Valt terug op "text".`
    );
    return 'text';
  }

  override updated(): void {
    this.syncFormInternals();
  }

  private syncFormInternals(): void {
    if (!this.internals) return;
    this.internals.setFormValue(this.value ?? '');
    const input = this.shadowRoot?.querySelector<HTMLInputElement>('input');
    if (input) {
      this.internals.setValidity(input.validity, input.validationMessage, input);
    }
  }

  private handleInput(event: Event): void {
    const input = event.currentTarget as HTMLInputElement;
    this.value = input.value;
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
    const input = event.currentTarget as HTMLInputElement;
    this.value = input.value;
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
    const cleanAuto = (this.autocomplete ?? '').trim();
    const describedBy = [
      cleanHelp ? `${this.uid}-help` : '',
      cleanError ? `${this.uid}-error` : '',
    ]
      .filter(Boolean)
      .join(' ');
    const validMax =
      typeof this.maxlength === 'number' && Number.isInteger(this.maxlength) && this.maxlength > 0
        ? this.maxlength
        : undefined;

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
        <input
          id=${this.uid}
          class="rhs-field__input"
          type=${this.resolvedType}
          name=${this.name ?? ''}
          .value=${this.value ?? ''}
          ?required=${this.required}
          autocomplete=${cleanAuto || nothing}
          maxlength=${validMax ?? nothing}
          aria-invalid=${cleanError ? 'true' : nothing}
          aria-describedby=${describedBy || nothing}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-text-input': RhsTextInput;
  }
}
