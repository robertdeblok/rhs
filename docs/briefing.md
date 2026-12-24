Briefing componentenbibliotheek Rijksoverheid.nl
23 Dec 2026 · @Robert
Opdracht
Bouw een componentenbibliotheek waarmee een ontwikkelaar de bouwstenen van Rijksoverheid.nl als HTML-tag aanroept, met een stijlgids die per tag alle attributen en een werkend voorbeeld toont. Uitgangspunt is de site zoals die op 23 december 2026 live stond.
De opdracht levert drie dingen op:
1.  Componenten: herbruikbare tags zoals <rhs-table> en <rhs-accordion>, met vaste attributen.
2.  Stijlgids: een website waarin je elk component bekijkt, de attributen aanpast en de code kopieert.
3.  Templates: voorbeeldpagina’s die uitsluitend uit deze componenten zijn opgebouwd.
Gebruikers: ontwikkelaars die de tags toepassen, en ontwerpers en redacteuren die in de stijlgids opzoeken wat er bestaat.
Buiten scope: een CMS-koppeling, het migreren van content, het namaken van de zoekmachine en onderdelen van andere sites op hetzelfde platform, zoals magazines.
Uitgangspunten
We bouwen web components: eigen HTML-tags die in elk framework en elk CMS werken. Dat past bij een omgeving waarin Rijksoverheid.nl op Next.js draait en overheid.nl op Drupal.
• Eerst hergebruiken, dan bouwen. De Rijkshuisstijl Community publiceert al web components op basis van NL Design System. Devin controleert per component of die voldoet. Zo ja, dan krijgt die een rhs- tag als dunne laag eromheen; zo nee, dan bouwt Devin zelf.
• De live site is de visuele referentie. Devin bouwt het uiterlijk en gedrag na, maar kopieert geen gecompileerde CSS of JavaScript van de site.
• Alle vormgeving loopt via design tokens. In componenten staan geen losse kleurcodes of pixelmaten.
• Native HTML is de basis. Een tabel is een echte <table>, een knop een echte <button>. Inhoud blijft leesbaar als JavaScript niet laadt.
Onderdeel	Keuze
Taal	TypeScript
Componenten	Lit
Stijlgids	Storybook, attributen automatisch uit de code via een Custom Elements Manifest
Tokens	JSON als bron, CSS-variabelen als uitvoer
Tests	Playwright met axe, plus visuele vergelijking
Repository	pnpm monorepo met packages/tokens, packages/components, packages/react en apps/stijlgids
Gebruik van alles de actuele stabiele versie en leg die vast in de lockfile.
Templates op de site
De scan van 61 pagina’s levert twaalf paginatypen op. Ze gebruiken twee rasters: breed (1168 px) voor overzichten en smal (768 px) voor leespagina’s.
Template	Raster	Kenmerkende componenten	Voorbeeld
Homepage	Breed	Hero met toptaken, themamenu, kaarten	Home
Themaoverzicht	Breed	Gegroepeerde linklijsten in kolommen	Werk
Onderwerp	Breed	Hero, subnavigatie, intro, kaarten	Minimumloon
Inhoudspagina	Smal	Intro, tekst, tabel, feedbackvraag	Bedragen minimumloon 2027
Vraag en antwoord	Smal	Tijdlijn, uitklappers, video’s	Overstappen zorgverzekeraar
A tot Z en sitemap	Breed	Letternavigatie, gegroepeerde linklijsten	Onderwerpen A-Z
Zoeken en lijsten	Smal	Zoekveld, filters, resultaten, paginering	Nieuws
Nieuwsbericht	Smal	Metadata, intro, tekst, gerelateerde links	Staatsbezoek Vietnam
Document	Smal	Downloadblok met metadata	Formulier reizen met minderjarige
Organisatie	Breed	Hoge hero, navigatie, kaarten, sociale media	Algemene Zaken
Foto-overzicht	Breed	Raster met fotokaarten	Bewindspersonen
Formulier	Smal	Velden, hulptekst, aankruisvakken	Contactformulier
Daarnaast is er een agendapagina met datum, locatie, melding en video (Ministerraad). Die bouwen we als variant van de inhoudspagina.
Componenten en attributen
De bibliotheek krijgt 36 tags; de componenten zijn op de site gevonden, de tagnamen en attributen zijn een voorstel. Gezien is het aantal van de 61 gescande pagina’s waarop het component in de HTML stond. De pagina’s zijn met de hand gekozen, dus lees dit als indicatie. Fase verwijst naar de planning verderop.
Basis
Component	Tag	Attributen	Gezien	Fase
Knop	rhs-button	variant (default, cta, ghost, link, white, gray), size (small, medium, large), icon, icon-position (start, end), icon-only, href, type, disabled	61	0
Link	rhs-link	href, external, icon	26	1
Icoon	rhs-icon	name, label (leeg is decoratief)	61	1
Kop	rhs-heading	level (1 t/m 6), appearance	61	1
Tekstblok	rhs-rich-text	size (small, default, large), variant (default, important)	38 of meer	1
Metadata	rhs-meta-data	type, date, format, size	47	1
Navigatie en paginakader
Component	Tag	Attributen	Gezien	Fase
Header met logo	rhs-header	organisation, sub-organisation, home-href, skip-target	61	2
Titelbalk	rhs-nav-bar	page-title, subtitle	61	2
Kruimelpad	rhs-breadcrumbs	label; items als links in de tag	60	2
Zoekveld	rhs-search-bar	action, name, label, value, maxlength, clearable	60	2
Menu	rhs-menu en rhs-menu-item	prominent; per item href, title, description, icon, current	13	2
Linklijst	rhs-links-list	heading, heading-level, columns	61	1
Gegroepeerde linklijst	rhs-link-groups	columns, heading-level	5	2
Zie ook	rhs-related	heading, heading-level	47	2
Paginering	rhs-pagination	current, total, label, href-template	2 lijsten	2
Sociale media	rhs-social-links	heading; per link network, href	5	3
Terug naar boven	rhs-back-to-top	target, label	61	2
Footer	rhs-footer	payoff; kolommen als inhoud	61	2
Inhoud
Component	Tag	Attributen	Gezien	Fase
Tabel	rhs-table	rows, columns, caption, row-headers, no-column-headers, numeric-columns	3	0
Uitklapper	rhs-accordion en rhs-accordion-item	heading, heading-level, single; per item title, open	9	1
Tijdlijn	rhs-timeline en rhs-timeline-item	title, introduction, toggle-all; per item title, subtitle, open	1	3
Kaart	rhs-card	variant (default, solid, photo), href, title, image, image-alt, credits, date, external	17	3
Kaartenraster	rhs-card-grid	column-width (small, medium, large)	17	3
Hero	rhs-hero	height (low, high), image, image-alt, credits, block (top-tasks, text, attention)	15	3
Afbeelding	rhs-image	src, alt, caption, credits, enlargeable, full-width	2	1
Video	rhs-video	src, poster, title, captions, audio-description, transcript	4	3
Download	rhs-download	href, title, type, date, format, size, pages	1	1
Melding	rhs-notification	type (information, confirmation, warning, error), heading	1	1
Formulieren
Component	Tag	Attributen	Gezien	Fase
Tekstveld	rhs-text-input	label, name, type, value, help-text, error, required, autocomplete, maxlength	60	3
Tekstvak	rhs-text-area	label, name, rows, help-text, error, required, maxlength	1	3
Keuzerondjes	rhs-radio-group	legend, name, value, error, required	22	3
Aankruisvakken	rhs-checkbox-group	legend, name, error, required	1	3
Feedbackvraag	rhs-feedback	question, yes-label, no-label, confirmation	22	3
Later, na akkoord
De stylesheet van het platform bevat ook componenten die in de scan niet in beeld kwamen of alleen in zoeklijsten: keuzelijst, datumkiezer, bestandsupload, foutsamenvatting, voortgangsbalk, pop-up, filterpaneel, fotogalerij, slider, audiospeler, ankernavigatie, grafiek en kaart met locaties. Devin bouwt deze niet zonder nieuwe opdracht.
Zo roept een ontwikkelaar een component aan
Een tag heeft de vorm <rhs-table rows="2" columns="2">. De schrijfwijze <RHS_table rows:2> werkt niet in een browser: eigen HTML-tags zijn kleine letters met minstens één koppelteken, en attributen krijgen een isgelijkteken en aanhalingstekens.
Afspraken voor alle tags
• Tags beginnen met rhs-; tag- en attribuutnamen zijn Engels, documentatie is Nederlands.
• Hetzelfde begrip heet overal hetzelfde: variant, size, heading-level, open, external.
• Een aan/uit-attribuut staat er wel of niet: <rhs-accordion-item open>.
• Lange inhoud staat tussen de tags, niet in een attribuut.
• Een ongeldige waarde valt terug op de standaard en geeft tijdens ontwikkeling een waarschuwing in de console.
• Gebeurtenissen heten rhs- plus de actie, bijvoorbeeld rhs-toggle.
• Zichtbare standaardteksten zijn Nederlands en per attribuut te vervangen.
Uitgewerkt voorbeeld: de tabel
De tabel kent twee vormen. Met rows en columns maak je snel een leeg raster, bedoeld voor prototypes:
<rhs-table rows="2" columns="2" caption="Voorbeeldtabel"></rhs-table>
Voor echte inhoud zet je een gewone HTML-tabel in de tag. Het component voegt vormgeving en horizontaal scrollen toe:
<rhs-table row-headers numeric-columns="2">
  <table>
    <caption>Minimumloon per uur naar leeftijd</caption>
    <thead>
      <tr><th scope="col">Leeftijd</th><th scope="col">Per uur</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">21 jaar en ouder</th><td>€ 15,29</td></tr>
      <tr><th scope="row">20 jaar</th><td>€ 13,38</td></tr>
    </tbody>
  </table>
