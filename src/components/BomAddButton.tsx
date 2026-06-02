"use client";

import { useBom } from "@/lib/bom-store";

type Size = "sm" | "md";

interface Props {
  productId: string;
  size?: Size;
  /** Use compact icon-only treatment (for tight card footers). */
  iconOnly?: boolean;
}

/**
 * Drop-in "+ Add to BOM" toggle button for product cards.
 *
 * Behavior:
 *   - Not in BOM, not authed → opens the BOM drawer with pendingAdd set;
 *     inline auth runs and then auto-adds.
 *   - Not in BOM, authed → adds immediately and opens drawer for feedback.
 *   - In BOM → removes (toggle off).
 *
 * Always calls `stopPropagation` so it can live inside a card-wide <Link>.
 */
export function BomAddButton({ productId, size = "md", iconOnly = false }: Props) {
  const bom = useBom();
  const inBom = bom.has(productId);

  const handle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inBom) {
      bom.remove(productId);
      return;
    }
    // No auth required to add — visitors can collect freely.
    // Auth is only enforced when they want to share to themselves.
    bom.add(productId);
    bom.openDrawer();
  };

  const padY = size === "sm" ? "py-1.5" : "py-2";
  const text = size === "sm" ? "text-[11px]" : "text-[12px] sm:text-[13px]";

  if (iconOnly) {
    return (
      <button
        onClick={handle}
        aria-label={inBom ? "Remove from BOM" : "Add to BOM"}
        aria-pressed={inBom}
        className="grid h-8 w-8 place-items-center rounded-full transition active:scale-[0.94]"
        style={
          inBom
            ? {
                background: "var(--color-accent)",
                color: "#fff",
                boxShadow: "0 6px 14px -8px rgba(151,71,255,0.55)",
              }
            : {
                background: "#fff",
                color: "var(--color-accent)",
                boxShadow: "0 0 0 1.4px rgba(151,71,255,0.45)",
              }
        }
      >
        {inBom ? <CheckIcon /> : <PlusIcon />}
      </button>
    );
  }

  return (
    <button
      onClick={handle}
      aria-pressed={inBom}
      className={`flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 ${padY} ${text} font-medium transition active:scale-[0.97]`}
      style={
        inBom
          ? {
              background: "rgba(151,71,255,0.10)",
              color: "var(--color-accent)",
              boxShadow: "inset 0 0 0 1px rgba(151,71,255,0.40)",
            }
          : {
              background: "#fff",
              color: "var(--color-accent)",
              boxShadow:
                "inset 0 0 0 1.4px rgba(151,71,255,0.45), 0 4px 12px -8px rgba(151,71,255,0.30)",
            }
      }
    >
      {inBom ? <CheckIcon /> : <PlusIcon />}
      <span>{inBom ? "In BOM" : "Add"}</span>
    </button>
  );
}

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path
        d="M6 1.5v9M1.5 6h9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path
        d="M2.4 6.3l2.5 2.5L9.7 3.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
