import React from 'react';
import { createComponent, type EventName } from '@lit/react';
import {
  RhsAccordion as RhsAccordionElement,
  RhsAccordionItem as RhsAccordionItemElement,
  RhsBackToTop as RhsBackToTopElement,
  RhsBreadcrumbs as RhsBreadcrumbsElement,
  RhsButton as RhsButtonElement,
  RhsCard as RhsCardElement,
  RhsCardGrid as RhsCardGridElement,
  RhsCheckboxGroup as RhsCheckboxGroupElement,
  RhsDownload as RhsDownloadElement,
  RhsFeedback as RhsFeedbackElement,
  RhsFooter as RhsFooterElement,
  RhsHeader as RhsHeaderElement,
  RhsHeading as RhsHeadingElement,
  RhsHero as RhsHeroElement,
  RhsIcon as RhsIconElement,
  RhsImage as RhsImageElement,
  RhsLink as RhsLinkElement,
  RhsLinkGroups as RhsLinkGroupsElement,
  RhsLinksList as RhsLinksListElement,
  RhsMenu as RhsMenuElement,
  RhsMenuItem as RhsMenuItemElement,
  RhsMetaData as RhsMetaDataElement,
  RhsNavBar as RhsNavBarElement,
  RhsNotification as RhsNotificationElement,
  RhsPagination as RhsPaginationElement,
  RhsRadioGroup as RhsRadioGroupElement,
  RhsRelated as RhsRelatedElement,
  RhsRichText as RhsRichTextElement,
  RhsSearchBar as RhsSearchBarElement,
  RhsSocialLink as RhsSocialLinkElement,
  RhsSocialLinks as RhsSocialLinksElement,
  RhsTable as RhsTableElement,
  RhsTextArea as RhsTextAreaElement,
  RhsTextInput as RhsTextInputElement,
  RhsTimeline as RhsTimelineElement,
  RhsTimelineItem as RhsTimelineItemElement,
  RhsVideo as RhsVideoElement,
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

export const RhsHeader = createComponent({
  tagName: 'rhs-header',
  elementClass: RhsHeaderElement,
  react: React,
});

export const RhsNavBar = createComponent({
  tagName: 'rhs-nav-bar',
  elementClass: RhsNavBarElement,
  react: React,
});

export const RhsBreadcrumbs = createComponent({
  tagName: 'rhs-breadcrumbs',
  elementClass: RhsBreadcrumbsElement,
  react: React,
});

export const RhsSearchBar = createComponent({
  tagName: 'rhs-search-bar',
  elementClass: RhsSearchBarElement,
  react: React,
  events: {
    onRhsSearch: 'rhs-search' as EventName<CustomEvent<{ value: string }>>,
    onRhsClear: 'rhs-clear' as EventName<CustomEvent<void>>,
  },
});

export const RhsBackToTop = createComponent({
  tagName: 'rhs-back-to-top',
  elementClass: RhsBackToTopElement,
  react: React,
});

export const RhsFooter = createComponent({
  tagName: 'rhs-footer',
  elementClass: RhsFooterElement,
  react: React,
});

export const RhsMenu = createComponent({
  tagName: 'rhs-menu',
  elementClass: RhsMenuElement,
  react: React,
});

export const RhsMenuItem = createComponent({
  tagName: 'rhs-menu-item',
  elementClass: RhsMenuItemElement,
  react: React,
});

export const RhsLinkGroups = createComponent({
  tagName: 'rhs-link-groups',
  elementClass: RhsLinkGroupsElement,
  react: React,
});

export const RhsRelated = createComponent({
  tagName: 'rhs-related',
  elementClass: RhsRelatedElement,
  react: React,
});

export const RhsPagination = createComponent({
  tagName: 'rhs-pagination',
  elementClass: RhsPaginationElement,
  react: React,
  events: {
    onRhsPageChange: 'rhs-page-change' as EventName<CustomEvent<{ page: number }>>,
  },
});

export const RhsCard = createComponent({
  tagName: 'rhs-card',
  elementClass: RhsCardElement,
  react: React,
});

export const RhsCardGrid = createComponent({
  tagName: 'rhs-card-grid',
  elementClass: RhsCardGridElement,
  react: React,
});

export const RhsHero = createComponent({
  tagName: 'rhs-hero',
  elementClass: RhsHeroElement,
  react: React,
});

export const RhsTimeline = createComponent({
  tagName: 'rhs-timeline',
  elementClass: RhsTimelineElement,
  react: React,
  events: {
    onRhsToggleAll: 'rhs-toggle-all' as EventName<CustomEvent<{ open: boolean }>>,
  },
});

export const RhsTimelineItem = createComponent({
  tagName: 'rhs-timeline-item',
  elementClass: RhsTimelineItemElement,
  react: React,
  events: {
    onRhsToggle: 'rhs-toggle' as EventName<CustomEvent<{ open: boolean; title: string }>>,
  },
});

export const RhsVideo = createComponent({
  tagName: 'rhs-video',
  elementClass: RhsVideoElement,
  react: React,
});

export const RhsSocialLinks = createComponent({
  tagName: 'rhs-social-links',
  elementClass: RhsSocialLinksElement,
  react: React,
});

export const RhsSocialLink = createComponent({
  tagName: 'rhs-social-link',
  elementClass: RhsSocialLinkElement,
  react: React,
});

export const RhsTextInput = createComponent({
  tagName: 'rhs-text-input',
  elementClass: RhsTextInputElement,
  react: React,
  events: {
    onRhsInput: 'rhs-input' as EventName<CustomEvent<{ value: string; name: string }>>,
    onRhsChange: 'rhs-change' as EventName<CustomEvent<{ value: string; name: string }>>,
  },
});

export const RhsTextArea = createComponent({
  tagName: 'rhs-text-area',
  elementClass: RhsTextAreaElement,
  react: React,
  events: {
    onRhsInput: 'rhs-input' as EventName<CustomEvent<{ value: string; name: string }>>,
    onRhsChange: 'rhs-change' as EventName<CustomEvent<{ value: string; name: string }>>,
  },
});

export const RhsRadioGroup = createComponent({
  tagName: 'rhs-radio-group',
  elementClass: RhsRadioGroupElement,
  react: React,
  events: {
    onRhsChange: 'rhs-change' as EventName<CustomEvent<{ value: string; name: string }>>,
  },
});

export const RhsCheckboxGroup = createComponent({
  tagName: 'rhs-checkbox-group',
  elementClass: RhsCheckboxGroupElement,
  react: React,
  events: {
    onRhsChange: 'rhs-change' as EventName<CustomEvent<{ values: string[]; name: string }>>,
  },
});

export const RhsFeedback = createComponent({
  tagName: 'rhs-feedback',
  elementClass: RhsFeedbackElement,
  react: React,
  events: {
    onRhsFeedback: 'rhs-feedback' as EventName<CustomEvent<{ answer: 'yes' | 'no' }>>,
  },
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