</rhs-table>
Attribuut	Type	Standaard	Werking
rows	getal	geen	Aantal lege rijen onder de kopregel; genegeerd als er een <table> in de tag staat
columns	getal	geen	Aantal lege kolommen; genegeerd als er een <table> in de tag staat
caption	tekst	geen	Bijschrift boven de tabel; verplicht zonder eigen <caption>
no-column-headers	aan/uit	uit	Zet de kopregel uit; standaard is de eerste rij een kopregel
row-headers	aan/uit	uit	Eerste kolom krijgt de opmaak van een rijkop
numeric-columns	tekst	geen	Kolomnummers die rechts uitlijnen, bijvoorbeeld 2,3
Is de tabel breder dan het scherm, dan scrolt alleen de tabel en verschijnt een veeghint, net als op de site.
Andere voorbeelden
<rhs-button variant="cta" size="large" icon="external-link" href="https://example.nl">
  Start de aanvraag
</rhs-button>

<rhs-accordion heading="Meer informatie" heading-level="2">
  <rhs-accordion-item title="Welke polissen zijn er?" open>
    <p>Er zijn 3 soorten polissen.</p>
  </rhs-accordion-item>
</rhs-accordion>

<rhs-notification type="warning" heading="Let op">
  <p>Deze regeling verandert per 1 januari.</p>
