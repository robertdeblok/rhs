import { LitElement, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { warnDev } from '../../utils/warn.js';

const STYLE_TAG_ID = 'rhs-link-groups-styles';

/**
 * Gegroepeerde linklijst in 1, 2 of 3 responsieve kolommen voor thema- en A-Z-overzichten.
 * Houdt onderliggende `<rhs-links-list>`- of `<section>`-groepen in de Light DOM.
 *
 * @summary Gegroepeerde linklijsten in kolommen.
 * @tag rhs-link-groups
 * @slot - Meerdere `<rhs-links-list>`- of `<section>`-elementen.
 */
@customElement('rhs-link-groups')
export class RhsLinkGroups extends LitElement {
  static override styles = css`
    rhs-link-groups {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--rhs-space-xl);
      font-family: var(--rhs-font-family-sans);
    }

    rhs-link-groups[hidden] {
      display: none;
    }

    @media (min-width: 48rem) {
      rhs-link-groups[data-columns='2'],
      rhs-link-groups[data-columns='3'] {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (min-width: 62rem) {
      rhs-link-groups[data-columns='3'] {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }
  `;

  /** Aantal kolommen op brede schermen (`1`, `2` of `3`, standaard `3`). */
  @property({ type: Number, reflect: true })
  columns = 3;

  /** Kopniveau (`2` t/m `6`, standaard `2`) doorgegeven aan kind-`<rhs-links-list>` zonder eigen `heading-level`. */
  @property({ type: Number, attribute: 'heading-level' })
  headingLevel = 2;

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.ensureGlobalStyles();
    this.syncGroups();
  }

  protected override updated(): void {
    this.syncGroups();
  }

  private ensureGlobalStyles(): void {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_TAG_ID)) return;
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_TAG_ID;
    styleEl.textContent = RhsLinkGroups.styles.cssText;
    document.head.appendChild(styleEl);
  }

  private get resolvedColumns(): number {
    const cols = Number(this.columns);
    if (cols === 1 || cols === 2 || cols === 3) {
      return cols;
    }
    warnDev(
      'rhs-link-groups',
      `Ongeldige waarde "${this.columns}" voor attribuut "columns". Toegestaan: 1, 2 of 3. Valt terug op 3.`
    );
    return 3;
  }

  private get resolvedHeadingLevel(): number {
    const lvl = Number(this.headingLevel);
    if (Number.isInteger(lvl) && lvl >= 2 && lvl <= 6) {
      return lvl;
    }
    warnDev(
      'rhs-link-groups',
      `Ongeldige waarde "${this.headingLevel}" voor attribuut "heading-level". Toegestaan: 2 t/m 6. Valt terug op 2.`
    );
    return 2;
  }

  private syncGroups(): void {
    this.dataset.columns = String(this.resolvedColumns);
    const level = this.resolvedHeadingLevel;

    for (const child of Array.from(this.children)) {
      if (
        child.tagName.toLowerCase() === 'rhs-links-list' &&
        (!child.hasAttribute('heading-level') ||
          child.hasAttribute('data-rhs-inherited-heading-level'))
      ) {
        child.setAttribute('data-rhs-inherited-heading-level', 'true');
        child.setAttribute('heading-level', String(level));
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'rhs-link-groups': RhsLinkGroups;
  }
}
