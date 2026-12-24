export type MotionMode = 'pinned' | 'simple' | 'none';

export const PINNED_MIN_WIDTH = 1024;
export const PINNED_MIN_HEIGHT = 700;

export function motionMode(env: { width: number; height: number; reducedMotion: boolean }): MotionMode {
  if (env.reducedMotion) return 'none';
  return env.width >= PINNED_MIN_WIDTH && env.height >= PINNED_MIN_HEIGHT ? 'pinned' : 'simple';
}
