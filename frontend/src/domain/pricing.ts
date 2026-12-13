import type { QuoteDesign, QuoteLineItem } from './types';
import { shapeMultiplier } from './geometry';

export const MATERIAL_RATES: Record<string, number> = { Quartz: 78, Granite: 62, Marble: 96 };
export const EDGE_RATES: Record<string, number> = { Eased: 0, Ogee: 18, Waterfall: 32 };

export function calculateQuote(design: QuoteDesign, material: string): { sqft: number; total: number; lineItems: QuoteLineItem[] } {
  const baseSqft = design.length * design.depth / 144 * shapeMultiplier(design.shape);
  const bumpoutSqft = design.bumpout.enabled ? design.bumpout.width * design.bumpout.depth / 144 : 0;
  const sqft = Math.max(1, baseSqft + bumpoutSqft);
  const rate = MATERIAL_RATES[material] ?? MATERIAL_RATES.Quartz;
  const materialCost = sqft * rate;
  const edgeCost = Math.max(1, design.length / 12) * (EDGE_RATES[design.edge] ?? 0);
  const sinkBaseCost = (sink: string) => sink === 'Farmhouse' ? 650 : 450;
  const sinkCost = design.sinks.reduce((total, sink) => total + sinkBaseCost(sink.type), 0);
  const placementCost = design.sinks.reduce((total, sink) => {
    const edgeClearance = Math.min(sink.x - 95, 405 - sink.x, sink.y - 95, 325 - sink.y);
    return total + (edgeClearance < 45 ? 125 : 0);
  }, 0);
  const cornerCount = design.cornerIds.length;
  const cornerCost = Math.max(0, cornerCount - 2) * 35;
  const angleCost = design.angleOffset ? 75 : 0;
  const freeformCost = design.shape === 'Freeform' ? 100 : 0;
  const lineItems: QuoteLineItem[] = [
    { label: material, detail: `${sqft.toFixed(1)} sq ft × $${MATERIAL_RATES[material] ?? MATERIAL_RATES.Quartz}`, amount: materialCost },
    { label: `${design.edge} edge + corners`, detail: `${design.length / 12} linear ft + ${cornerCount} selected corners`, amount: edgeCost + cornerCost },
    ...(bumpoutSqft ? [{ label: 'Bumpout area', detail: `${design.bumpout.width}\" × ${design.bumpout.depth}\"`, amount: bumpoutSqft * rate }] : []),
    ...(angleCost ? [{ label: 'Angled fabrication', detail: 'Non-90° corner allowance', amount: angleCost }] : []),
    ...(freeformCost ? [{ label: 'Custom multi-leg fabrication', detail: 'Six-leg footprint allowance', amount: freeformCost }] : []),
    ...(design.sinks.length ? [{ label: `Sink cutouts × ${design.sinks.length}`, detail: design.sinks.map((sink) => sink.type).join(' + '), amount: sinkCost }] : [{ label: 'Sink cutouts', detail: 'Not selected', amount: 0 }]),
    ...(placementCost ? [{ label: 'Difficult sink placement', detail: 'Close to an exposed edge', amount: placementCost }] : []),
  ];
  return { sqft, total: materialCost + edgeCost + cornerCost + sinkCost + placementCost + angleCost + freeformCost, lineItems };
}
