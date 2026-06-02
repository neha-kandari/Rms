import type { KioskConfig, WarehouseKind } from "./types";

/**
 * Each NUC kiosk is physically bound to one Cluster + Face. In production these
 * come from a provisioning file or environment variable burned in at install.
 * For development we read NEXT_PUBLIC_KIOSK_* with sensible defaults.
 *
 * The `display` fields are what the screen actually shows to a visitor —
 * human-friendly labels for the floor / block / rack the kiosk is sitting on.
 */
export function getKioskConfig(): KioskConfig {
  const block = process.env.NEXT_PUBLIC_KIOSK_BLOCK ?? "Block D";
  // Default rack label follows the block's letter, e.g. Block D → Rack D2.
  const defaultRack = `Rack ${blockLetter(block)}2`;
  return {
    node: process.env.NEXT_PUBLIC_KIOSK_NODE ?? "KC BROADWAY",
    warehouse:
      (process.env.NEXT_PUBLIC_KIOSK_WAREHOUSE as WarehouseKind | undefined) ??
      "IH",
    clusterId: process.env.NEXT_PUBLIC_KIOSK_CLUSTER_ID ?? "CL-01",
    faceId: process.env.NEXT_PUBLIC_KIOSK_FACE_ID ?? "F1",
    display: {
      floor: process.env.NEXT_PUBLIC_KIOSK_FLOOR ?? "3rd Floor",
      block,
      rack: process.env.NEXT_PUBLIC_KIOSK_RACK ?? defaultRack,
    },
  };
}

/**
 * Parse the alphabetic identifier out of a block label.
 *   "Block D"   → "D"
 *   "Block d"   → "D"
 *   "D"         → "D"
 *   "Cluster 2" → "A" (no letter id, fallback)
 *
 * Implementation notes: a naive `/([A-Z])\b/i` matches the "k" in "Block"
 * because \b is satisfied at the "k|space" position. We anchor to the
 * "Block " prefix first, then fall back to a standalone single letter.
 */
export function blockLetter(blockName: string): string {
  const prefixed = blockName.match(/Block\s+([A-Z])/i);
  if (prefixed) return prefixed[1].toUpperCase();
  const standalone = blockName.match(/\b([A-Z])\b/i);
  if (standalone) return standalone[1].toUpperCase();
  return "A";
}

/**
 * Format a rack ID ("R1") into a visitor-facing label using the block letter.
 * Block D + "R1" → "Rack D1".
 */
export function formatRackLabel(blockName: string, rackId: string): string {
  const n = rackId.replace(/^R/i, "");
  return `Rack ${blockLetter(blockName)}${n}`;
}
