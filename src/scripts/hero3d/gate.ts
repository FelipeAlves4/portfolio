export function shouldRun3D(env: { width: number; finePointer: boolean; reducedMotion: boolean; webgl: boolean }): boolean {
  return env.width >= 1024 && env.finePointer && !env.reducedMotion && env.webgl;
}
