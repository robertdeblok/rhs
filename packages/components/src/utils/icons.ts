import { svg, type TemplateResult } from 'lit';

export const RHS_ICONS = [
  'arrow-right',
  'arrow-left',
  'arrow-up',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'external',
  'external-link',
  'download',
  'search',
  'close',
  'check',
  'info',
  'warning',
  'menu',
] as const;

export type RhsIconName = (typeof RHS_ICONS)[number];

const EXTERNAL_PATH = svg`<path d="M14 5h5v5m0-5L10 14M19 14v5H5V5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

const ICON_PATHS: Record<RhsIconName, TemplateResult> = {
  'arrow-right': svg`<path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  'arrow-left': svg`<path d="M19 12H5m6 6-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  'arrow-up': svg`<path d="M12 19V5m-6 6 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  'chevron-down': svg`<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  'chevron-left': svg`<path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  'chevron-right': svg`<path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  external: EXTERNAL_PATH,
  'external-link': EXTERNAL_PATH,
  download: svg`<path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  search: svg`<circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4.35-4.35" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  close: svg`<path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  check: svg`<path d="m5 13 4 4L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  info: svg`<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v5m0-8h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  warning: svg`<path d="M12 4 3 19h18L12 4zm0 6v4m0 3h.01" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  menu: svg`<path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
};

export function isKnownIcon(name: string): name is RhsIconName {
  return Object.prototype.hasOwnProperty.call(ICON_PATHS, name);
}

export function renderIconSvg(name: RhsIconName, className = 'rhs-button__icon'): TemplateResult {
  return svg`<svg class=${className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
}

export function renderLabeledIconSvg(
  name: RhsIconName,
  label: string,
  className = 'rhs-icon__svg'
): TemplateResult {
  if (label) {
    return svg`<svg part="icon" class=${className} viewBox="0 0 24 24" role="img" aria-label=${label} focusable="false">${ICON_PATHS[name]}</svg>`;
  }
  return svg`<svg part="icon" class=${className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
}
