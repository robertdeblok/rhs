import { describe, it, expect, afterEach } from 'vitest';
import './rhs-timeline.js';
import type { RhsTimeline, RhsTimelineItem } from './rhs-timeline.js';

describe('rhs-timeline', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('opent en sluit alle tijdlijnstappen met de toggle-all knop', async () => {
    const timeline = document.createElement('rhs-timeline') as RhsTimeline;
    timeline.title = 'Overstappen zorgverzekering';
    timeline.toggleAll = true;
    timeline.innerHTML = `
      <rhs-timeline-item title="Uiterlijk 12 november" subtitle="Premies bekend">
        <p>Zorgverzekeraars maken hun premies bekend.</p>
      </rhs-timeline-item>
      <rhs-timeline-item title="Uiterlijk 31 december" subtitle="Opzeggen">
        <p>Zeg uw oude zorgverzekering op.</p>
      </rhs-timeline-item>
    `;
    document.body.appendChild(timeline);
    await timeline.updateComplete;

    const btn = timeline.shadowRoot?.querySelector<HTMLButtonElement>('button.rhs-timeline__toggle-all');
    expect(btn?.textContent?.trim()).toBe('Alles openen');

    btn?.click();
    await timeline.updateComplete;
    const items = timeline.querySelectorAll<RhsTimelineItem>('rhs-timeline-item');
    expect(items[0]?.open).toBe(true);
    expect(items[1]?.open).toBe(true);
    expect(btn?.textContent?.trim()).toBe('Alles sluiten');
  });
});
