/** Medidas em % do palco (proporção 1 / 0.92). A altura acompanha cartões 16 / 9.4. */
export const CARD = { width: 42, height: 26.8 };
const RADIUS = { x: 29, y: 35 };

/** Centro de cada cartão no círculo. Em 0 grau o primeiro fica embaixo, na frente. */
export function ringPositions(count: number, rotation: number) {
  return Array.from({ length: count }, (_, index) => {
    const angle = ((90 + rotation + (index * 360) / count) * Math.PI) / 180;
    const depth = Math.sin(angle);
    return { x: 50 + RADIUS.x * Math.cos(angle), y: 50 + RADIUS.y * depth, z: Math.round((depth + 1) * 100) };
  });
}
