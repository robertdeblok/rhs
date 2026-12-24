import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

/**
 * `<rhs-feedback>` — Paginafeedbackvraag ("Helpt deze informatie u verder? Ja / Nee") met bevestigingsmelding.
 *
 * @element rhs-feedback
 * @fires rhs-feedback - Vuurt bij keuze met `{ answer: 'yes' | 'no' }`.
 */
@customElement('rhs-feedback')
export class RhsFeedback extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    .rhs-feedback {
      padding: var(--rhs-space-xl);
      background-color: var(--rhs-color-surface-subtle);
      border-top: var(--rhs-border-width-medium) solid var(--rhs-color-brand);
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-md);
    }

    .rhs-feedback__question {
      margin: var(--rhs-space-0);
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-brand);
    }

    .rhs-feedback__actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rhs-space-sm);
    }

    .rhs-feedback__button {
      appearance: none;
      min-height: var(--rhs-size-button-height-sm);
      padding: var(--rhs-space-xs) var(--rhs-space-xl);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-action);
      border: var(--rhs-border-width-medium) solid var(--rhs-color-action);
      border-radius: var(--rhs-radius-none);
      cursor: pointer;
    }

    .rhs-feedback__button:hover {
      background-color: var(--rhs-color-action);
      color: var(--rhs-color-text-inverse);
    }

    .rhs-feedback__button:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-feedback__confirmation {
      margin: var(--rhs-space-0);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text);
    }
  `;

  /** De feedbackvraag boven de knoppen. */
  @property({ type: String })
  question = 'Helpt deze informatie u verder?';

  /** Tekst op de positieve knop. */
  @property({ type: String, attribute: 'yes-label' })
  yesLabel = 'Ja';

  /** Tekst op de negatieve knop. */
  @property({ type: String, attribute: 'no-label' })
  noLabel = 'Nee';

  /** Bevestigingsmelding na het kiezen van een antwoord. */
  @property({ type: String })
  confirmation = 'Bedankt voor uw feedback.';

  @state()
  private submitted: 'yes' | 'no' | null = null;

  private async handleAnswer(answer: 'yes' | 'no'): Promise<void> {
    this.submitted = answer;
    this.dispatchEvent(
      new CustomEvent('rhs-feedback', {
        bubbles: true,
        composed: true,
        detail: { answer },
      })
    );
    await this.updateComplete;
    this.shadowRoot?.querySelector<HTMLElement>('.rhs-feedback__confirmation')?.focus();
  }

  override render() {
    const q = (this.question ?? '').trim() || 'Helpt deze informatie u verder?';
    const yes = (this.yesLabel ?? '').trim() || 'Ja';
    const no = (this.noLabel ?? '').trim() || 'Nee';
    const confirmText = (this.confirmation ?? '').trim() || 'Bedankt voor uw feedback.';

    return html`
      <section class="rhs-feedback" aria-label=${q}>
        <p class="rhs-feedback__question">${q}</p>
        ${this.submitted
          ? html`<p class="rhs-feedback__confirmation" role="status" tabindex="-1">${confirmText}</p>`
          : html`
              <div class="rhs-feedback__actions">
                <button
                  type="button"
                  class="rhs-feedback__button"
                  @click=${() => this.handleAnswer('yes')}
                >
                  ${yes}
                </button>
                <button
                  type="button"
                  class="rhs-feedback__button"
                  @click=${() => this.handleAnswer('no')}
                >
                  ${no}
                </button>
              </div>
            `}
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-feedback': RhsFeedback;
  }
}
