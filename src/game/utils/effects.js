import { EFFECTS_CONFIG, SCORING_CONFIG } from '../config/constants.js';

export function getBrickBurstParticleCount(brickType) {
  const points = SCORING_CONFIG.BRICK_POINTS[brickType];
  if (!Number.isFinite(points)) {
    throw new RangeError(`Unknown brick type "${brickType}".`);
  }

  return Math.min(
    EFFECTS_CONFIG.BRICK_BURST_MAX_PARTICLES,
    EFFECTS_CONFIG.BRICK_BURST_MIN_PARTICLES + Math.floor(points / 10),
  );
}
