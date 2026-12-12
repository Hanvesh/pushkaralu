import { describe, expect, it } from 'vitest';
import { recommendCrowdAction } from '../src/index.js';

describe('recommendCrowdAction', () => {
  it('requires a manual tally for stale or low-confidence aggregates', () => {
    const result = recommendCrowdAction({ zoneId: 'Z-1', observedAt: new Date(), densityPerSqm: 2, inflowPerMinute: 20, outflowPerMinute: 5, usableAreaSqm: 100, confidence: 0.5, freshnessSeconds: 10 });
    expect(result.recommendation).toBe('escalate-manual-tally');
    expect(result.requiresHumanApproval).toBe(true);
  });
  it('recommends but never executes metering for an unsafe forecast', () => {
    const result = recommendCrowdAction({ zoneId: 'Z-1', observedAt: new Date(), densityPerSqm: 3.8, inflowPerMinute: 60, outflowPerMinute: 10, usableAreaSqm: 100, confidence: 0.9, freshnessSeconds: 8 });
    expect(result.recommendation).toBe('recommend-metering');
    expect(result.requiresHumanApproval).toBe(true);
  });
});
