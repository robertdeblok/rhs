import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

interface RhsTableArgs {
  rows: number;
  columns: number;
  caption: string;
  rowHeaders: boolean;
  noColumnHeaders: boolean;
  numericColumns: string;
}

const meta: Meta<RhsTableArgs> = {
  title: 'Inhoud/Tabel (rhs-table)',
  component: 'rhs-table',
  argTypes: {
    rows: {
      control: { type: 'number', min: 1, max: 12 },
    },
    columns: {
      control: { type: 'number', min: 1, max: 8 },
    },
    caption: {
      control: 'text',
    },
    rowHeaders: {
      name: 'row-headers',
      control: 'boolean',
    },
    noColumnHeaders: {
      name: 'no-column-headers',
      control: 'boolean',
    },
    numericColumns: {
      name: 'numeric-columns',
      control: 'text',
    },
  },
  args: {
    rows: 3,
    columns: 3,
    caption: 'Voorbeeldtabel',
    rowHeaders: false,
    noColumnHeaders: false,
    numericColumns: '',
  },
};

export default meta;
type Story = StoryObj<RhsTableArgs>;

const nativeTableArgTypes = {
  rows: { table: { disable: true } },
  columns: { table: { disable: true } },
  caption: { table: { disable: true } },
};

export const Minimumloon2027: Story = {
  argTypes: nativeTableArgTypes,
  args: {
    rowHeaders: true,
    noColumnHeaders: false,
    numericColumns: '2',
  },
  render: (args) => html`
    <rhs-table
      ?row-headers=${args.rowHeaders}
      ?no-column-headers=${args.noColumnHeaders}
      numeric-columns=${args.numericColumns}
    >
      <table>
        <caption>Minimumloon per uur naar leeftijd (referentie Rijksoverheid.nl, 1 januari 2027)</caption>
        <thead>
          <tr>
            <th scope="col">Leeftijd</th>
            <th scope="col">Per uur</th>
          </tr>
        </thead>
        <tbody>
          <tr><th scope="row">21 jaar en ouder</th><td>€ 15,29</td></tr>
          <tr><th scope="row">20 jaar</th><td>€ 13,38</td></tr>
          <tr><th scope="row">19 jaar</th><td>€ 11,47</td></tr>
          <tr><th scope="row">18 jaar</th><td>€ 9,56</td></tr>
          <tr><th scope="row">17 jaar</th><td>€ 7,65</td></tr>
          <tr><th scope="row">16 jaar</th><td>€ 6,12</td></tr>
          <tr><th scope="row">15 jaar</th><td>€ 4,59</td></tr>
        </tbody>
      </table>
    </rhs-table>
  `,
};

export const PrototypeGenerator: Story = {
  args: {
    rows: 2,
    columns: 2,
    caption: 'Voorbeeldtabel',
    rowHeaders: false,
    noColumnHeaders: false,
    numericColumns: '',
  },
  render: (args) => html`
    <rhs-table
      rows=${args.rows}
      columns=${args.columns}
      caption=${args.caption}
      ?row-headers=${args.rowHeaders}
      ?no-column-headers=${args.noColumnHeaders}
      numeric-columns=${args.numericColumns}
    ></rhs-table>
  `,
};

export const BredeTabelScroll: Story = {
  argTypes: nativeTableArgTypes,
  args: {
    rowHeaders: true,
    noColumnHeaders: false,
    numericColumns: '2,3,4,5',
  },
  render: (args) => html`
    <rhs-table
      ?row-headers=${args.rowHeaders}
      ?no-column-headers=${args.noColumnHeaders}
      numeric-columns=${args.numericColumns}
    >
      <table>
        <caption>Vergelijking minimumuurloon per periode en leeftijd</caption>
        <thead>
          <tr>
            <th scope="col">Leeftijd</th>
            <th scope="col">1 jan 2025</th>
            <th scope="col">1 jul 2025</th>
            <th scope="col">1 jan 2026</th>
            <th scope="col">1 jan 2027</th>
          </tr>
        </thead>
        <tbody>
          <tr><th scope="row">21 jaar en ouder</th><td>€ 14,06</td><td>€ 14,40</td><td>€ 14,71</td><td>€ 15,29</td></tr>
          <tr><th scope="row">20 jaar</th><td>€ 11,25</td><td>€ 11,52</td><td>€ 11,77</td><td>€ 13,38</td></tr>
          <tr><th scope="row">19 jaar</th><td>€ 8,44</td><td>€ 8,64</td><td>€ 8,83</td><td>€ 11,47</td></tr>
          <tr><th scope="row">18 jaar</th><td>€ 7,03</td><td>€ 7,20</td><td>€ 7,36</td><td>€ 9,56</td></tr>
        </tbody>
      </table>
    </rhs-table>
  `,
};

export const ZonderKolomkoppen: Story = {
  argTypes: nativeTableArgTypes,
  args: {
    rowHeaders: true,
    noColumnHeaders: true,
    numericColumns: '2',
  },
  render: (args) => html`
    <rhs-table
      ?row-headers=${args.rowHeaders}
      ?no-column-headers=${args.noColumnHeaders}
      numeric-columns=${args.numericColumns}
    >
      <table>
        <caption>Kerncijfers regeling</caption>
        <thead>
          <tr>
            <th scope="col">Kenmerk</th>
            <th scope="col">Waarde</th>
          </tr>
        </thead>
        <tbody>
          <tr><th scope="row">Ingangsdatum</th><td>1 januari 2027</td></tr>
          <tr><th scope="row">Minimumuurloon (21+)</th><td>€ 15,29</td></tr>
        </tbody>
      </table>
    </rhs-table>
  `,
};
