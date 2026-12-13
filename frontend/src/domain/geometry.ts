import type { QuoteDesign, Shape } from './types';

function bumpoutCoordinates(design: Pick<QuoteDesign, 'bumpout'>) {
  const rawBottom = 325 + design.bumpout.depth * 3;
  const fitScale = Math.min(1, 300 / (rawBottom - 95));
  const y = (value: number) => 95 + (value - 95) * fitScale;
  const width = Math.min(280, Math.max(24, design.bumpout.width * 3));
  const left = 95 + (310 - width) / 2;
  const right = left + width;
  return { left, right, bottom: y(325), bumpBottom: y(rawBottom) };
}

export function shapePoints(shape: Shape, design?: Pick<QuoteDesign, 'bumpout' | 'angleOffset' | 'freeformPoints'>): string {
  if (shape === 'L-shape') {
    const offset = design?.angleOffset ?? 0;
    return `95,95 370,95 370,220 ${225 + offset},${220 - offset} 225,345 95,345`;
  }
  if (shape === 'U-shape') return '75,80 390,80 390,340 285,340 285,180 180,180 180,340 75,340';
  if (shape === 'Freeform') return (design?.freeformPoints ?? [[75, 105], [255, 105], [325, 155], [395, 155], [395, 330], [75, 330]]).map(([x, y]) => `${x},${y}`).join(' ');
  if (design?.bumpout?.enabled) {
    const { left, right, bottom, bumpBottom } = bumpoutCoordinates(design);
    return `95,95 405,95 405,${bottom} ${right},${bottom} ${right},${bumpBottom} ${left},${bumpBottom} ${left},${bottom} 95,${bottom}`;
  }
  return '95,95 405,95 405,325 95,325';
}

export function cornerPositions(shape: Shape, design?: Pick<QuoteDesign, 'bumpout' | 'angleOffset' | 'freeformPoints'>): Array<[number, number]> {
  if (shape === 'L-shape') {
    const offset = design?.angleOffset ?? 0;
    return [[95, 95], [370, 95], [370, 220], [225 + offset, 220 - offset], [225, 345], [95, 345]];
  }
  if (shape === 'U-shape') return [[75, 80], [390, 80], [390, 340], [285, 340], [285, 180], [180, 180], [180, 340], [75, 340]];
  if (shape === 'Freeform') return design?.freeformPoints ?? [[75, 105], [255, 105], [325, 155], [395, 155], [395, 330], [75, 330]];
  if (design?.bumpout?.enabled) {
    const { left, right, bottom, bumpBottom } = bumpoutCoordinates(design);
    return [[95, 95], [405, 95], [405, bottom], [right, bottom], [right, bumpBottom], [left, bumpBottom], [left, bottom], [95, bottom]];
  }
  return [[95, 95], [405, 95], [405, 325], [95, 325]];
}

export function shapeMultiplier(shape: Shape): number { return shape === 'Rectangle' ? 1 : shape === 'L-shape' ? 1.45 : shape === 'U-shape' ? 1.9 : 1.7; }
