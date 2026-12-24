import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const STYLE_TAG_ID = 'rhs-radio-group-styles';

const LIGHT_DOM_CSS = `
  rhs-radio-group label {
    display: flex;
    align-items: center;
    gap: var(--rhs-space-sm);
    min-height: var(--rhs-size-button-height-sm);
    cursor: pointer;
    font-family: var(--rhs-font-family-sans);
    font-size: var(--rhs-font-size-base);
    line-height: var(--rhs-font-line-height-base);
    color: var(--rhs-color-text);
  }

  rhs-radio-group input[type='radio'] {
    width: var(--rhs-size-icon-md);
    height: var(--rhs-size-icon-md);
    margin: var(--rhs-space-0);
    accent-color: var(--rhs-color-action);
    flex: 0 0 auto;
    cursor: pointer;
  }

  rhs-radio-group input[type='radio']:focus-visible {
    outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
    outline-offset: var(--rhs-border-focus-offset);
  }
`;

let nextRadioGroupId = 0;

/**
 * `<rhs-radio-group>` — Groep keuzerondjes op basis van native `<fieldset>`, `<legend>` en `<input type="radio">`.
 *
 * @element rhs-radio-group
 * @slot - Plaats native `<label><input type="radio" value="..."> Tekst</label>`-opties.
 * @fires rhs-change - Vuurt wanneer een keuze wordt geselecteerd met `{ value: string, name: string }`.
 */
@customElement('rhs-radio-group')
export class RhsRadioGroup extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    fieldset {
      border: var(--rhs-space-0);
      margin: var(--rhs-space-0);
      padding: var(--rhs-space-0);
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
    }

    fieldset.rhs-radio-group--error {
      border-left: var(--rhs-border-width-accent) solid var(--rhs-color-error);
      padding-left: var(--rhs-space-md);
    }

    legend {
      padding: var(--rhs-space-0);
      margin-bottom: var(--rhs-space-xs);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text);
    }

    .rhs-radio-group__required {
      color: var(--rhs-color-text-muted);
      font-weight: var(--rhs-font-weight-regular);
      font-size: var(--rhs-font-size-sm);
    }

    .rhs-radio-group__error {
      margin: var(--rhs-space-0) var(--rhs-space-0) var(--rhs-space-xs);
      padding: var(--rhs-space-xs) var(--rhs-space-sm);
      background-color: var(--rhs-color-error-bg);
      color: var(--rhs-color-error);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      font-weight: var(--rhs-font-weight-semibold);
    }

    .rhs-radio-group__options {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
    }
  `;

  private readonly uid = `rhs-radio-group-${++nextRadioGroupId}`;

  /** Vraag of kop boven de keuzerondjes (`<legend>`). */
  @property({ type: String })
  legend = '';

  /** Gedeelde `name` voor alle keuzerondjes in de groep. */
  @property({ type: String })
  name = '';

  /** Geselecteerde waarde. */
  @property({ type: String })
  value = '';

  /** Foutmelding voor deze keuzegroep. */
  @property({ type: String })
  error = '';

  /** Markeert een keuze als verplicht. */
  @property({ type: Boolean, reflect: true })
  required = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.ensureLightDomStyles();
    this.addEventListener('change', this.handleLightDomChange);
  }

  override disconnectedCallback(): void {
    this.removeEventListener('change', this.handleLightDomChange);
    super.disconnectedCallback();
  }

  override updated(): void {
    this.syncRadios();
  }

  private ensureLightDomStyles(): void {
    if (typeof document === 'undefined' || document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = LIGHT_DOM_CSS;
    document.head.appendChild(styleEl);
  }

  private syncRadios(): void {
    const radios = Array.from(this.querySelectorAll<HTMLInputElement>('input[type="radio"]'));
    const groupName = (this.name ?? '').trim() || this.uid;
    const hasError = Boolean((this.error ?? '').trim());

    for (const radio of radios) {
      radio.name = groupName;
      radio.required = this.required;
      if (this.value) {
        radio.checked = radio.value === this.value;
      }
      if (hasError) {
        radio.setAttribute('aria-invalid', 'true');
      } else {
        radio.removeAttribute('aria-invalid');
      }
    }
  }

  private handleLightDomChange = (event: Event): void => {
    const target = event.target as HTMLInputElement | null;
    if (!target || target.tagName.toLowerCase() !== 'input' || target.type !== 'radio') {
      return;
    }
    this.value = target.value;
    this.dispatchEvent(
      new CustomEvent('rhs-change', {
        bubbles: true,
        composed: true,
        detail: { value: this.value, name: (this.name ?? '').trim() || this.uid },
      })
    );
  };

  override render() {
    const cleanError = (this.error ?? '').trim();
    return html`
      <fieldset
        class=${cleanError ? 'rhs-radio-group--error' : ''}
        aria-describedby=${cleanError ? `${this.uid}-error` : nothing}
      >
        <legend>
          ${this.legend}
          ${this.required ? html` <span class="rhs-radio-group__required">(verplicht)</span>` : nothing}
        </legend>
        ${cleanError
          ? html`<p id="${this.uid}-error" class="rhs-radio-group__error" role="alert">${cleanError}</p>`
          : nothing}
        <div class="rhs-radio-group__options">
          <slot @slotchange=${this.syncRadios}></slot>
        </div>
      </fieldset>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-radio-group': RhsRadioGroup;
  }
}
