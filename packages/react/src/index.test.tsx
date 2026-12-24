import { describe, expect, it } from 'vitest';
import { RhsButton, RhsTable } from './index.js';

describe('@rhs/react', () => {
  it('exporteert RhsButton en RhsTable React-wrappers', () => {
    expect(RhsButton).toBeDefined();
    expect(RhsTable).toBeDefined();
  });
});
