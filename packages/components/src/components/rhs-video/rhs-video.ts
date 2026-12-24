import { LitElement, css, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

/**
 * `<rhs-video>` — Toegankelijke videospeler op basis van native `<video>` met ondertiteling, audiodescriptie en transcript.
 *
 * @element rhs-video
 * @slot transcript - Optioneel uitgeschreven transcript (alternatief voor het `transcript`-attribuut).
 * @csspart figure - De `<figure>`-container.
 * @csspart video - Het native `<video>`-element.
 */
@customElement('rhs-video')
export class RhsVideo extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--rhs-font-family-sans);
      color: var(--rhs-color-text);
    }

    .rhs-video {
      margin: var(--rhs-space-0);
      display: flex;
      flex-direction: column;
      gap: var(--rhs-space-sm);
    }

    .rhs-video__player {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      background-color: var(--rhs-color-brand);
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border);
    }

    .rhs-video__caption {
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-text);
    }

    .rhs-video__meta {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rhs-space-md);
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
    }

    .rhs-video__link {
      color: var(--rhs-color-action);
      text-decoration: underline;
      text-underline-offset: var(--rhs-space-2xs);
    }

    .rhs-video__link:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-video__transcript {
      border: var(--rhs-border-width-thin) solid var(--rhs-color-border-subtle);
      background-color: var(--rhs-color-surface-subtle);
      padding: var(--rhs-space-sm) var(--rhs-space-md);
    }

    .rhs-video__transcript summary {
      cursor: pointer;
      font-weight: var(--rhs-font-weight-semibold);
      color: var(--rhs-color-action);
    }

    .rhs-video__transcript summary:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }

    .rhs-video__transcript-body {
      margin-top: var(--rhs-space-sm);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
    }
  `;

  /** URL van het videobestand (bijv. MP4/WebM). */
  @property({ type: String })
  src = '';

  /** URL van de voorbeeldafbeelding (poster) vóór afspelen. */
  @property({ type: String })
  poster = '';

  /** Titel / bijschrift van de video. */
  @property({ type: String })
  override title = '';

  /** URL van het WebVTT-ondertitelingsbestand (`.vtt`). */
  @property({ type: String })
  captions = '';

  /** URL van een versie of bestand met audiodescriptie. */
  @property({ type: String, attribute: 'audio-description' })
  audioDescription = '';

  /** Uitgeschreven tekstalternatief / transcript voor slechthorenden. */
  @property({ type: String })
  transcript = '';

  @state()
  private hasSlottedTranscript = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.syncTranscriptSlot();
  }

  private syncTranscriptSlot = (): void => {
    this.hasSlottedTranscript = Boolean(this.querySelector('[slot="transcript"]'));
  };

  override render() {
    const cleanSrc = (this.src ?? '').trim();
    const cleanPoster = (this.poster ?? '').trim();
    const cleanTitle = (this.title ?? '').trim();
    const cleanCaptions = (this.captions ?? '').trim();
    const cleanAudioDesc = (this.audioDescription ?? '').trim();
    const cleanTranscript = (this.transcript ?? '').trim();
    const showTranscript = Boolean(cleanTranscript || this.hasSlottedTranscript);

    return html`
      <figure part="figure" class="rhs-video">
        <video
          part="video"
          class="rhs-video__player"
          controls
          preload="metadata"
          crossorigin=${cleanCaptions ? 'anonymous' : nothing}
          src=${cleanSrc || nothing}
          poster=${cleanPoster || nothing}
          aria-label=${cleanTitle || 'Video'}
        >
          ${cleanCaptions
            ? html`<track kind="captions" srclang="nl" label="Nederlands" src=${cleanCaptions} default />`
            : nothing}
        </video>
        ${cleanTitle ? html`<figcaption class="rhs-video__caption">${cleanTitle}</figcaption>` : nothing}
        ${cleanAudioDesc
          ? html`
              <div class="rhs-video__meta">
                <a class="rhs-video__link" href=${cleanAudioDesc}>
                  Video met audiodescriptie bekijken
                </a>
              </div>
            `
          : nothing}
        <details class="rhs-video__transcript" ?hidden=${!showTranscript}>
          <summary>Uitgeschreven tekst (transcript)</summary>
          <div class="rhs-video__transcript-body">
            ${cleanTranscript ? html`<p>${cleanTranscript}</p>` : nothing}
            <slot name="transcript" @slotchange=${this.syncTranscriptSlot}></slot>
          </div>
        </details>
      </figure>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-video': RhsVideo;
  }
}
