import { LitElement, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { validateEnum } from '../../utils/warn.js';

const STYLE_TAG_ID = 'rhs-rich-text-styles';

export const RHS_RICH_TEXT_SIZES = ['small', 'default', 'large'] as const;
export type RhsRichTextSize = (typeof RHS_RICH_TEXT_SIZES)[number];

export const RHS_RICH_TEXT_VARIANTS = ['default', 'important'] as const;
export type RhsRichTextVariant = (typeof RHS_RICH_TEXT_VARIANTS)[number];

/**
 * Tekstblok voor opgemaakte lopende tekst (`<p>`, `<ul>`, `<ol>`, `<a>`, `<strong>`).
 * Houdt de HTML in de Light DOM zodat inhoud ook zonder JavaScript leesbaar blijft.
 *
 * @summary Tekstblok met instelbare tekstgrootte (`small`, `default`, `large`) en nadrukvariant (`important`).
 * @tag rhs-rich-text
 * @slot - Semantische HTML-inhoud zoals alinea's, lijsten en links.
 */
@customElement('rhs-rich-text')
export class RhsRichText extends LitElement {
  static override styles = css`
    rhs-rich-text {
      display: block;
      max-width: var(--rhs-size-content-narrow);
      font-family: var(--rhs-font-family-sans);
      font-size: var(--rhs-font-size-base);
      line-height: var(--rhs-font-line-height-base);
      color: var(--rhs-color-text);
    }

    rhs-rich-text[hidden] {
      display: none;
    }

    rhs-rich-text[data-size='small'] {
      font-size: var(--rhs-font-size-sm);
      line-height: var(--rhs-font-line-height-sm);
    }

    rhs-rich-text[data-size='large'] {
      font-size: var(--rhs-font-size-lg);
      line-height: var(--rhs-font-line-height-lg);
    }

    rhs-rich-text[data-variant='important'] {
      background-color: var(--rhs-color-surface-subtle);
      border-left: var(--rhs-border-width-accent) solid var(--rhs-color-brand);
      padding: var(--rhs-space-lg);
    }

    rhs-rich-text p {
      margin: 0 0 var(--rhs-space-md) 0;
    }

    rhs-rich-text p:last-child,
    rhs-rich-text ul:last-child,
    rhs-rich-text ol:last-child {
      margin-bottom: 0;
    }

    rhs-rich-text ul,
    rhs-rich-text ol {
      margin: 0 0 var(--rhs-space-md) 0;
      padding-left: var(--rhs-space-xl);
    }

    rhs-rich-text li {
      margin-bottom: var(--rhs-space-xs);
    }

    rhs-rich-text a {
      color: var(--rhs-color-action);
      text-decoration: underline;
    }

    rhs-rich-text a:hover {
      color: var(--rhs-color-brand);
    }

    rhs-rich-text a:visited {
      color: var(--rhs-color-visited);
    }

    rhs-rich-text a:focus-visible {
      outline: var(--rhs-border-width-focus) solid var(--rhs-color-focus);
      outline-offset: var(--rhs-border-focus-offset);
    }
  `;

  /**
   * Tekstgrootte van het blok (`small`, `default`, `large`).
   */
  @property({ type: String, reflect: true })
  size: RhsRichTextSize = 'default';

  /**
   * Visuele variant (`default` of `important` voor uitgelichte inleiding/kader).
   */
  @property({ type: String, reflect: true })
  variant: RhsRichTextVariant = 'default';

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.ensureGlobalStyles();
    this.syncDataAttributes();
  }

  protected override updated(): void {
    this.syncDataAttributes();
  }

  private ensureGlobalStyles(): void {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = RhsRichText.styles.cssText;
    document.head.appendChild(styleEl);
  }

  private syncDataAttributes(): void {
    const resolvedSize = validateEnum(
      'rhs-rich-text',
      'size',
      this.size,
      RHS_RICH_TEXT_SIZES,
      'default'
    );
    const resolvedVariant = validateEnum(
      'rhs-rich-text',
      'variant',
      this.variant,
      RHS_RICH_TEXT_VARIANTS,
      'default'
    );
    this.dataset.size = resolvedSize;
    this.dataset.variant = resolvedVariant;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-rich-text': RhsRichText;
  }
}
