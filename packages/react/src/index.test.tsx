import { describe, expect, it } from 'vitest';
import {
  RhsButton,
  RhsHeading,
  RhsIcon,
  RhsLink,
  RhsMetaData,
  RhsRichText,
  RhsTable,
} from './index.js';

describe('@rhs/react', () => {
  it('exporteert alle Fase 0 en Fase 1A React-wrappers', () => {
    expect(RhsButton).toBeDefined();
    expect(RhsTable).toBeDefined();
    expect(RhsIcon).toBeDefined();
    expect(RhsLink).toBeDefined();
    expect(RhsHeading).toBeDefined();
    expect(RhsRichText).toBeDefined();
    expect(RhsMetaData).toBeDefined();
  });
});
