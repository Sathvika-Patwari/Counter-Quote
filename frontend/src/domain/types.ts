export type Shape = 'Rectangle' | 'L-shape' | 'U-shape' | 'Freeform';

export interface Sink {
  id: string;
  type: 'Single bowl' | 'Farmhouse';
  x: number;
  y: number;
  rotation: number;
}

export interface QuoteDesign {
  shape: Shape;
  length: number;
  depth: number;
  edge: string;
  sinks: Sink[];
  cornerIds: number[];
  bumpout: { enabled: boolean; width: number; depth: number };
  angleOffset: number;
  freeformPoints: Array<[number, number]>;
}

export interface QuoteLineItem { label: string; detail: string; amount: number; }
