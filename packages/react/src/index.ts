import React from 'react';
import { createComponent, type EventName } from '@lit/react';
import { RhsButton as RhsButtonElement, RhsTable as RhsTableElement } from '@rhs/components';

export const RhsButton = createComponent({
  tagName: 'rhs-button',
  elementClass: RhsButtonElement,
  react: React,
  events: {
    onRhsClick: 'rhs-click' as EventName<CustomEvent<{ variant: string; href?: string }>>,
  },
});

export const RhsTable = createComponent({
  tagName: 'rhs-table',
  elementClass: RhsTableElement,
  react: React,
});

export type {
  RhsButtonVariant,
  RhsButtonSize,
  RhsButtonIconPosition,
  RhsButtonType,
  RhsIconName,
} from '@rhs/components';
