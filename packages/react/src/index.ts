import React from 'react';
import { createComponent, type EventName } from '@lit/react';
import {
  RhsButton as RhsButtonElement,
  RhsHeading as RhsHeadingElement,
  RhsIcon as RhsIconElement,
  RhsLink as RhsLinkElement,
  RhsMetaData as RhsMetaDataElement,
  RhsRichText as RhsRichTextElement,
  RhsTable as RhsTableElement,
} from '@rhs/components';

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

export const RhsIcon = createComponent({
  tagName: 'rhs-icon',
  elementClass: RhsIconElement,
  react: React,
});

export const RhsLink = createComponent({
  tagName: 'rhs-link',
  elementClass: RhsLinkElement,
  react: React,
});

export const RhsHeading = createComponent({
  tagName: 'rhs-heading',
  elementClass: RhsHeadingElement,
  react: React,
});

export const RhsRichText = createComponent({
  tagName: 'rhs-rich-text',
  elementClass: RhsRichTextElement,
  react: React,
});

export const RhsMetaData = createComponent({
  tagName: 'rhs-meta-data',
  elementClass: RhsMetaDataElement,
  react: React,
});

export type {
  RhsButtonVariant,
  RhsButtonSize,
  RhsButtonIconPosition,
  RhsButtonType,
  RhsHeadingLevel,
  RhsHeadingAppearance,
  RhsRichTextSize,
  RhsRichTextVariant,
  RhsIconName,
} from '@rhs/components';
