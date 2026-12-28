import type { Meta, StoryObj } from '@storybook/web-components';
import { html, render } from 'lit';
import '@rhs/components';

interface NewsItem {
  id: string;
  topic: 'werk' | 'economie' | 'zorg';
  title: string;
  date: string;
  summary: string;
}

const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'bericht-1',
    topic: 'werk',
    title: 'Wettelijk minimumuurloon stijgt per 1 januari 2027',
    date: '18 december 2026',
    summary: 'De nieuwe bedragen van het wettelijk minimumuurloon gaan per 1 januari 2027 in.',
  },
  {
    id: 'bericht-2',
    topic: 'werk',
    title: 'Extra ondersteuning voor werkgevers bij scholing',
    date: '12 december 2026',
    summary: 'Het kabinet maakt nieuwe middelen vrij voor om- en bijscholing op de arbeidsmarkt.',
  },
  {
    id: 'bericht-3',
    topic: 'economie',
    title: 'Kamerbrief over koopkrachtontwikkeling 2027',
    date: '4 december 2026',
    summary: 'Overzicht van de verwachte koopkrachteffecten voor werkenden en gepensioneerden.',
  },
  {
    id: 'bericht-4',
    topic: 'economie',
    title: 'Investeringsagenda innovatie en verduurzaming mkb',
    date: '28 november 2026',
    summary: 'Nieuwe regelingen helpen kleine en middelgrote ondernemingen verduurzamen.',
  },
  {
    id: 'bericht-5',
    topic: 'zorg',
    title: 'Overstappen van zorgverzekeraar tot en met 31 december',
    date: '20 november 2026',
    summary: 'Verzekerden kunnen het basispakket en aanvullende verzekeringen vergelijken en overstappen.',
  },
  {
    id: 'bericht-6',
    topic: 'zorg',
    title: 'Aanpak wachttijden in de geestelijke gezondheidszorg',
    date: '14 november 2026',
    summary: 'Regionale samenwerking tussen zorgaanbieders en gemeenten moet wachttijden verkorten.',
  },
];

const PAGE_SIZE = 2;

const meta: Meta = {
  title: 'Templates/Zoeken en lijsten (Fase 4)',
  parameters: { layout: 'fullscreen' },
};

export default meta;

export const NieuwsOverzicht: StoryObj = {
  name: 'Zoeken en lijsten — Nieuws',
  render: () => {
    const container = document.createElement('div');
    let selectedTopics = new Set<string>(['werk', 'economie', 'zorg']);
    let currentPage = 1;

    const update = (): void => {
      const filtered =
        selectedTopics.size === 0
          ? NEWS_ITEMS
          : NEWS_ITEMS.filter((item) => selectedTopics.has(item.topic));
      const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = 1;
      const start = (currentPage - 1) * PAGE_SIZE;
      const visible = filtered.slice(start, start + PAGE_SIZE);

      const onFilterChange = (e: CustomEvent<{ values: string[] }>): void => {
        selectedTopics = new Set(e.detail.values);
        currentPage = 1;
        update();
      };

      const onPageChange = (e: CustomEvent<{ page: number }>): void => {
        e.preventDefault();
        currentPage = e.detail.page;
        update();
        const heading = container.querySelector<HTMLElement>('#resultaten-kop');
        heading?.focus();
      };

      render(
        html`
          <div id="top" style="background: var(--rhs-color-surface);">
            <rhs-header
              organisation="Rijksoverheid"
              home-href="#top"
              skip-target="#hoofdinhoud"
            ></rhs-header>

            <rhs-nav-bar page-title="Nieuws" subtitle="Smal raster (768 px)">
              <rhs-search-bar
                action="https://www.rijksoverheid.nl/zoeken"
                name="trefwoord"
                label="Zoeken op Rijksoverheid.nl"
                clearable
              ></rhs-search-bar>
            </rhs-nav-bar>

            <main
              id="hoofdinhoud"
              tabindex="-1"
              style="max-width: var(--rhs-size-content-narrow); margin: 0 auto; padding: var(--rhs-space-lg) var(--rhs-space-md) var(--rhs-space-2xl); display: flex; flex-direction: column; gap: var(--rhs-space-lg);"
            >
              <rhs-breadcrumbs label="Kruimelpad">
                <ol>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#actueel">Actueel</a></li>
                  <li aria-current="page">Nieuws</li>
                </ol>
              </rhs-breadcrumbs>

              <rhs-heading level="1" appearance="1">Nieuws</rhs-heading>

              <rhs-search-bar
                action="https://www.rijksoverheid.nl/actueel/nieuws"
                name="trefwoord"
                label="Zoek in nieuwsberichten"
                value="minimumloon"
                clearable
              ></rhs-search-bar>

              <rhs-checkbox-group
                legend="Filter op onderwerp"
                name="onderwerp"
                @rhs-change=${onFilterChange}
              >
                <label>
                  <input type="checkbox" value="werk" ?checked=${selectedTopics.has('werk')} />
                  Werk en inkomen
                </label>
                <label>
                  <input type="checkbox" value="economie" ?checked=${selectedTopics.has('economie')} />
                  Economie
                </label>
                <label>
                  <input type="checkbox" value="zorg" ?checked=${selectedTopics.has('zorg')} />
                  Zorg en gezondheid
                </label>
              </rhs-checkbox-group>

              <section
                aria-labelledby="resultaten-kop"
                aria-live="polite"
                style="display: flex; flex-direction: column; gap: var(--rhs-space-md);"
              >
                <rhs-heading id="resultaten-kop" tabindex="-1" level="2" appearance="3">
                  ${filtered.length} resultaten gevonden (pagina ${currentPage} van ${totalPages})
                </rhs-heading>

                ${visible.map(
                  (item) => html`
                    <article
                      style="border-bottom: var(--rhs-border-width-thin) solid var(--rhs-color-border); padding-bottom: var(--rhs-space-md);"
                    >
                      <rhs-heading level="3" appearance="4">
                        <rhs-link href="#${item.id}">${item.title}</rhs-link>
                      </rhs-heading>
                      <rhs-meta-data type="Nieuwsbericht" date=${item.date}></rhs-meta-data>
                      <rhs-rich-text size="small">
                        <p>${item.summary}</p>
                      </rhs-rich-text>
                    </article>
                  `,
                )}
              </section>

              <rhs-pagination
                current=${currentPage}
                total=${totalPages}
                label="Paginering nieuwsberichten"
                href-template="#pagina-{page}"
                @rhs-page-change=${onPageChange}
              ></rhs-pagination>

              <div style="display: flex; justify-content: flex-end;">
                <rhs-back-to-top target="#top"></rhs-back-to-top>
              </div>
            </main>

            <rhs-footer payoff="De Rijksoverheid. Voor Nederland">
              <div>
                <h2>Service</h2>
                <ul>
                  <li><a href="#contact">Contact</a></li>
                  <li><a href="#rss">RSS</a></li>
                </ul>
              </div>
              <div>
                <h2>Over deze site</h2>
                <ul>
                  <li><a href="#toegankelijkheid">Toegankelijkheid</a></li>
                  <li><a href="#privacy">Privacy</a></li>
                </ul>
              </div>
            </rhs-footer>
          </div>
        `,
        container,
      );
    };

    update();
    return container;
  },
};