</rhs-notification>
React-ontwikkelaars gebruiken dezelfde componenten uit packages/react, bijvoorbeeld <RhsTable rows={2} columns={2} />.
Stijlgids
De stijlgids is de plek waar een ontwikkelaar zonder uitleg van anderen het juiste component vindt en toepast. Elke componentpagina heeft dezelfde opbouw:
1.  Naam, tag en één zin over waar het component voor dient.
2.  Werkend voorbeeld met knoppen en velden om attributen live te wijzigen.
3.  Code die meebeweegt met de gekozen attributen, met een kopieerknop, voor HTML en React.
4.  Attributentabel met naam, type, toegestane waarden, standaardwaarde, verplicht of niet, en uitleg.
5.  Alle varianten naast elkaar, inclusief hover, focus, fout en uitgeschakeld.
6.  Wanneer wel en wanneer niet gebruiken, met een alternatief.
7.  Toegankelijkheid: toetsenbordbediening en wat een schermlezer voorleest.
8.  Herkomst: link naar de pagina op Rijksoverheid.nl en of het component hergebruikt of zelf gebouwd is.
De attributentabel komt automatisch uit de code, zodat documentatie en component niet uit elkaar lopen.
Het menu van de stijlgids volgt deze indeling: Aan de slag, Vormgeving, Basis, Navigatie, Inhoud, Formulieren, Templates. De gids is doorzoekbaar op Nederlandse naam en op tag, dus zowel “uitklapper” als rhs-accordion.
De stijlgids zelf krijgt het uiterlijk van Rijksoverheid.nl. Zet op elke pagina zichtbaar “Stijlgids, geen officiële informatie van de Rijksoverheid” en houd de gids buiten zoekmachines, zodat niemand hem voor de echte site aanziet.
Vormgeving
Deze waarden zijn op 23 december 2026 uitgelezen op Rijksoverheid.nl, dat het thema “logoblauw” gebruikt. Ze vormen de startset voor de tokens.
Token	Waarde	Gebruik
--rhs-color-brand	#154273	Titelbalk, footer, koppen, gevulde kaart
--rhs-color-link	#007bc7	Links in tekst
--rhs-color-action	#01689b	Knoppen, uitklappers
--rhs-color-cta	#39870c	Belangrijkste actie
--rhs-color-cta-alt	#ffb612	Alternatieve actie, donkere tekst
--rhs-color-text	#0f172a	Lopende tekst
--rhs-color-surface	#f1f5f9	Lichte vlakken en tabelcellen
--rhs-color-table-header	#e2e8f0	Kopregel en rijkop in tabellen
--rhs-color-field-border	#64748b	Rand van invoervelden
--rhs-color-error	#d52b1e	Fout; achtergrond is 15% hiervan met wit
--rhs-color-visited	#884488	Bezochte link
Maat	Waarde
Knophoogte	40, 48 en 56 px
Afronding	8 px op kaarten, 40 px op één hoek van titelbalk en footer, 0 op knoppen en velden
Paginatitel	40/45 px, gewicht 600
Kop 2	32/37 px, gewicht 600
Tabel en bijschrift	16 px, celruimte 12 px
Breekpunten	576, 768, 992 en 1200 px
Contentbreedte	768 px smal, 1168 px breed
Tekst schaalt op de site mee met de schermbreedte; de lettermaten hierboven zijn gemeten in een venster van ongeveer 1200 px.
Lettertype: de site gebruikt RijksSans. Dat lettertype is niet open source en vraagt toestemming. Devin zet het niet in de repository, maar bouwt met Calibri, Verdana, Arial, sans-serif en één token waarmee RijksSans later aangaat. Hetzelfde geldt voor het rijkslogo: gebruik een neutraal vlak tot het officiële bestand is aangeleverd.
Let op contrast: linkblauw #007bc7 haalt op wit 4,5:1, maar op het lichte vlak #f1f5f9 ongeveer 4,1:1. Dat is te weinig voor gewone tekst. Gebruik daar #01689b.
Kwaliteitseisen
Een component is pas klaar als het aan al deze punten voldoet:
[ ] Voldoet aan WCAG 2.2 niveau AA; axe meldt geen fouten in alle varianten.
[ ] Volledig te bedienen met het toetsenbord, met een zichtbare focusrand.
[ ] Bruikbaar bij 320 px breed en bij 200% zoom, zonder dat de pagina horizontaal scrolt.
[ ] Koppen hebben een instelbaar niveau, zodat de koppenstructuur van de pagina klopt.
[ ] Links naar andere sites hebben een icoon en de toevoeging “(externe website)” voor schermlezers, zoals nu op de site.
[ ] Elk attribuut heeft een test; ongeldige waarden zijn meegenomen.
[ ] Er zijn schermafbeeldingen op 375, 768 en 1280 px, naast het origineel gelegd.
[ ] De stijlgidspagina bevat alle acht onderdelen.
[ ] Geen losse kleurcodes of maten buiten packages/tokens.
[ ] Build, lint en tests slagen in de CI.
Automatische tests vinden niet alle toegankelijkheidsproblemen. Plan daarom na fase 3 een handmatige controle met een schermlezer door een specialist.
Fasering
Laat Devin per fase werken en stop na elke fase voor beoordeling. Devin adviseert zelf om groot werk te splitsen in controleerbare deeltaken, met één sessie per deeltaak. Vanaf fase 1 is een sessie daarom een groep van drie tot vijf componenten.
Fase	Inhoud	Klaar als
0. Fundament	Repository, tokens, stijlgids, CI, hergebruikanalyse, rhs-button en rhs-table als proef	Beide componenten voldoen aan alle kwaliteitseisen en de analyse dekt alle 36 tags
1. Basis en inhoud	Link, icoon, kop, tekstblok, metadata, linklijst, uitklapper, afbeelding, download, melding	De inhoudspagina over het minimumloon is na te bouwen, zonder paginakader en feedbackvraag
2. Navigatie en kader	Header, titelbalk, kruimelpad, zoekveld, menu, link- en gerelateerde lijsten, paginering, footer	Een themaoverzicht is volledig na te bouwen
3. Beeld en formulieren	Kaarten, hero, tijdlijn, video, sociale media, formuliervelden, feedbackvraag	Homepage en contactformulier zijn na te bouwen
4. Templates	De twaalf templates, React-pakket, handleiding “Aan de slag”	Een ontwikkelaar die het project niet kent, bouwt met alleen de stijlgids een pagina na
Na fase 0 is het belangrijkste beslismoment: kloppen de schrijfwijze van de tags, het uiterlijk en de opbouw van de stijlgids? Daarna wordt aanpassen duur, omdat alle componenten hetzelfde patroon volgen.
Prompts voor Devin
Exporteer deze briefing als Markdown, zet haar als docs/briefing.md in een lege repository en start met de eerste prompt.
Sessie 1: fundament
Lees docs/briefing.md volledig. Voer alleen fase 0 uit.

