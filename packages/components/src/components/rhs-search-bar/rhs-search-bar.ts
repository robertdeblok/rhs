import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';
import { warnDev } from '../../utils/warn.js';

/**
 * Zoekveld met native `<form role="search">`, wis-knop en verzendknop.
 *
 * @element rhs-search-bar
 * @fires rhs-search - Afgevuurd bij het indienen van een zoekopdracht (`detail: { value }`).
 * @fires rhs-clear - Afgevuurd wanneer de zoekterm via de wis-knop wordt geleegd.
 * @csspart form - Het `<form>`-element.
 * @csspart input - Het `<input type="search">`-element.
 * @csspart submit - De verzendknop.
 */
@customElement('rhs-search-bar')
export class RhsSearchBar extends LitElement {
  /** Formulieractie (URL) voor standaard GET-zoekopdrachten. */
  @property({ type: String })
  action = '';

  /** Naam van de querystring-parameter (standaard `q`). */
  @property({ type: String })
  name = 'q';

  /** Toegankelijk label en hulptekst voor het zoekveld. */
  @property({ type: String })
  label = 'Zoeken op deze website';

  /** Huidige waarde van het zoekveld. */
  @property({ type: String })
  value = '';

  /** Maximaal aantal tekens (optioneel, moet een positief getal zijn). */
  @property({ type: Number })
  maxlength?: number;

  /** Toont een knop om een ingevulde zoekterm direct te wissen. */
  @property({ type: Boolean, reflect: true })
  clearable = false;

  @query('input')
  private inputEl?: HTMLInputElement;

  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      max-width: 100%;
    }

    .rhs-search-bar {
      display: flex;
      align-items: stretch;
      width: 100%;
      max-width: var(--rhs-size-content-narrow);
      background-color: var(--rhs-color-surface);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-field-border);
    }

    .rhs-search-bar:focus-within {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-search-bar__label {
      position: absolute;
      width: var(--rhs-border-width-thin);
      height: var(--rhs-border-width-thin);
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .rhs-search-bar__input {
      flex: 1 1 auto;
      min-width: 0;
      min-height: var(--rhs-size-button-height-sm);
      padding: var(--rhs-space-sm) var(--rhs-space-md);
      border: 0;
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-text);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      appearance: none;
    }

    .rhs-search-bar__input::placeholder {
      color: var(--rhs-color-text-muted);
    }

    .rhs-search-bar__input:focus {
      outline: none;
    }

    .rhs-search-bar__input::-webkit-search-cancel-button {
      appearance: none;
    }

    .rhs-search-bar__clear {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: var(--rhs-size-button-height-sm);
      min-height: var(--rhs-size-button-height-sm);
      padding: 0 var(--rhs-space-sm);
      border: 0;
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-text);
      cursor: pointer;
    }

    .rhs-search-bar__clear:hover {
      background-color: var(--rhs-color-surface-subtle);
    }

    .rhs-search-bar__clear:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: calc(var(--rhs-border-focus-offset) * -1);
    }

    .rhs-search-bar__submit {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: var(--rhs-size-button-height-md);
      min-height: var(--rhs-size-button-height-sm);
      padding: 0 var(--rhs-space-md);
      border: 0;
      background-color: var(--rhs-color-action);
      color: var(--rhs-color-text-inverse);
      cursor: pointer;
    }

    .rhs-search-bar__submit:hover {
      background-color: var(--rhs-color-action-hover);
    }

    .rhs-search-bar__submit:active {
      background-color: var(--rhs-color-action-active);
    }

    .rhs-search-bar__submit:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: calc(var(--rhs-border-focus-offset) * -1);
    }

    .rhs-search-bar__icon {
      width: var(--rhs-size-icon-md);
      height: var(--rhs-size-icon-md);
      display: block;
    }
  `;

  private get validMaxlength(): number | undefined {
    if (this.maxlength === undefined || this.maxlength === null) return undefined;
    if (!Number.isInteger(this.maxlength) || this.maxlength <= 0) {
      warnDev(
        'rhs-search-bar',
        `Ongeldige waarde "${this.maxlength}" voor attribuut "maxlength". Gebruik een positief geheel getal.`
      );
      return undefined;
    }
    return this.maxlength;
  }

  private handleInput(event: Event): void {
    const input = event.currentTarget as HTMLInputElement;
    this.value = input.value;
  }

  private handleClear(): void {
    this.value = '';
    this.dispatchEvent(
      new CustomEvent('rhs-clear', {
        bubbles: true,
        composed: true,
      })
    );
    this.inputEl?.focus();
  }

  private handleSubmit(event: SubmitEvent): void {
    const action = (this.action ?? '').trim();
    if (!action) {
      event.preventDefault();
    }
    this.dispatchEvent(
      new CustomEvent('rhs-search', {
        bubbles: true,
        composed: true,
        detail: {
          value: this.value ?? '',
        },
      })
    );
  }

  override render() {
    const cleanLabel = (this.label ?? '').trim() || 'Zoeken op deze website';
    const cleanName = (this.name ?? '').trim() || 'q';
    const cleanAction = (this.action ?? '').trim();
    const currentValue = this.value ?? '';
    const maxLen = this.validMaxlength;
    const showClear = this.clearable && currentValue.length > 0;

    return html`
      <form
        part="form"
        class="rhs-search-bar"
        role="search"
        method="get"
        action=${cleanAction || nothing}
        @submit=${this.handleSubmit}
      >
        <label class="rhs-search-bar__label" for="rhs-search-input">${cleanLabel}</label>
        <input
          part="input"
          id="rhs-search-input"
          class="rhs-search-bar__input"
          type="search"
          name=${cleanName}
          .value=${currentValue}
          placeholder=${cleanLabel}
          maxlength=${maxLen ?? nothing}
          @input=${this.handleInput}
        />
        ${showClear
          ? html`
              <button
                type="button"
                class="rhs-search-bar__clear"
                aria-label="Zoekterm wissen"
                @click=${this.handleClear}
              >
                ${renderIconSvg('close', 'rhs-search-bar__icon')}
              </button>
            `
          : nothing}
        <button part="submit" type="submit" class="rhs-search-bar__submit" aria-label="Zoeken">
          ${renderIconSvg('search', 'rhs-search-bar__icon')}
        </button>
      </form>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-search-bar': RhsSearchBar;
  }
}
