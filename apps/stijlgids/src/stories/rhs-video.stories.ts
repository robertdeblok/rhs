import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@rhs/components';

const POSTER_SVG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='%23154273'/><circle cx='320' cy='180' r='44' fill='%23ffffff' opacity='0.9'/><polygon points='308,160 344,180 308,200' fill='%23154273'/></svg>";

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
    captions: '',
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
    </div>
  `,
};

export default meta;
type Story = StoryObj<RhsVideoArgs>;

export const Standaard: Story = {};
