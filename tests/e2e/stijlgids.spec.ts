import fs from 'node:fs';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = path.resolve('test-results/screenshots');

const BUTTON_STORIES = [
  'basis-knop-rhs-button--standaard',
  'basis-knop-rhs-button--alle-varianten',
  'basis-knop-rhs-button--alle-maten',
  'basis-knop-rhs-button--met-icoon-en-icon-only',
];

const TABLE_STORIES = [
  'inhoud-tabel-rhs-table--minimumloon-2027',
  'inhoud-tabel-rhs-table--prototype-generator',
  'inhoud-tabel-rhs-table--brede-tabel-scroll',
  'inhoud-tabel-rhs-table--zonder-kolomkoppen',
];

const FASE_1A_STORIES = [
  'basis-icoon-rhs-icon--standaard',
  'basis-icoon-rhs-icon--met-label',
  'basis-icoon-rhs-icon--alle-iconen',
  'basis-link-rhs-link--standaard',
  'basis-link-rhs-link--externe-link',
  'basis-link-rhs-link--alle-varianten',
  'basis-kop-rhs-heading--standaard',
  'basis-kop-rhs-heading--alle-niveaus',
  'basis-kop-rhs-heading--los-koppelen-niveau-en-opmaak',
  'basis-tekstblok-rhs-rich-text--standaard',
  'basis-tekstblok-rhs-rich-text--belangrijke-inleiding',
  'basis-metadata-rhs-meta-data--standaard',
  'basis-metadata-rhs-meta-data--nieuwsbericht',
];

const FASE_1B_STORIES = [
  'navigatie-linklijst-rhs-links-list--standaard',
  'navigatie-linklijst-rhs-links-list--twee-kolommen',
  'inhoud-accordeon-rhs-accordion--standaard',
  'inhoud-accordeon-rhs-accordion--enkel-item-open',
  'inhoud-afbeelding-rhs-image--standaard',
  'inhoud-afbeelding-rhs-image--volledige-breedte',
  'inhoud-download-rhs-download--standaard',
  'inhoud-melding-rhs-notification--standaard',
  'inhoud-melding-rhs-notification--alle-typen',
  'templates-inhoudspagina-minimumloon-fase-1--minimumloon-inhoudspagina',
];

const FASE_2A_STORIES = [
  'navigatie-header-met-logo-rhs-header--standaard',
  'navigatie-header-met-logo-rhs-header--met-ministerie',
  'navigatie-titelbalk-rhs-nav-bar--standaard',
  'navigatie-titelbalk-rhs-nav-bar--met-zoekbalk',
  'navigatie-kruimelpad-rhs-breadcrumbs--standaard',
  'navigatie-kruimelpad-rhs-breadcrumbs--directe-items',
  'navigatie-zoekveld-rhs-search-bar--standaard',
  'navigatie-zoekveld-rhs-search-bar--met-waarde-en-wisknop',
  'navigatie-terug-naar-boven-rhs-back-to-top--standaard',
  'navigatie-footer-rhs-footer--standaard',
];

const FASE_2B_STORIES = [
  'navigatie-menu-rhs-menu--standaard',
  'navigatie-menu-rhs-menu--prominent',
  'navigatie-gegroepeerde-linklijst-rhs-link-groups--standaard',
  'navigatie-gegroepeerde-linklijst-rhs-link-groups--twee-kolommen',
  'navigatie-zie-ook-rhs-related--standaard',
  'navigatie-paginering-rhs-pagination--standaard',
  'navigatie-paginering-rhs-pagination--eerste-pagina',
  'templates-themaoverzicht-werk-fase-2--themaoverzicht-werk',
];

const FASE_3A_STORIES = [
  'inhoud-kaart-rhs-card--standaard',
  'inhoud-kaart-rhs-card--gevuld',
  'inhoud-kaart-rhs-card--fotokaart',
  'inhoud-kaartenraster-rhs-card-grid--standaard',
  'inhoud-hero-rhs-hero--toptaken',
  'inhoud-hero-rhs-hero--attentieblok',
  'inhoud-tijdlijn-rhs-timeline--standaard',
  'inhoud-video-rhs-video--standaard',
  'navigatie-sociale-media-rhs-social-links--standaard',
  'templates-homepage-fase-3--homepage',
];

const FASE_3B_STORIES = [
  'formulieren-tekstveld-rhs-text-input--standaard',
  'formulieren-tekstveld-rhs-text-input--met-foutmelding',
  'formulieren-tekstvak-rhs-text-area--standaard',
  'formulieren-tekstvak-rhs-text-area--met-foutmelding',
  'formulieren-keuzerondjes-rhs-radio-group--standaard',
  'formulieren-keuzerondjes-rhs-radio-group--met-foutmelding',
  'formulieren-aankruisvakken-rhs-checkbox-group--standaard',
  'formulieren-aankruisvakken-rhs-checkbox-group--met-foutmelding',
  'formulieren-feedbackvraag-rhs-feedback--standaard',
  'templates-contactformulier-fase-3--contactformulier',
];

const FASE_4_STORIES = [
  'templates-onderwerp-minimumloon-fase-4--onderwerp-minimumloon',
  'templates-vraag-en-antwoord-fase-4--vraag-en-antwoord',
  'templates-a-tot-z-en-sitemap-fase-4--onderwerpen-a-tot-z',
  'templates-zoeken-en-lijsten-fase-4--nieuws-overzicht',
  'templates-nieuwsbericht-fase-4--nieuwsbericht',
  'templates-document-fase-4--document-pagina',
  'templates-organisatie-fase-4--organisatie-algemene-zaken',
  'templates-foto-overzicht-fase-4--foto-overzicht-bewindspersonen',
  'templates-agendapagina-ministerraad-fase-4--agenda-ministerraad',
];

