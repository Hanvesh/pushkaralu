export interface CrowdObservation {
  zoneId: string;
  observedAt: Date;
  densityPerSqm: number;
  inflowPerMinute: number;
  outflowPerMinute: number;
  usableAreaSqm: number;
  confidence: number;
  freshnessSeconds: number;
}

export interface CrowdRecommendation {
  zoneId: string;
  recommendation: 'observe' | 'prepare-metering' | 'recommend-metering' | 'escalate-manual-tally';
  forecastDensityPerSqm: number | null;
  estimatedMinutesToRed: number | null;
  confidence: number;
  explanation: string[];
  requiresHumanApproval: true;
}

/**
 * Deterministic decision support for aggregate crowd counts.
 * It is deliberately not a vision model and receives no images, faces, identifiers,
 * device IDs, or tracking data. It never invokes an external system or issues a command.
 */
export function recommendCrowdAction(observation: CrowdObservation): CrowdRecommendation {
  const explanation: string[] = [];
  if (observation.confidence < 0.7 || observation.freshnessSeconds > 60) {
    explanation.push(`Data is ${observation.freshnessSeconds}s old or confidence is below 0.70.`);
    return {
      zoneId: observation.zoneId,
      recommendation: 'escalate-manual-tally',
      forecastDensityPerSqm: null,
      estimatedMinutesToRed: null,
      confidence: observation.confidence,
      explanation,
      requiresHumanApproval: true
    };
  }

  const netFlow = observation.inflowPerMinute - observation.outflowPerMinute;
  const densityGrowthPerMinute = netFlow / observation.usableAreaSqm;
  const forecastDensity = observation.densityPerSqm + densityGrowthPerMinute * 10;
  const redThreshold = 4;
  const minutesToRed = densityGrowthPerMinute > 0
    ? Math.max(0, Math.ceil((redThreshold - observation.densityPerSqm) / densityGrowthPerMinute))
    : null;

  explanation.push(`Current density is ${observation.densityPerSqm.toFixed(2)} persons/m².`);
  explanation.push(`Aggregate net flow is ${netFlow} persons/minute over ${observation.usableAreaSqm} m².`);
  explanation.push(`10-minute forecast is ${forecastDensity.toFixed(2)} persons/m².`);

  const recommendation = observation.densityPerSqm >= redThreshold || forecastDensity >= redThreshold
    ? 'recommend-metering'
    : forecastDensity >= 3
      ? 'prepare-metering'
      : 'observe';

  return {
    zoneId: observation.zoneId,
    recommendation,
    forecastDensityPerSqm: Number(forecastDensity.toFixed(2)),
    estimatedMinutesToRed: minutesToRed,
    confidence: observation.confidence,
    explanation,
    requiresHumanApproval: true
  };
}
