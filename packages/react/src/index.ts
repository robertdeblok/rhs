import React from 'react';
import { createComponent, type EventName } from '@lit/react';
import {
  RhsAccordion as RhsAccordionElement,
  RhsAccordionItem as RhsAccordionItemElement,
  RhsButton as RhsButtonElement,
  RhsDownload as RhsDownloadElement,
  RhsHeading as RhsHeadingElement,
  RhsIcon as RhsIconElement,
  RhsImage as RhsImageElement,
  RhsLink as RhsLinkElement,
  RhsLinksList as RhsLinksListElement,
  RhsMetaData as RhsMetaDataElement,
  RhsNotification as RhsNotificationElement,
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

export const RhsLinksList = createComponent({
  tagName: 'rhs-links-list',
  elementClass: RhsLinksListElement,
  react: React,
});

export const RhsAccordion = createComponent({
  tagName: 'rhs-accordion',
  elementClass: RhsAccordionElement,
  react: React,
});

export const RhsAccordionItem = createComponent({
  tagName: 'rhs-accordion-item',
  elementClass: RhsAccordionItemElement,
  react: React,
  events: {
    onRhsToggle: 'rhs-toggle' as EventName<CustomEvent<{ open: boolean; title: string }>>,
  },
});

export const RhsImage = createComponent({
  tagName: 'rhs-image',
  elementClass: RhsImageElement,
  react: React,
});

export const RhsDownload = createComponent({
  tagName: 'rhs-download',
  elementClass: RhsDownloadElement,
  react: React,
});

export const RhsNotification = createComponent({
  tagName: 'rhs-notification',
  elementClass: RhsNotificationElement,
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
  RhsNotificationType,
  RhsIconName,
} from '@rhs/components';