test.describe('RHS Stijlgids & Componenten (WCAG 2.2 AA)', () => {
  test('bevat noindex meta-tag en zichtbare niet-officiële disclaimer', async ({ page }) => {
    await page.goto('/');
    const robotsManager = await page.locator('meta[name="robots"]').getAttribute('content');
    expect(robotsManager).toContain('noindex');

    await page.goto('/iframe.html?id=basis-knop-rhs-button--standaard&viewMode=story');
    const robotsPreview = await page.locator('meta[name="robots"]').getAttribute('content');
    expect(robotsPreview).toContain('noindex');
    await expect(page.locator('.rhs-disclaimer')).toContainText('Geen officiële Rijksoverheid-website');
  });

  for (const storyId of [
    ...BUTTON_STORIES,
    ...TABLE_STORIES,
    ...FASE_1A_STORIES,
    ...FASE_1B_STORIES,
    ...FASE_2A_STORIES,
    ...FASE_2B_STORIES,
    ...FASE_3A_STORIES,
    ...FASE_3B_STORIES,
    ...FASE_4_STORIES,
  ]) {
    test(`axe-core WCAG 2.2 AA zonder overtredingen: ${storyId}`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
      await page.waitForSelector('#storybook-root > *');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test('rhs-button reageert op alle attributen, toetsenbordfocus en 40/48/56px hoogtes', async ({ page }) => {
    await page.goto('/iframe.html?id=basis-knop-rhs-button--alle-maten&viewMode=story');
    await page.waitForSelector('rhs-button');

    const heights = await page.evaluate(() =>
      Array.from(document.querySelectorAll('rhs-button')).map((el) =>
        Math.round(el.shadowRoot!.querySelector('button')!.getBoundingClientRect().height)
      )
    );
    expect(heights).toEqual([40, 48, 56]);

    // Toetsenbordfocus op eerste knop
    await page.keyboard.press('Tab');
    const activeTag = await page.evaluate(() => document.activeElement?.tagName.toLowerCase());
    expect(activeTag).toBe('rhs-button');

    // Live attribuutwijziging via DOM
    await page.goto('/iframe.html?id=basis-knop-rhs-button--standaard&viewMode=story');
    await page.waitForSelector('rhs-button');
    const innerTagAfterHref = await page.evaluate(async () => {
      const btn = document.querySelector('rhs-button') as HTMLElement & {
        variant: string;
        size: string;
        icon: string;
        href: string;
        updateComplete: Promise<boolean>;
      };
      btn.variant = 'cta';
      btn.size = 'large';
      btn.icon = 'arrow-right';
      btn.href = 'https://www.rijksoverheid.nl';
      await btn.updateComplete;
      return btn.shadowRoot?.querySelector('a')?.tagName.toLowerCase();
    });
    expect(innerTagAfterHref).toBe('a');
  });

  test('rhs-table werkt op 320px zonder pagina-overflow; alleen tabel scrolt horizontaal', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/iframe.html?id=inhoud-tabel-rhs-table--brede-tabel-scroll&viewMode=story');
    await page.waitForSelector('rhs-table table');

    const metrics = await page.evaluate(() => {
      const docOverflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const scrollEl = document.querySelector('rhs-table') as HTMLElement;
      const tableOverflow = scrollEl.scrollWidth - scrollEl.clientWidth;
      return { docOverflow, tableOverflow };
    });

    expect(metrics.docOverflow).toBeLessThanOrEqual(1);
    expect(metrics.tableOverflow).toBeGreaterThan(0);
  });

  test('maakt responsive screenshots op 375px, 768px en 1280px', async ({ page }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    const viewports = [
      { name: '375', width: 375, height: 812 },
      { name: '768', width: 768, height: 900 },
      { name: '1280', width: 1280, height: 900 },
    ];
    const targets = [
      { slug: 'rhs-button', storyId: 'basis-knop-rhs-button--alle-varianten' },
      { slug: 'rhs-table-minimumloon', storyId: 'inhoud-tabel-rhs-table--minimumloon-2027' },
      { slug: 'rhs-table-breed', storyId: 'inhoud-tabel-rhs-table--brede-tabel-scroll' },
      { slug: 'rhs-heading', storyId: 'basis-kop-rhs-heading--alle-niveaus' },
      { slug: 'rhs-link', storyId: 'basis-link-rhs-link--alle-varianten' },
      { slug: 'rhs-rich-text', storyId: 'basis-tekstblok-rhs-rich-text--belangrijke-inleiding' },
      { slug: 'rhs-notification', storyId: 'inhoud-melding-rhs-notification--alle-typen' },
      { slug: 'rhs-header', storyId: 'navigatie-header-met-logo-rhs-header--met-ministerie' },
      { slug: 'rhs-footer', storyId: 'navigatie-footer-rhs-footer--standaard' },
      { slug: 'minimumloon-inhoudspagina', storyId: 'templates-inhoudspagina-minimumloon-fase-1--minimumloon-inhoudspagina' },
      { slug: 'themaoverzicht-werk', storyId: 'templates-themaoverzicht-werk-fase-2--themaoverzicht-werk' },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const target of targets) {
        await page.goto(`/iframe.html?id=${target.storyId}&viewMode=story`);
        await page.waitForSelector('#storybook-root > *');
        const outPath = path.join(SCREENSHOT_DIR, `${target.slug}-${vp.name}.png`);
        await page.screenshot({ path: outPath, fullPage: true });
        expect(fs.existsSync(outPath)).toBe(true);
      }
    }
  });
});
