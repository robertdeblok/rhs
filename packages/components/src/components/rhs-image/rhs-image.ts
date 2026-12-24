import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { renderIconSvg } from '../../utils/icons.js';

/**
 * Afbeelding met optioneel onderschrift, bronvermelding (`credits`), volledige breedte en vergrootweergave in een native `<dialog>`.
 *
 * @summary Semantische afbeelding (`<figure>`/`<figcaption>`) met optionele vergroting.
 * @tag rhs-image
 * @csspart figure - Het onderliggende `<figure>`-element.
 * @csspart img - Het onderliggende `<img>`-element.
 */
@customElement('rhs-image')
export class RhsImage extends LitElement {
  static override styles = css`
    :host {
      display: block;
      max-width: var(--rhs-size-content-narrow);
    }

    :host([full-width]) {
      max-width: var(--rhs-size-content-wide);
    }

    :host([hidden]) {
      display: none;
    }

    .rhs-image__figure {
      margin: 0;
    }

    .rhs-image__frame {
      position: relative;
      background-color: var(--rhs-color-surface-subtle);
      overflow: hidden;
    }

    .rhs-image__img {
      display: block;
      width: 100%;
      height: auto;
    }

    .rhs-image__enlarge {
      position: absolute;
      right: var(--rhs-space-sm);
      bottom: var(--rhs-space-sm);
      display: inline-flex;
      align-items: center;
      gap: var(--rhs-space-xs);
      min-height: var(--rhs-size-button-sm);
      padding: 0 var(--rhs-space-md);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-surface);
      border-radius: var(--rhs-radius-none);
      background-color: var(--rhs-color-brand);
      color: var(--rhs-color-text-inverse);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-sm);
      font-weight: var(--rhs-font-weight-semibold);
      cursor: pointer;
    }

    .rhs-image__enlarge:hover {
      background-color: var(--rhs-color-brand-hover);
    }

    .rhs-image__enlarge:focus-visible,
    .rhs-image__close:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-image__icon {
      width: var(--rhs-size-icon-sm);
      height: var(--rhs-size-icon-sm);
      flex-shrink: 0;
    }

    .rhs-image__caption {
      margin-top: var(--rhs-space-sm);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-caption);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text-muted);
    }

    .rhs-image__credits {
      display: block;
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
      color: var(--rhs-color-text-muted);
      margin-top: var(--rhs-space-2xs);
    }

    .rhs-image__dialog {
      max-width: var(--rhs-size-content-wide);
      width: calc(100% - var(--rhs-space-xl));
      padding: var(--rhs-space-lg);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border);
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-text);
    }

    .rhs-image__dialog::backdrop {
      background-color: var(--rhs-color-backdrop);
    }

    .rhs-image__dialog-bar {
      display: flex;
      justify-content: flex-end;
      margin-bottom: var(--rhs-space-md);
    }

    .rhs-image__close {
      display: inline-flex;
      align-items: center;
      gap: var(--rhs-space-xs);
      min-height: var(--rhs-size-button-sm);
      padding: 0 var(--rhs-space-md);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-brand);
      background-color: var(--rhs-color-surface);
      color: var(--rhs-color-brand);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-sm);
      font-weight: var(--rhs-font-weight-semibold);
      cursor: pointer;
    }
  `;

  /**
   * URL of data-URI van de afbeelding.
   */
  @property({ type: String })
  src = '';

  /**
   * Alternatieve tekst voor schermlezers (leeg laten als de afbeelding puur decoratief is).
   */
  @property({ type: String })
  alt = '';

  /**
   * Optioneel zichtbaar onderschrift onder de afbeelding.
   */
  @property({ type: String })
  caption = '';

  /**
   * Optionele bronvermelding of fotografienaam.
   */
  @property({ type: String })
  credits = '';

  /**
   * Voegt een vergrootknop toe waarmee de afbeelding in een toegankelijk dialoogvenster opent.
   */
  @property({ type: Boolean, reflect: true })
  enlargeable = false;

  /**
   * Toont de afbeelding op de brede inhoudsbreedte (`1168px`) in plaats van smal (`768px`).
   */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  @query('dialog')
  private dialogEl?: HTMLDialogElement;

  @state()
  private dialogOpen = false;

  private openDialog(): void {
    this.dialogOpen = true;
    if (this.dialogEl && typeof this.dialogEl.showModal === 'function') {
      this.dialogEl.showModal();
    } else if (this.dialogEl) {
      this.dialogEl.setAttribute('open', '');
    }
  }

  private closeDialog(): void {
    this.dialogOpen = false;
    if (this.dialogEl && typeof this.dialogEl.close === 'function') {
      this.dialogEl.close();
    } else if (this.dialogEl) {
      this.dialogEl.removeAttribute('open');
    }
  }

  private handleDialogClose(): void {
    this.dialogOpen = false;
  }

  override render() {
    const cleanSrc = (this.src ?? '').trim();
    if (!cleanSrc) {
      return nothing;
    }
    const cleanAlt = this.alt ?? '';
    const cleanCaption = (this.caption ?? '').trim();
    const cleanCredits = (this.credits ?? '').trim();

    return html`
      <figure part="figure" class="rhs-image__figure">
        <div class="rhs-image__frame">
          <img part="img" class="rhs-image__img" src=${cleanSrc} alt=${cleanAlt} loading="lazy" />
          ${this.enlargeable
            ? html`
                <button
                  type="button"
                  class="rhs-image__enlarge"
                  aria-label="Vergroot afbeelding"
                  @click=${this.openDialog}
                >
                  ${renderIconSvg('search', 'rhs-image__icon')}
                  <span>Vergroot</span>
                </button>
              `
            : nothing}
        </div>
        ${cleanCaption || cleanCredits
          ? html`
              <figcaption class="rhs-image__caption">
                ${cleanCaption ? html`<span>${cleanCaption}</span>` : nothing}
                ${cleanCredits ? html`<span class="rhs-image__credits">Beeld: ${cleanCredits}</span>` : nothing}
              </figcaption>
            `
          : nothing}
      </figure>

      ${this.enlargeable
        ? html`
            <dialog
              class="rhs-image__dialog"
              aria-label="Vergrote afbeelding"
              @close=${this.handleDialogClose}
            >
              <div class="rhs-image__dialog-bar">
                <button type="button" class="rhs-image__close" @click=${this.closeDialog}>
                  ${renderIconSvg('close', 'rhs-image__icon')}
                  <span>Sluiten</span>
                </button>
              </div>
              ${this.dialogOpen
                ? html`<img class="rhs-image__img" src=${cleanSrc} alt=${cleanAlt} />`
                : nothing}
              ${cleanCaption || cleanCredits
                ? html`
                    <p class="rhs-image__caption">
                      ${cleanCaption}
                      ${cleanCredits ? html`<span class="rhs-image__credits">Beeld: ${cleanCredits}</span>` : nothing}
                    </p>
                  `
                : nothing}
            </dialog>
          `
        : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-image': RhsImage;
  }
}
