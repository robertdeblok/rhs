import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const POSTER_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='%23154273'/><circle cx='320' cy='180' r='44' fill='%23ffffff' opacity='0.9'/><polygon points='308,160 344,180 308,200' fill='%23154273'/></svg>";

const CAPTIONS_VTT =
  'data:text/vtt;charset=utf-8,WEBVTT%0A%0A00%3A00.000%20--%3E%2000%3A05.000%0ASinds%202024%20geldt%20in%20Nederland%20een%20wettelijk%20minimumuurloon.';

interface RhsVideoArgs {
  src: string;
  poster: string;
  title: string;
  captions: string;
  audioDescription: string;
  transcript: string;
}

const meta: Meta<RhsVideoArgs> = {
  title: 'Inhoud/Video (rhs-video)',
  component: 'rhs-video',
  argTypes: {
    src: { control: 'text' },
    poster: { control: 'text' },
    title: { control: 'text' },
    captions: { control: 'text' },
    audioDescription: { control: 'text' },
    transcript: { control: 'text' },
  },
  args: {
    src: '',
    poster: POSTER_SVG,
    title: 'Uitleg over het wettelijk minimumuurloon',
    captions: CAPTIONS_VTT,
    audioDescription: '#audiodescriptie',
    transcript:
      'Voice-over: Sinds 2024 geldt in Nederland een wettelijk minimumuurloon voor alle werknemers vanaf 15 jaar.',
  },
  render: (args) => html`
    <div style="max-width: 768px;">
      <rhs-video
        src=${args.src}
        poster=${args.poster}
        title=${args.title}
        captions=${args.captions}
        audio-description=${args.audioDescription}
        transcript=${args.transcript}
      ></rhs-video>
      <p id="audiodescriptie" tabindex="-1" style="margin-top: var(--rhs-space-md); font-size: var(--rhs-font-size-sm); color: var(--rhs-color-text-muted);">
        Audiodescriptie-doel in de stijlgids (koppel in productie aan de videoversie met audiodescriptie).
      </p>
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsVideoArgs>;

export const Standaard: Story = {};
