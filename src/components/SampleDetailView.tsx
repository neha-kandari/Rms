"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { QrOverlay } from "@/components/QrCode";
import { useBom } from "@/lib/bom-store";
import { formatRackLabel, getKioskConfig } from "@/lib/kiosk-config";
import {
  brandById,
  categoryById,
  productFinishLabel,
  subcategoryById,
} from "@/lib/mock-data";
import type { Brand, Category, Product, Subcategory } from "@/lib/types";

type Direction = "prev" | "next";
type TabKey =
  | "overview"
  | "specs"
  | "media"
  | "applications"
  | "projects"
  | "reviews";

interface ProductView {
  id: string;
  label: string;
  filter: string;
  transform: string;
}

/**
 * SampleDetailView — the canonical product-detail layout used everywhere
 * a single sample is shown in detail.
 *
 * Anatomy:
 *   - Hero square swatch with QR overlay (bottom-right) and edge arrows
 *   - Thumbnail strip beneath the hero (siblings as thumbnails)
 *   - Right panel: status pills → title → brand → filter chips → description
 *     → tab nav (Overview / Specifications / Media / Applications / Projects / Reviews)
 *     → tab content
 *     → physical location card with Add to BOM + Locate Sample CTAs
 *   - "More samples" horizontal strip below
 *
 * Pass `items` for the carousel + thumbnails. If `items.length === 1` arrows
 * and thumbnails are hidden.
 */
