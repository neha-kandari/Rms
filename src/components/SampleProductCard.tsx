"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import {
  brandById,
  categoryById,
  productFinishLabel,
  subcategoryById,
} from "@/lib/mock-data";
import { formatRackLabel, getKioskConfig } from "@/lib/kiosk-config";
import { BomAddButton } from "./BomAddButton";

/**
 * The canonical product/sample card used across the listing pages
 * (/local, /categories, /brands).
 *
 * Layout (top → bottom):
 *   1. Swatch hero (4:5) with brand chip + subcategory eyebrow + product name
 *   2. Meta row: location + finish chip (subtle separator above)
 *   3. CTA row: [View]  [Add to BOM]   (equal width, equally weighted)
 *
 * Visual goals:
 *   - Premium feel: soft purple-tinted shadows, hairline accent border
 *   - Consistent height regardless of name length (flex layout)
 *   - Smooth hover lift + active press feedback
 *   - Fully responsive: looks right at every grid column count
 *   - Touch-friendly: every interactive element ≥ 36px
 */
export function SampleProductCard({ product }: { product: Product }) {
  const brand = brandById(product.brandId);
  const sub = subcategoryById(product.subcategoryId);
  const finish = productFinishLabel(product);
  const config = getKioskConfig();
  const shortRack = formatRackLabel(
    config.display.block,
    product.location.rackId,
  ).replace(/^Rack\s+/i, "");
  const locLabel = `${shortRack} · ${product.location.faceId} · ${product.location.trayId}`;

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-[20px] bg-white transition duration-200 hover:-translate-y-0.5"
      style={{
        boxShadow:
          "0 14px 32px -20px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.08)",
      }}
    >
      {/* ── Swatch hero ─────────────────────────────────────── */}
      <Link
        href={`/product/${product.id}`}
        aria-label={`${product.name} details`}
        className="relative block aspect-[4/5] w-full overflow-hidden"
        style={{ background: product.swatch }}
      >
        {/* Top + bottom dim gradients for legibility */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent"
        />

        {/* Brand chip — top-left, frosted */}
        <span
          className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/95 backdrop-blur-md"
          style={{
            background: "rgba(255,255,255,0.16)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.18)",
          }}
        >
          {brand?.name}
        </span>

        {/* Subcategory eyebrow + product name — bottom-left */}
        <div className="absolute inset-x-3.5 bottom-3.5">
          <div className="text-[10px] font-medium uppercase tracking-[0.20em] text-white/85 sm:text-[11px]">
            {sub?.name ?? categoryById(product.categoryId)?.name}
          </div>
          <div className="mt-1 line-clamp-2 text-[16px] font-semibold leading-[1.15] text-white sm:text-[17px]">
            {product.name}
          </div>
        </div>

        {/* Subtle radial highlight on hover */}
        <span
          aria-hidden
          className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(70% 50% at 50% 0%, rgba(255,255,255,0.18), rgba(255,255,255,0) 70%)",
          }}
        />
      </Link>

      {/* ── Meta row: location + finish ─────────────────────── */}
      <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-3">
        <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-light text-[#1F1F1F]/65 sm:text-[12px]">
          <PinSmall />
          <span className="truncate">{locLabel}</span>
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-medium text-[var(--color-accent)] sm:text-[11px]"
          style={{
            background: "rgba(151,71,255,0.08)",
            boxShadow: "inset 0 0 0 1px rgba(151,71,255,0.18)",
          }}
        >
          {finish}
        </span>
      </div>

      {/* hairline divider */}
      <div className="mx-4 h-px bg-[#1F1F1F]/[0.06]" />

      {/* ── CTA row: View + Add to BOM ──────────────────────── */}
      <div className="mt-auto grid grid-cols-2 gap-2 p-3 sm:p-3.5">
        <Link
          href={`/product/${product.id}`}
          className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full py-2 text-[12px] font-medium text-white transition active:scale-[0.97] sm:text-[13px]"
          style={{
            background:
              "linear-gradient(105deg, #B07BFF 0%, #9747FF 50%, #7C2FE6 100%)",
            boxShadow: "0 8px 18px -10px rgba(151,71,255,0.55)",
          }}
        >
          <EyeIcon />
          <span>View</span>
        </Link>
        <BomAddButton productId={product.id} />
      </div>
    </article>
  );
}

// ─── Glyphs ─────────────────────────────────────────────────

function EyeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <path
        d="M1.5 8s2.3-4.5 6.5-4.5S14.5 8 14.5 8s-2.3 4.5-6.5 4.5S1.5 8 1.5 8Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PinSmall() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <path
        d="M6 11s4-3.5 4-6.5a4 4 0 1 0-8 0C2 7.5 6 11 6 11Z"
        stroke="#9747FF"
        strokeWidth="1.2"
      />
      <circle cx="6" cy="4.5" r="1.4" fill="#9747FF" />
    </svg>
  );
}
