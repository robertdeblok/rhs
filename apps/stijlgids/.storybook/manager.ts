import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming';

const rhsTheme = create({
  base: 'light',
  brandTitle: 'RHS Stijlgids (niet officieel)',
  brandTarget: '_self',
  colorPrimary: '#154273',
  colorSecondary: '#01689b',
  appBg: '#f1f5f9',
  appContentBg: '#ffffff',
  appBorderColor: '#cbd5e1',
  textColor: '#0f172a',
  textInverseColor: '#ffffff',
  barTextColor: '#0f172a',
  barSelectedColor: '#154273',
  barHoverColor: '#01689b',
  fontBase: "'Fira Sans', 'Calibri', 'Verdana', 'Arial', sans-serif",
  fontCode: "'Consolas', 'Menlo', 'Monaco', monospace",
});

addons.setConfig({
  theme: rhsTheme,
});
