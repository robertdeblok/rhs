import { LitElement, css, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

const STYLE_TAG_ID = 'rhs-checkbox-group-styles';

const LIGHT_DOM_CSS = `
  rhs-checkbox-group label {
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

  rhs-checkbox-group input[type='checkbox'] {
    width: var(--rhs-size-icon-md);
    height: var(--rhs-size-icon-md);
    margin: var(--rhs-space-0);
    accent-color: var(--rhs-color-action);
    flex: 0 0 auto;
    cursor: pointer;
  }

  rhs-checkbox-group input[type='checkbox']:focus-visible {
    outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
    outline-offset: var(--rhs-border-focus-offset);
  }
`;

let nextCheckboxGroupId = 0;

/**
 * `<rhs-checkbox-group>` — Groep aankruisvakken op basis van native `<fieldset>`, `<legend>` en `<input type="checkbox">`.
 *
 * @element rhs-checkbox-group
 * @slot - Plaats native `<label><input type="checkbox" value="..."> Tekst</label>`-opties.
 * @fires rhs-change - Vuurt bij aan- of uitvinken met `{ values: string[], name: string }`.
 */
@customElement('rhs-checkbox-group')
export class RhsCheckboxGroup extends LitElement {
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

    fieldset.rhs-checkbox-group--error {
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

    .rhs-checkbox-group__required {
      color: var(--rhs-color-text-muted);
      font-weight: var(--rhs-font-weight-regular);
      font-size: var(--rhs-font-size-sm);
    }

    .rhs-checkbox-group__error {
      margin: var(--rhs-space-0) var(--rhs-space-0) var(--rhs-space-xs);
      padding: var(--rhs-space-xs) var(--rhs-space-sm);
      background-color: var(--rhs-color-error-bg);
      color: var(--rhs-color-text);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      font-weight: var(--rhs-font-weight-semibold);
    }

    .rhs-checkbox-group__options {
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-xs);
    }
  `;

  private readonly uid = `rhs-checkbox-group-${++nextCheckboxGroupId}`;

  /** Vraag of kop boven de aankruisvakken (`<legend>`). */
  @property({ type: String })
  legend = '';

  /** Gedeelde veldnaam voor de aankruisvakken. */
  @property({ type: String })
  name = '';

  /** Foutmelding voor deze groep. */
  @property({ type: String })
  error = '';

  /** Markeert de groep als verplicht. */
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
    this.syncCheckboxes();
  }

  private ensureLightDomStyles(): void {
    if (typeof document === 'undefined' || document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = LIGHT_DOM_CSS;
    document.head.appendChild(styleEl);
  }

  private syncCheckboxes(): void {
    const boxes = Array.from(this.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
    const groupName = (this.name ?? '').trim();
    const hasError = Boolean((this.error ?? '').trim());

    for (const box of boxes) {
      if (groupName) {
        if (!box.hasAttribute('name') || box.dataset.rhsManagedName === 'true') {
          box.name = groupName;
          box.dataset.rhsManagedName = 'true';
        }
      } else if (box.dataset.rhsManagedName === 'true') {
        box.removeAttribute('name');
        delete box.dataset.rhsManagedName;
      }
      if (hasError) {
        box.setAttribute('aria-invalid', 'true');
      } else {
        box.removeAttribute('aria-invalid');
      }
    }
  }

  private handleLightDomChange = (event: Event): void => {
    const target = event.target as HTMLInputElement | null;
    if (!target || target.tagName.toLowerCase() !== 'input' || target.type !== 'checkbox') {
      return;
    }
    const values = Array.from(
      this.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked')
    ).map((box) => box.value);
    this.dispatchEvent(
      new CustomEvent('rhs-change', {
        bubbles: true,
        composed: true,
        detail: { values, name: (this.name ?? '').trim() },
      })
    );
  };

  override render() {
    const cleanError = (this.error ?? '').trim();
    return html`
      <fieldset
        class=${cleanError ? 'rhs-checkbox-group--error' : ''}
        aria-describedby=${cleanError ? `${this.uid}-error` : nothing}
      >
        <legend>
          ${this.legend}
          ${this.required
            ? html` <span class="rhs-checkbox-group__required">(verplicht)</span>`
            : nothing}
        </legend>
        ${cleanError
          ? html`<p id="${this.uid}-error" class="rhs-checkbox-group__error" role="alert">${cleanError}</p>`
          : nothing}
        <div class="rhs-checkbox-group__options">
          <slot @slotchange=${this.syncCheckboxes}></slot>
        </div>
      </fieldset>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-checkbox-group': RhsCheckboxGroup;
  }
}
