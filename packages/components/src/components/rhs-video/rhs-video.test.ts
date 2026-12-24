import { describe, it, expect, afterEach } from 'vitest';
import './rhs-video.js';
import type { RhsVideo } from './rhs-video.js';

describe('rhs-video', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('rendert een native <video> met ondertiteling, audiodescriptie en transcript', async () => {
    const el = document.createElement('rhs-video') as RhsVideo;
    el.title = 'Uitleg minimumloon';
    el.captions = '/captions.vtt';
    el.audioDescription = '#audio-description';
    el.transcript = 'Uitgeschreven tekst van de video.';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('video')?.getAttribute('aria-label')).toBe('Uitleg minimumloon');
    expect(el.shadowRoot?.querySelector('track')?.getAttribute('kind')).toBe('captions');
    expect(el.shadowRoot?.querySelector('a')?.getAttribute('href')).toBe('#audio-description');
    expect(el.shadowRoot?.querySelector('details p')?.textContent).toBe('Uitgeschreven tekst van de video.');
  });
});
