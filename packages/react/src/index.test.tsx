import { describe, expect, it } from 'vitest';
import {
  RhsAccordion,
  RhsAccordionItem,
  RhsBackToTop,
  RhsBreadcrumbs,
  RhsButton,
  RhsDownload,
  RhsFooter,
  RhsHeader,
  RhsHeading,
  RhsIcon,
  RhsImage,
  RhsLink,
  RhsLinkGroups,
  RhsLinksList,
  RhsMenu,
  RhsMenuItem,
  RhsMetaData,
  RhsNavBar,
  RhsNotification,
  RhsPagination,
  RhsRelated,
  RhsRichText,
  RhsSearchBar,
  RhsTable,
} from './index.js';

describe('@rhs/react', () => {
  it('exporteert alle Fase 0, Fase 1 en Fase 2 React-wrappers', () => {
    expect(RhsButton).toBeDefined();
    expect(RhsTable).toBeDefined();
    expect(RhsIcon).toBeDefined();
    expect(RhsLink).toBeDefined();
    expect(RhsHeading).toBeDefined();
    expect(RhsRichText).toBeDefined();
    expect(RhsMetaData).toBeDefined();
    expect(RhsLinksList).toBeDefined();
    expect(RhsAccordion).toBeDefined();
    expect(RhsAccordionItem).toBeDefined();
    expect(RhsImage).toBeDefined();
    expect(RhsDownload).toBeDefined();
    expect(RhsNotification).toBeDefined();
    expect(RhsHeader).toBeDefined();
    expect(RhsNavBar).toBeDefined();
    expect(RhsBreadcrumbs).toBeDefined();
    expect(RhsSearchBar).toBeDefined();
    expect(RhsBackToTop).toBeDefined();
    expect(RhsFooter).toBeDefined();
    expect(RhsMenu).toBeDefined();
    expect(RhsMenuItem).toBeDefined();
    expect(RhsLinkGroups).toBeDefined();
    expect(RhsRelated).toBeDefined();
    expect(RhsPagination).toBeDefined();
  });
});
