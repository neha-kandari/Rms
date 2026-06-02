"use client";

import { usePathname } from "next/navigation";
import { useBom } from "@/lib/bom-store";

/**
 * Persistent floating BOM launcher — always visible bottom-LEFT so visitors
 * can review their selection at any time.
 *
 * Two visual states:
 *   - Empty   : slimmer, lower saturation, "Start your BOM" hint
 *   - Filled  : saturated purple gradient pill with count badge
 *
 * Clicking opens the slide-in BomDrawer.
 */
export function BomFloatingCart() {
  const bom = useBom();
  const pathname = usePathname();
  // Hide on the attract / home screen — the visitor hasn't started browsing yet.
  if (pathname === "/") return null;
  const count = bom.items.length;
  const filled = count > 0;

  return (
    <button
      onClick={() => bom.openDrawer()}
      aria-label={
        filled
          ? `Open Bill of Materials — ${count} item${count === 1 ? "" : "s"}`
          : "Open Bill of Materials"
      }
      className="group fixed bottom-6 left-6 z-30 flex items-center gap-3 rounded-full pl-3 pr-5 py-2.5 text-white transition duration-200 hover:scale-[1.02] active:scale-[0.97] sm:bottom-8 sm:left-8"
      style={
        filled
          ? {
              background:
                "linear-gradient(105deg, #B07BFF 0%, #9747FF 50%, #7C2FE6 100%)",
              boxShadow:
                "0 18px 36px -14px rgba(151,71,255,0.55), inset 0 0 0 1px rgba(255,255,255,0.18)",
            }
          : {
              background: "#FFFFFF",
              color: "var(--color-accent)",
              boxShadow:
                "0 14px 28px -16px rgba(31,16,72,0.25), inset 0 0 0 1.4px rgba(151,71,255,0.35)",
            }
      }
    >
      <span
        className="relative grid h-10 w-10 place-items-center rounded-full"
        style={
          filled
            ? {
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(4px)",
              }
            : {
                background: "rgba(151,71,255,0.10)",
              }
        }
      >
        <BasketIcon />
        {filled && (
          <span
            aria-hidden
            className="absolute -right-1 -top-1 grid min-h-[20px] min-w-[20px] place-items-center rounded-full bg-white px-1.5 text-[11px] font-semibold leading-none text-[var(--color-accent)]"
            style={{ boxShadow: "0 4px 10px -4px rgba(31,16,72,0.35)" }}
          >
            {count}
          </span>
        )}
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span
          className={
            "text-[10px] font-medium uppercase tracking-[0.18em] " +
            (filled ? "text-white/80" : "text-[#1F1F1F]/45")
          }
        >
          {filled ? "Your BOM" : "Bill of Materials"}
        </span>
        <span
          className={
            "text-[14px] font-semibold " +
            (filled ? "text-white" : "text-[#1F1F1F]")
          }
        >
          {filled
            ? `${count} ${count === 1 ? "item" : "items"} · Review`
            : "Start your BOM"}
        </span>
      </span>
    </button>
  );
}

function BasketIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 8h16l-1.5 10a2 2 0 0 1-2 1.7H7.5a2 2 0 0 1-2-1.7L4 8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8 8V6a4 4 0 1 1 8 0v2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