Maak:
1. Een pnpm monorepo met packages/tokens, packages/components,
   packages/react en apps/stijlgids.
2. De design tokens uit het hoofdstuk Vormgeving, als JSON met
   CSS-variabelen als uitvoer.
3. Een Storybook-stijlgids waarin de attributentabel automatisch uit
   het Custom Elements Manifest komt.
4. rhs-button en rhs-table, volgens de afspraken en de attributentabel
   in de briefing.
5. docs/hergebruik.md: per tag uit de briefing of een component van
   Rijkshuisstijl Community of NL Design System voldoet, met pakketnaam,
   versie, licentie en advies (hergebruiken of bouwen).
6. AGENTS.md met de opdrachten voor installeren, starten, testen en
   bouwen, plus de naamgevingsafspraken.
7. CI met build, lint, unit tests, Playwright en axe.

Grenzen:
- Kopieer geen CSS, JavaScript, lettertypen, foto's of logo's van
  rijksoverheid.nl. Gebruik de site alleen als visuele referentie.
- Bouw geen andere componenten dan rhs-button en rhs-table.
- Documentatie in het Nederlands, code en attributen in het Engels.

Controleer voordat je de pull request opent:
- Alle punten onder Kwaliteitseisen voor beide componenten.
- Start de stijlgids, wijzig elk attribuut en maak schermafbeeldingen
  op 375, 768 en 1280 px. Voeg die toe aan de pull request.
- Leg rhs-table naast de tabel op de pagina Bedragen minimumloon 2027
  en beschrijf de verschillen.

Stop daarna. Noem open vragen en aannames in de pull request.
Vervolgsessies: per groep componenten
Lees AGENTS.md, docs/briefing.md en docs/hergebruik.md.
Bouw uit fase [nummer] alleen deze componenten: [drie tot vijf tags].
Volg exact het patroon van rhs-table: code, tests, stijlgidspagina.
Bekijk per component eerst de voorbeeldpagina in de briefing op 375 en
1280 px, inclusief hover, focus en geopende toestand.
Wil je afwijken van de attributen in de briefing, leg dat dan uit in de
pull request en pas de briefing niet zelf aan.
Controleer alle punten onder Kwaliteitseisen en stop daarna.
