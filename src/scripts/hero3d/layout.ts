export const SCREEN_RATIO = 16 / 9.4;
export const SCREEN_WIDTH = 3.2;
export const FOV = 35;
export const CAMERA_Z = 10;
export const FLOAT = 0.07;
export const TILT = { y: -0.28, x: 0.08, pointerY: 0.18, pointerX: 0.1 };
/** x, y, z de cada tela, da primeira (fundo, em cima) à última (frente, embaixo). */
export const LAYOUT: [number, number, number][] = [[-0.6, 1.5, -0.9], [0.55, 0.52, -0.3], [-0.55, -0.52, 0.3], [0.6, -1.5, 0.9]];

/**
 * Cantos das telas já projetados (-1 a 1 é a borda do palco), no pior caso de
 * flutuação e de ponteiro. O palco tem proporção 1 / 0.92, como no CSS.
 */
export function screenCorners(aspect = 1 / 0.92): [number, number][] {
  const half = Math.tan((FOV * Math.PI) / 360);
  const height = SCREEN_WIDTH / SCREEN_RATIO;
  const corners: [number, number][] = [];
  for (const [x, y, z] of LAYOUT)
    for (const dx of [-SCREEN_WIDTH / 2, SCREEN_WIDTH / 2])
      for (const dy of [-height / 2 - FLOAT, height / 2 + FLOAT])
        for (const px of [-0.5, 0, 0.5])
          for (const py of [-0.5, 0, 0.5]) {
            const ry = TILT.y + px * TILT.pointerY;
            const rx = TILT.x + py * TILT.pointerX;
            // Mesma ordem do three (XYZ): primeiro gira em Y, depois em X.
            const x1 = (x + dx) * Math.cos(ry) + z * Math.sin(ry);
            const z1 = -(x + dx) * Math.sin(ry) + z * Math.cos(ry);
            const y2 = (y + dy) * Math.cos(rx) - z1 * Math.sin(rx);
            const z2 = (y + dy) * Math.sin(rx) + z1 * Math.cos(rx);
            const depth = (CAMERA_Z - z2) * half;
            corners.push([x1 / (depth * aspect), y2 / depth]);
          }
  return corners;
}