export function SampleDetailView({
  items,
  initialIndex = 0,
  moreSamplesLabel = "More samples",
  showMoreSamples = true,
}: {
  items: Product[];
  initialIndex?: number;
  moreSamplesLabel?: string;
  showMoreSamples?: boolean;
}) {
  const safeInitial = Math.max(0, Math.min(initialIndex, items.length - 1));
  const [index, setIndex] = useState(safeInitial);
  const [direction, setDirection] = useState<Direction>("next");
  const [tab, setTab] = useState<TabKey>("overview");
  const [viewIndex, setViewIndex] = useState(0);

  const product = items[index] ?? items[0];

  // Reset to the first view whenever the underlying product changes
  useEffect(() => {
    setViewIndex(0);
  }, [product.id]);

  // Different "shots" of the same material — applied as filters / transforms
  // over the same swatch so the hero shows variation per thumbnail click.
  const productViews: ProductView[] = [
    { id: "hero",      label: "Hero",      filter: "none",                                       transform: "none" },
    { id: "detail",    label: "Detail",    filter: "saturate(1.2) brightness(1.05)",            transform: "scale(1.15)" },
    { id: "texture",   label: "Texture",   filter: "contrast(1.15) saturate(0.9)",              transform: "scale(1.35)" },
    { id: "lit",       label: "Lit",       filter: "brightness(1.18) contrast(0.92)",           transform: "none" },
    { id: "shadowed",  label: "Shadowed",  filter: "brightness(0.85) contrast(1.10)",           transform: "none" },
    { id: "angle",     label: "Angled",    filter: "saturate(1.05)",                            transform: "rotate(-2deg) scale(1.05)" },
    { id: "macro",     label: "Macro",     filter: "contrast(1.25) saturate(1.1)",              transform: "scale(1.6) translate(-2%, 1%)" },
    { id: "muted",     label: "Muted",     filter: "saturate(0.7) brightness(1.05)",            transform: "none" },
  ];
  const activeView =
    productViews[Math.min(viewIndex, productViews.length - 1)];
  const brand = brandById(product.brandId);
  const category = categoryById(product.categoryId);
  const sub = subcategoryById(product.subcategoryId);
  const finish = productFinishLabel(product);
  const bom = useBom();
  const config = getKioskConfig();
  const inBom = bom.has(product.id);

  const goTo = (newIndex: number, dir: Direction) => {
    setDirection(dir);
    setIndex(newIndex);
  };
  const prev = () => goTo((index - 1 + items.length) % items.length, "prev");
  const next = () => goTo((index + 1) % items.length, "next");

  const handleBom = () => {
    if (inBom) {
      bom.openDrawer();
      return;
    }
    // Adding is open to everyone — auth is only required to send the BOM.
    bom.add(product.id);
    bom.openDrawer();
  };

  // Build the filter chip row from subcategory + finish + key attributes + tags
  const filterChips: string[] = [];
  if (sub?.name) filterChips.push(sub.name);
  if (finish) filterChips.push(finish);
  product.attributes.slice(0, 2).forEach((a) => {
    if (!filterChips.includes(a.value)) filterChips.push(a.value);
  });
  product.tags.slice(0, 4).forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    if (!filterChips.includes(cap)) filterChips.push(cap);
  });

  return (
    <div>
      {/* Detail area with arrows centered vertically on it */}
      <div className="relative">
        {items.length > 1 && (
          <>
            <EdgeArrow direction="left" onClick={prev} />
            <EdgeArrow direction="right" onClick={next} />
          </>
        )}

        <div
          key={product.id}
          className="grid grid-cols-1 gap-6 md:grid-cols-[1.05fr_1fr] md:gap-7 lg:gap-8"
          style={{
            animation: `${direction === "next" ? "slide-in-from-right" : "slide-in-from-left"} 320ms ease-out both`,
          }}
        >
          {/* LEFT: hero + thumbnails */}
          <div>
            <div
              className="relative aspect-square w-full overflow-hidden rounded-[24px]"
              style={{ background: product.swatch }}
            >
              {/* The active view layer — same swatch with the view's filter/transform */}
              <div
                aria-hidden
                className="absolute inset-0 transition-all duration-300 ease-out"
                style={{
                  background: product.swatch,
                  filter: activeView.filter,
                  transform: activeView.transform,
                }}
              />
              <span
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(80% 60% at 30% 0%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 60%), radial-gradient(80% 70% at 80% 100%, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0) 60%)",
                }}
              />
              <span
                aria-hidden
                className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 6px)",
                }}
              />
              {/* QR overlay bottom-right */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
                <QrOverlay seed={product.id} />
              </div>
            </div>

            {/* Thumbnail strip — different views of the SAME product, not other samples */}
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {productViews.map((v, i) => (
                <button
                  key={v.id}
                  onClick={() => setViewIndex(i)}
                  aria-pressed={i === viewIndex}
                  aria-label={`View ${v.label}`}
                  className={
                    "relative h-[64px] w-[64px] shrink-0 overflow-hidden rounded-[12px] transition active:scale-95 sm:h-[72px] sm:w-[72px] " +
                    (i === viewIndex
                      ? "ring-2 ring-[var(--color-accent)]"
                      : "ring-1 ring-[#1F1F1F]/10 hover:ring-[#1F1F1F]/25")
                  }
                >
                  <span
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background: product.swatch,
                      filter: v.filter,
                      transform: v.transform,
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: details */}
          <div className="min-w-0">
            {/* Status pills */}
            <div className="flex flex-wrap items-center gap-2">
              {category && <StatusPill label={category.name} tone="accent" />}
              <StatusPill label="In stock" tone="success" />
            </div>

            {/* Title + brand */}
            <h2 className="mt-3 text-[28px] font-semibold leading-tight text-[#1F1F1F] sm:text-[32px]">
              {product.name}
            </h2>
            {brand && (
              <div className="mt-1 text-[13px] font-light text-[#1F1F1F]/60 sm:text-[14px]">
                by{" "}
                <span className="font-medium text-[#1F1F1F]/85">
                  {brand.name}
                </span>
              </div>
            )}

            {/* Filter chip row */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {filterChips.map((c) => (
                <span
                  key={c}
                  className="rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--color-accent-deep)]"
                  style={{
                    background: "rgba(151,71,255,0.08)",
                    boxShadow: "inset 0 0 0 1px rgba(151,71,255,0.16)",
                  }}
                >
                  {c}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="mt-4 text-[13px] font-light leading-relaxed text-[#1F1F1F]/75 sm:text-[14px]">
              {product.description}
            </p>

            {/* Tabs */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-[#1F1F1F]/10 text-[12px] font-medium text-[#1F1F1F]/55 sm:text-[13px]">
              {(
                [
                  ["overview", "Overview"],
                  ["specs", "Specifications"],
                  ["media", "Media"],
                  ["applications", "Applications"],
                  ["projects", "Projects"],
                  ["reviews", "Reviews"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setTab(key)}
                  aria-pressed={tab === key}
                  className={
                    "relative pb-2.5 pt-1 transition " +
                    (tab === key
                      ? "text-[var(--color-accent)]"
                      : "hover:text-[#1F1F1F]")
                  }
                >
                  {label}
                  {tab === key && (
                    <span className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[var(--color-accent)]" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="mt-4">
              <TabPanel
                tab={tab}
                product={product}
                brand={brand}
                category={category}
                sub={sub}
              />
            </div>

            {/* Physical location card */}
            <div
              className="mt-5 overflow-hidden rounded-[18px] p-5 text-white"
              style={{
                background:
                  "linear-gradient(105deg, #6A1FC4 0%, #4D14A0 60%, #2E0976 100%)",
                boxShadow: "0 18px 40px -18px rgba(74,15,170,0.55)",
              }}
            >
              <div className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/70">
                Physical Location
              </div>
              <div className="mt-2 text-[13px] font-light text-white/90 sm:text-[14px]">
                Available at {config.display.block}
              </div>
              <div className="mt-1 text-[12px] font-light text-white/70 sm:text-[13px]">
                {formatRackLabel(config.display.block, product.location.rackId)}{" "}
                · Face {product.location.faceId} · Tray{" "}
                {product.location.trayId.replace(/^T0?/i, "")}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  onClick={handleBom}
                  disabled={inBom}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-[12px] font-medium text-white transition hover:bg-white/25 disabled:opacity-70 sm:text-[13px]"
                >
                  {inBom ? <CheckIcon /> : <PlusIcon />}
                  <span>{inBom ? "In BOM" : "Add to BOM"}</span>
                </button>
                <Link
                  href={`/product/${product.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12px] font-medium text-[var(--color-accent-deep)] transition hover:bg-white/95 sm:text-[13px]"
                >
                  <PinSmall />
                  <span>Locate Sample</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More samples strip */}
      {showMoreSamples && items.length > 1 && (
        <div className="mt-10">
          <div className="text-[14px] font-light text-[#1F1F1F]/80 sm:text-[15px]">
            More <span className="font-semibold">{moreSamplesLabel}</span>
          </div>
          <div
            className="-mx-1 mt-3 flex gap-3 overflow-x-auto px-1 pb-2 sm:gap-4"
            style={{ scrollbarWidth: "none" }}
          >
            {items.map((p, i) => {
              const active = i === index;
              return (
                <div key={p.id} className="w-[200px] shrink-0 sm:w-[220px]">
                  <SiblingCard
                    product={p}
                    active={active}
                    onSelect={() => {
                      if (i === index) return;
                      goTo(i, i > index ? "next" : "prev");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ===========================================================================
// Status pill
// ===========================================================================

function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "accent" | "success";
}) {
  const styles =
    tone === "success"
      ? {
          background: "rgba(34,197,94,0.10)",
          color: "#1F7C40",
          boxShadow: "inset 0 0 0 1px rgba(34,197,94,0.25)",
        }
      : {
          background: "rgba(151,71,255,0.10)",
          color: "var(--color-accent-deep)",
          boxShadow: "inset 0 0 0 1px rgba(151,71,255,0.22)",
        };
  return (
    <span
      className="rounded-full px-2.5 py-1 text-[10px] font-medium sm:text-[11px]"
      style={styles}
    >
      {label}
    </span>
  );
}

// ===========================================================================
// Tab content
// ===========================================================================

function TabPanel({
  tab,
  product,
  brand,
  category,
  sub,
}: {
  tab: TabKey;
  product: Product;
  brand: Brand | undefined;
  category: Category | undefined;
  sub: Subcategory | undefined;
}) {
  const brandPrefix = brand?.name.split(" ")[0] ?? "Studio";
  const fullAttributes = [
    {
      label: "Material Type",
      value: `${category?.name ?? ""}${sub ? ` — ${sub.name}` : ""}`,
    },
    { label: "Collection", value: `${brandPrefix} Series` },
    ...product.attributes,
    { label: "SKU", value: product.sku },
  ];

  if (tab === "overview") {
    return <SpecsTable attributes={fullAttributes.slice(0, 6)} />;
  }
  if (tab === "specs") {
    return <SpecsTable attributes={fullAttributes} />;
  }
  if (tab === "media") {
    return <MediaPanel product={product} />;
  }
  if (tab === "applications") {
    return <ApplicationsPanel category={category} sub={sub} />;
  }
  if (tab === "projects") {
    return (
      <PlaceholderPanel
        title="Featured projects coming soon"
        body="When designers ship spaces using this material, they'll appear here as case studies with photography and credits."
      />
    );
  }
  if (tab === "reviews") {
    return (
      <PlaceholderPanel
        title="No reviews yet"
        body="Be the first to leave a review after handling this sample. Reviews help other architects discover quality materials."
      />
    );
  }
  return null;
}

function SpecsTable({
  attributes,
}: {
  attributes: { label: string; value: string }[];
}) {
  const seen = new Set<string>();
  const rows = attributes.filter((a) => {
    if (seen.has(a.label.toLowerCase())) return false;
    seen.add(a.label.toLowerCase());
    return true;
  });
  return (
    <div
      className="overflow-hidden rounded-[14px] bg-white"
      style={{
        boxShadow:
          "0 0 0 1px rgba(151,71,255,0.10), 0 8px 22px -16px rgba(31,16,72,0.16)",
      }}
    >
      <div className="divide-y divide-[#1F1F1F]/05">
        {rows.map((a, i) => (
          <div
            key={a.label + i}
            className="grid grid-cols-[120px_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[140px_1fr]"
            style={{ borderColor: "rgba(31,31,31,0.05)" }}
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#1F1F1F]/45 sm:text-[11px]">
              {a.label}
            </span>
            <span className="text-[13px] font-medium text-[#1F1F1F] sm:text-[14px]">
              {a.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MediaPanel({ product }: { product: Product }) {
  const cells = [1.0, 0.85, 1.1, 0.92];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {cells.map((opacity, i) => (
        <div
          key={i}
          className="relative aspect-square overflow-hidden rounded-[12px]"
          style={{ background: product.swatch, opacity }}
        >
          <span
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(70% 60% at 30% 0%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 60%)",
            }}
          />
          <span className="absolute bottom-2 left-2 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1F1F1F]/75">
            {i === 0 ? "Hero" : `Variant ${i + 1}`}
          </span>
        </div>
      ))}
    </div>
  );
}

function ApplicationsPanel({
  category,
  sub,
}: {
  category: Category | undefined;
  sub: Subcategory | undefined;
}) {
  const APP_MAP: Record<string, string[]> = {
    "cat-surfaces": [
      "Kitchen islands and worktops",
      "Bathroom vanity tops",
      "Feature wall cladding",
      "Tabletops and console surfaces",
    ],
    "cat-finishes": [
      "Wall finish (interior)",
      "Ceiling finish",
      "Joinery panels",
      "Built-in furniture",
    ],
    "cat-hardware": [
      "Kitchen cabinetry",
      "Wardrobe and joinery",
      "Door furniture",
      "Drawer and panel pulls",
    ],
    "cat-textiles": [
      "Upholstery (chairs, sofas, banquettes)",
      "Drapery and full-height curtains",
      "Cushions and bolsters",
      "Acoustic panels",
    ],
    "cat-fixtures": [
      "Bathroom sanitaryware",
      "Architectural lighting",
      "Kitchen taps and spouts",
    ],
    "cat-architectural": [
      "Façade and cladding",
      "Partition walls",
      "Flooring",
      "Structural feature elements",
    ],
  };
  const list = (category && APP_MAP[category.id]) ?? [
    "General architectural and interior use",
  ];
  return (
    <div
      className="rounded-[14px] bg-white p-4 sm:p-5"
      style={{
        boxShadow:
          "0 0 0 1px rgba(151,71,255,0.10), 0 8px 22px -16px rgba(31,16,72,0.16)",
      }}
    >
      <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#1F1F1F]/45">
        Typical applications
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {list.map((line) => (
          <li
            key={line}
            className="flex items-start gap-2 text-[13px] font-light text-[#1F1F1F]/80 sm:text-[14px]"
          >
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: "var(--color-accent)" }}
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      {sub && (
        <div className="mt-4 border-t border-[#1F1F1F]/05 pt-3 text-[12px] font-light text-[#1F1F1F]/55">
          Best suited to {sub.name.toLowerCase()} installations.
        </div>
      )}
    </div>
  );
}

function PlaceholderPanel({ title, body }: { title: string; body: string }) {
  return (
    <div
      className="grid place-items-center rounded-[14px] bg-white p-8 text-center"
      style={{
        boxShadow:
          "0 0 0 1px rgba(151,71,255,0.10), 0 8px 22px -16px rgba(31,16,72,0.16)",
      }}
    >
      <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M8 5v3.5l2 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="mt-3 text-[14px] font-medium text-[#1F1F1F] sm:text-[15px]">
        {title}
      </div>
      <div className="mt-1 max-w-[42ch] text-[12px] font-light text-[#1F1F1F]/55 sm:text-[13px]">
        {body}
      </div>
    </div>
  );
}

// ===========================================================================
// Sibling card used inside "More samples"
// ===========================================================================

function SiblingCard({
  product,
  active,
  onSelect,
}: {
  product: Product;
  active: boolean;
  onSelect: () => void;
}) {
  const brand = brandById(product.brandId);
  const sub = subcategoryById(product.subcategoryId);
  const finish = productFinishLabel(product);
  const config = getKioskConfig();
  const shortRack = formatRackLabel(
    config.display.block,
    product.location.rackId
  ).replace(/^Rack\s+/i, "");
  const locLabel = `${shortRack} · ${product.location.faceId} · ${product.location.trayId}`;

  return (
    <div
      className={
        "relative flex flex-col overflow-hidden rounded-[18px] bg-white transition " +
        (active ? "ring-2 ring-[var(--color-accent)]" : "")
      }
      style={{
        boxShadow:
          "0 14px 30px -18px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.08)",
      }}
    >
      <button
        onClick={onSelect}
        className="group flex flex-1 flex-col text-left transition active:scale-[0.99]"
        aria-pressed={active}
      >
        <div
          className="relative aspect-[4/5] w-full overflow-hidden"
          style={{ background: product.swatch }}
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-16"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 100%)",
            }}
          />
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-24"
            style={{
              background:
                "linear-gradient(0deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 100%)",
            }}
          />
          <span className="absolute left-3 top-3 max-w-[70%] truncate text-[12px] font-medium text-white/95 sm:text-[13px]">
            {brand?.name}
          </span>
          <span className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full text-white/85">
            <HeartIcon />
          </span>
          <div className="absolute inset-x-3 bottom-3">
            <div className="text-[10px] font-normal uppercase tracking-[0.18em] text-white/80 sm:text-[11px]">
              {sub?.name ?? categoryById(product.categoryId)?.name}
            </div>
            <div className="mt-0.5 text-[16px] font-semibold leading-tight text-white sm:text-[17px]">
              {product.name}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-4">
          <div className="flex items-center gap-1.5 text-[11px] font-light text-[#1F1F1F]/65 sm:text-[12px]">
            <PinSmall />
            <span>{locLabel}</span>
          </div>
          <span
            className="rounded-full px-2.5 py-0.5 text-[10px] font-medium text-[var(--color-accent-deep)] sm:text-[11px]"
            style={{
              background: "rgba(151,71,255,0.08)",
              boxShadow: "inset 0 0 0 1px rgba(151,71,255,0.18)",
            }}
          >
            {finish}
          </span>
        </div>
      </button>

      <div className="px-3 pb-3 sm:px-3.5 sm:pb-3.5">
        <button
          onClick={onSelect}
          className="flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-[12px] font-medium text-white transition active:scale-[0.97] sm:text-[13px]"
          style={{
            background:
              "linear-gradient(105deg, #B07BFF 0%, #9747FF 50%, #7C2FE6 100%)",
            boxShadow: "0 6px 16px -8px rgba(151,71,255,0.45)",
          }}
        >
          <EyeIcon />
          <span>View sample</span>
        </button>
      </div>
    </div>
  );
}

// ===========================================================================
// Edge arrow
// ===========================================================================

function EdgeArrow({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={direction === "left" ? "Previous sample" : "Next sample"}
      className={
        "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[var(--color-accent-deep)] transition hover:scale-105 active:scale-95 md:grid md:h-12 md:w-12 " +
        (direction === "left" ? "-left-3 md:-left-4" : "-right-3 md:-right-4")
      }
      style={{
        boxShadow:
          "0 12px 26px -12px rgba(31,16,72,0.45), 0 0 0 1px rgba(151,71,255,0.14)",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        {direction === "left" ? (
          <path
            d="m10 4-4 4 4 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="m6 4 4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}

// ===========================================================================
// Icons
// ===========================================================================

function HeartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 13.5s-5-3.3-5-7a3 3 0 0 1 5-2.3A3 3 0 0 1 13 6.5c0 3.7-5 7-5 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinSmall() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 14s5-4.6 5-8.5A5 5 0 0 0 3 5.5C3 9.4 8 14 8 14Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <path
        d="M1.5 8s2.5-5 6.5-5 6.5 5 6.5 5-2.5 5-6.5 5-6.5-5-6.5-5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 3v10M3 8h10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <path
        d="m3 8 3 3 7-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
