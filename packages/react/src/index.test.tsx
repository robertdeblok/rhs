import { describe, expect, it } from 'vitest';
import {
  RhsAccordion,
  RhsAccordionItem,
  RhsButton,
  RhsDownload,
  RhsHeading,
  RhsIcon,
  RhsImage,
  RhsLink,
  RhsLinksList,
  RhsMetaData,
  RhsNotification,
  RhsRichText,
  RhsTable,
} from './index.js';

describe('@rhs/react', () => {
  it('exporteert alle Fase 0 en Fase 1 React-wrappers', () => {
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
  });
});
