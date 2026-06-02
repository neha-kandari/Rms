"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AmbientBackdrop } from "@/components/AttractChrome";
import { KioskHeader } from "@/components/KioskHeader";
import { OnScreenKeyboard } from "@/components/OnScreenKeyboard";
import { SampleProductCard } from "@/components/SampleProductCard";
import { formatRackLabel, getKioskConfig } from "@/lib/kiosk-config";
import {
  brandById,
  categoriesOf,
  categoryById,
  productFinishLabel,
  products as allProducts,
  productsAtRack,
  subcategoriesIn,
  subcategoriesOf,
  subcategoryById,
} from "@/lib/mock-data";
import type { Category, Product, Subcategory } from "@/lib/types";

/**
 * /categories — global "Browse by Category" page.
 *
 * Reached from the attract screen's "Explore Products By Category" CTA.
 * Layout:
 *   - Dark KioskHeader (location chips + back arrow)
 *   - Breadcrumb + heading "Browse by Category"
 *   - Controls: search + rack scope filter (sort pills)
 *   - Left drawer: category tree with subcategories
 *   - Main content: category cards → subcategory cards → sample cards
 *     (with breadcrumb-style drill state)
 */
// Blocks A through M, each with 4 racks. Only "Block D" is fully seeded
// with products today; the rest are listed for navigation completeness and
// will show an empty state until inventory is brought online.
const ALL_BLOCK_LETTERS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
];
const RACK_IDS_PER_BLOCK = ["R1", "R2", "R3", "R4"];
const ALL_BLOCK_NAMES = ALL_BLOCK_LETTERS.map((l) => `Block ${l}`);

export default function CategoriesBrowse() {
  const config = getKioskConfig();

  const [blockName, setBlockName] = useState<string | null>(null);
  const [rackId, setRackId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [catId, setCatId] = useState<string | null>(null);
  const [subId, setSubId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  /** True only while the sticky bar is actually pinned to the viewport top. */
  const [isPinned, setIsPinned] = useState(false);
  /** Sentinel sits 1px above the sticky bar. When it leaves the viewport,
   *  the sticky bar has just become pinned — apply the bg from that moment. */
  const stickySentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = stickySentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsPinned(!entry.isIntersecting),
      { threshold: 0, rootMargin: "0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Racks shown in the dropdown follow the selected block. If no block
  // is picked, the rack dropdown is disabled (must pick a block first).
  const rackOptionsForBlock = useMemo(() => {
    if (!blockName) return [];
    return RACK_IDS_PER_BLOCK;
  }, [blockName]);

  // Selecting a different block resets the rack picker
  const setBlockAndResetRack = (b: string | null) => {
    setBlockName(b);
    setRackId(null);
  };

  // Scope products by block / rack filter (or all)
  const scopedProducts = useMemo(() => {
    // Only Block D has inventory wired up today
    if (blockName && blockName !== config.display.block) {
      return [];
    }
    if (rackId) {
      return productsAtRack(config.clusterId, config.faceId, rackId);
    }
    return allProducts;
  }, [
    rackId,
    blockName,
    config.clusterId,
    config.faceId,
    config.display.block,
  ]);

  // Apply search on top of scope
  const searched = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return scopedProducts;
    return scopedProducts.filter((p) => {
      const b = brandById(p.brandId)?.name?.toLowerCase() ?? "";
      const c = categoryById(p.categoryId)?.name?.toLowerCase() ?? "";
      const s = subcategoryById(p.subcategoryId)?.name?.toLowerCase() ?? "";
      return (
        p.name.toLowerCase().includes(q) ||
        b.includes(q) ||
        c.includes(q) ||
        s.includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
      );
    });
  }, [scopedProducts, query]);

  const cat = catId ? categoryById(catId) : null;
  const sub = subId ? subcategoryById(subId) : null;

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#FAF8FD] text-[#1F1F1F]">
      <AmbientBackdrop />
      <KioskHeader />

      <main
        className={
          "relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col pb-16 pt-5 transition-[padding] duration-300 sm:pt-6 2xl:max-w-[1600px] " +
          (drawerOpen
            ? "px-4 sm:px-6 md:px-8"
            : "px-4 pl-24 sm:px-6 sm:pl-28 md:px-8 md:pl-32 2xl:pl-12")
        }
      >
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-normal text-[#1F1F1F]/55 sm:text-[13px]">
          <Link
            href="/"
            className="rounded-md transition hover:text-[var(--color-accent)] hover:underline"
          >
            Home
          </Link>
          <span className="text-[#1F1F1F]/30">›</span>
          <span
            className={cat ? "text-[#1F1F1F]/70" : "text-[#1F1F1F]"}
          >
            Categories
          </span>
          {cat && (
            <>
              <span className="text-[#1F1F1F]/30">›</span>
              <button
                onClick={() => {
                  setSubId(null);
                }}
                className={
                  sub ? "text-[#1F1F1F]/70 hover:underline" : "text-[#1F1F1F]"
                }
              >
                {cat.name}
              </button>
            </>
          )}
          {sub && (
            <>
              <span className="text-[#1F1F1F]/30">›</span>
              <span className="text-[#1F1F1F]">{sub.name}</span>
            </>
          )}
        </div>

        {/* Page heading */}
        <h1 className="mt-1 text-[20px] font-medium text-[var(--color-accent)] sm:text-[24px]">
          Browse <span className="text-[#1F1F1F] font-semibold">by Category</span>
        </h1>

        {/* Sentinel: invisible 1px element above the sticky bar.
            IntersectionObserver flips isPinned the moment this leaves view,
            i.e. when the sticky bar actually pins to the viewport top. */}
        <div ref={stickySentinelRef} aria-hidden className="h-px w-full" />

        {/* Search + Categories/Brands quick CTAs — sticky once pinned.
            Negative margins fully counter the parent <main>'s padding so the
            bg spans 100% width; equal positive padding keeps the inner
            content in its original column. */}
        <div
          className={`sticky top-0 z-20 mt-5 pb-3 pt-3 transition-colors duration-150 ${
            drawerOpen
              ? "-mx-4 px-4 sm:-mx-6 sm:px-6 md:-mx-8 md:px-8"
              : "-ml-24 -mr-4 pl-24 pr-4 sm:-ml-28 sm:-mr-6 sm:pl-28 sm:pr-6 md:-ml-32 md:-mr-8 md:pl-32 md:pr-8 2xl:-ml-12 2xl:pl-12"
          } ${isPinned ? "bg-[#FAF8FD]" : ""}`}
        >
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            <div className="min-w-0 flex-1">
              <SearchInput
                value={query}
                onChange={setQuery}
                onOpenKeyboard={() => setKeyboardOpen(true)}
              />
            </div>
            <div className="flex shrink-0 gap-2 sm:gap-2.5">
              <PillCTA
                active
                onClick={() => setDrawerOpen((v) => !v)}
                icon={<GridIcon />}
                label="Categories"
              />
              <PillCTA
                as="link"
                href="/brands"
                active={false}
                icon={<GridIcon />}
                label="Brands"
              />
            </div>
          </div>
        </div>

        {/* Result count + clear filters + view toggle */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] font-light text-[#1F1F1F]/55 sm:text-[13px]">
          <span>
            <span className="text-[#1F1F1F]/70">
              {searched.length} sample{searched.length === 1 ? "" : "s"}
            </span>
            {rackId && blockName
              ? ` on ${formatRackLabel(blockName, rackId)}`
              : blockName
                ? ` in ${blockName}`
                : " across every block"}
          </span>
          <div className="flex items-center gap-2">
            {(blockName || rackId || query) && (
              <button
                onClick={() => {
                  setBlockName(null);
                  setRackId(null);
                  setQuery("");
                }}
                className="rounded-full bg-[#1F1F1F]/[0.05] px-3 py-1 text-[11px] font-medium text-[#1F1F1F]/75 transition hover:bg-[#1F1F1F]/[0.08] sm:text-[12px]"
              >
                Clear filters
              </button>
            )}
            <ViewToggle value={viewMode} onChange={setViewMode} />
          </div>
        </div>

        {/* Inline drawer + main content */}
        <div className="mt-5 flex gap-5 sm:mt-6">
          {/* Drawer column — animates width on toggle */}
          <div
            className="overflow-hidden transition-[width,opacity] duration-300 ease-out"
            style={{
              width: drawerOpen ? "min(300px, 90%)" : "0px",
              opacity: drawerOpen ? 1 : 0,
              flexShrink: 0,
            }}
          >
            <InlineCategoryDrawer
              products={searched}
              catId={catId}
              subId={subId}
              onClose={() => setDrawerOpen(false)}
              onSelectCategory={(id) => {
                setCatId(id);
                setSubId(null);
              }}
              onSelectSubcategory={(id) => {
                setSubId(id);
              }}
              onReset={() => {
                setCatId(null);
                setSubId(null);
              }}
            />
          </div>

          {/* Main content */}
          <div className="min-w-0 flex-1">
            {!cat ? (
              <CategoryCardGrid
                products={searched}
                onSelect={(id) => setCatId(id)}
                viewMode={viewMode}
              />
            ) : !sub ? (
              <SubcategoryCardGrid
                category={cat}
                products={searched.filter((p) => p.categoryId === cat.id)}
                onSelect={(id) => setSubId(id)}
                viewMode={viewMode}
              />
            ) : (
              <SampleGrid
                subcategory={sub}
                products={searched.filter((p) => p.subcategoryId === sub.id)}
                viewMode={viewMode}
              />
            )}
          </div>
        </div>
      </main>

      {/* Floating Categories FAB — compact pill on the left edge */}
      {!drawerOpen && (
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label="Open category filter"
          className="fixed left-0 top-1/2 z-30 flex w-[92px] -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-r-2xl bg-white px-2 py-3.5 transition duration-200 active:translate-x-[1px]"
          style={{
            boxShadow:
              "8px 0 24px -10px rgba(151,71,255,0.45), inset -1.4px 0 0 rgba(151,71,255,0.30), inset 0 1.4px 0 rgba(151,71,255,0.30), inset 0 -1.4px 0 rgba(151,71,255,0.30)",
          }}
        >
          <span
            className="relative grid h-9 w-9 place-items-center rounded-full text-[var(--color-accent)]"
            style={{ background: "rgba(151,71,255,0.10)" }}
          >
            <span className="[&_svg]:h-4 [&_svg]:w-4">
              <GridIcon />
            </span>
            {(catId || subId) && (
              <span
                aria-hidden
                className="absolute -right-1 -top-1 grid min-h-[18px] min-w-[18px] place-items-center rounded-full bg-[var(--color-accent)] px-1 text-[10px] font-semibold leading-none text-white"
                style={{ boxShadow: "0 4px 10px -4px rgba(151,71,255,0.55)" }}
              >
                {subId ? 2 : 1}
              </span>
            )}
          </span>
          <span className="text-[11px] font-semibold leading-none text-[#1F1F1F] sm:text-[12px]">
            Categories
          </span>
        </button>
      )}

      {keyboardOpen && (
        <OnScreenKeyboard
          value={query}
          onChange={setQuery}
          onClose={() => setKeyboardOpen(false)}
          placeholder="Search categories, subcategories or samples..."
        />
      )}
    </div>
  );
}

// ===========================================================================
// Quick CTA pill (matches /local's PillCTA exactly)
// ===========================================================================

type PillCTAProps = {
  active: boolean;
  icon: React.ReactNode;
  label: string;
} & (
  | { as?: "button"; onClick: () => void; href?: never }
  | { as: "link"; href: string; onClick?: never }
);

function PillCTA(props: PillCTAProps) {
  const { active, icon, label } = props;
  const className =
    "flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-medium transition duration-200 active:scale-[0.97] sm:h-12 sm:px-6 sm:text-[14px] " +
    (active ? "text-white" : "text-[var(--color-accent)]");
  const style: React.CSSProperties = active
    ? {
        background: "linear-gradient(105deg, #9747FF 0%, #7C2FE6 100%)",
        boxShadow: "0 10px 22px -10px rgba(151,71,255,0.5)",
      }
    : {
        background: "transparent",
        boxShadow:
          "0 0 0 1.5px var(--color-accent), 0 6px 18px -12px rgba(151,71,255,0.20)",
      };
  const inner = (
    <>
      <span className="grid h-4 w-4 place-items-center sm:h-[18px] sm:w-[18px]">
        {icon}
      </span>
      <span>{label}</span>
    </>
  );
  if (props.as === "link") {
    return (
      <Link href={props.href} className={className} style={style}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      onClick={props.onClick}
      aria-pressed={active}
      className={className}
      style={style}
    >
      {inner}
    </button>
  );
}

// ===========================================================================
// Search input
// ===========================================================================

function SearchInput({
  value,
  onChange,
  onOpenKeyboard,
}: {
  value: string;
  onChange: (next: string) => void;
  onOpenKeyboard?: () => void;
}) {
  return (
    <div
      onClick={onOpenKeyboard}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpenKeyboard?.();
      }}
      className="flex h-11 w-full cursor-pointer items-center gap-3 rounded-full px-5 transition hover:shadow-[0_0_0_2px_var(--color-accent),0_8px_22px_-10px_rgba(151,71,255,0.30)] sm:h-12"
      style={{
        background: "transparent",
        boxShadow:
          "0 0 0 1.5px var(--color-accent), 0 6px 18px -10px rgba(151,71,255,0.20)",
      }}
    >
      <SearchGlyph />
      <span
        className={
          "flex-1 truncate text-[13px] sm:text-[14px] " +
          (value
            ? "font-light text-[#1F1F1F]"
            : "font-light text-[#1F1F1F]/40")
        }
      >
        {value || "Search materials, brands, finishes..."}
      </span>
      {value && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onChange("");
          }}
          className="rounded-full bg-[#1F1F1F]/[0.06] px-2.5 py-0.5 text-[11px] font-normal text-[#1F1F1F]/70 transition hover:bg-[#1F1F1F]/[0.10]"
        >
          Clear
        </button>
      )}
    </div>
  );
}

function SearchGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <circle cx="9" cy="9" r="6.25" stroke="#9747FF" strokeWidth="1.5" />
      <path
        d="m14 14 3.5 3.5"
        stroke="#9747FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ===========================================================================
// Filter dropdown — compact, click-outside-to-close
// ===========================================================================

interface DropOption<T> {
  id: T;
  label: string;
}

function FilterDropdown<T extends string | null>({
  label,
  value,
  placeholder,
  options,
  onChange,
  disabled = false,
}: {
  label: string;
  value: string | null;
  placeholder?: string;
  options: DropOption<T>[];
  onChange: (v: T) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  // Click-outside-to-close
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={
          "flex h-11 min-w-[150px] items-center justify-between gap-3 rounded-full bg-white px-4 transition active:scale-[0.985] sm:h-12 sm:min-w-[170px] sm:px-5 " +
          (disabled ? "cursor-not-allowed opacity-50" : "hover:bg-[#FAF8FD]")
        }
        style={{
          boxShadow:
            "0 0 0 1.5px var(--color-accent), 0 6px 18px -12px rgba(151,71,255,0.20)",
        }}
      >
        <span className="flex flex-col items-start leading-tight">
          <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#1F1F1F]/50 sm:text-[10px]">
            {label}
          </span>
          <span
            className={
              "text-[13px] font-medium sm:text-[14px] " +
              (value ? "text-[#1F1F1F]" : "text-[#1F1F1F]/40")
            }
          >
            {value ?? placeholder ?? ""}
          </span>
        </span>
        <span
          className="text-[var(--color-accent)] transition"
          style={{
            transform: open ? "rotate(180deg)" : undefined,
          }}
        >
          <Chevron />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-30 mt-2 max-h-[300px] min-w-full overflow-auto rounded-[14px] bg-white p-1.5"
          style={{
            boxShadow:
              "0 18px 40px -16px rgba(31,16,72,0.30), 0 0 0 1px rgba(151,71,255,0.14)",
            animation: "fade-in-up 160ms ease-out both",
          }}
        >
          {options.map((opt) => {
            const optActive = opt.label === value;
            return (
              <li key={String(opt.id) ?? "all"}>
                <button
                  type="button"
                  role="option"
                  aria-selected={optActive}
                  onClick={() => {
                    onChange(opt.id);
                    setOpen(false);
                  }}
                  className={
                    "flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2 text-left text-[13px] transition " +
                    (optActive
                      ? "bg-[var(--color-accent)]/10 text-[var(--color-accent-deep)]"
                      : "text-[#1F1F1F]/80 hover:bg-[#FAF8FD]")
                  }
                >
                  <span className="font-medium">{opt.label}</span>
                  {optActive && (
                    <span className="text-[var(--color-accent)]">
                      <TickIcon />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TickIcon() {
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

// ===========================================================================
// Inline category drawer (sidebar)
// ===========================================================================

function InlineCategoryDrawer({
  products,
  catId,
  subId,
  onSelectCategory,
  onSelectSubcategory,
  onReset,
  onClose,
}: {
  products: Product[];
  catId: string | null;
  subId: string | null;
  onSelectCategory: (catId: string) => void;
  onSelectSubcategory: (subId: string) => void;
  onReset: () => void;
  onClose: () => void;
}) {
  const [drawerQuery, setDrawerQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    catId ? { [catId]: true } : {}
  );

  const presentCategories = categoriesOf(products);
  const visible = presentCategories.filter((c) =>
    drawerQuery
      ? c.name.toLowerCase().includes(drawerQuery.toLowerCase())
      : true
  );

  return (
    <aside
      className="flex w-full flex-col self-start rounded-[20px] bg-white p-4"
      style={{
        boxShadow:
          "0 18px 40px -22px rgba(31,16,72,0.18), 0 0 0 1px rgba(151,71,255,0.08)",
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center text-[#1F1F1F]/70">
            <GridIcon />
          </span>
          <span className="text-[15px] font-medium text-[#1F1F1F]">
            Categories
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="text-[11px] font-normal text-[var(--color-accent)] underline-offset-2 hover:underline"
          >
            Reset
          </button>
          <button
            onClick={onClose}
            aria-label="Close filter"
            className="grid h-7 w-7 place-items-center rounded-full text-[#1F1F1F]/55 transition hover:bg-[#1F1F1F]/[0.06] hover:text-[#1F1F1F]"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-full bg-[#FAF8FD] px-3 py-2 ring-1 ring-[var(--color-accent)]/12">
        <SearchGlyph />
        <input
          value={drawerQuery}
          onChange={(e) => setDrawerQuery(e.target.value)}
          placeholder="Search categories..."
          className="w-full bg-transparent text-[12px] font-light text-[#1F1F1F] placeholder:text-[#1F1F1F]/40 focus:outline-none"
        />
      </div>

      <ul className="mt-3 flex flex-col gap-0.5">
        {visible.map((c) => {
          const isExpanded = expanded[c.id] ?? false;
          const isActive = catId === c.id;
          const subs = subcategoriesOf(c.id).filter((s) =>
            products.some((p) => p.subcategoryId === s.id)
          );
          return (
            <li key={c.id}>
              <div className="flex items-center gap-2 py-1.5">
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-[3px]"
                  style={{ background: c.swatch }}
                />
                <button
                  onClick={() => onSelectCategory(c.id)}
                  className={
                    "flex-1 text-left text-[13px] " +
                    (isActive
                      ? "font-medium text-[#1F1F1F]"
                      : "font-normal text-[#1F1F1F]/75 hover:text-[#1F1F1F]")
                  }
                >
                  {c.name}
                </button>
                <button
                  onClick={() =>
                    setExpanded((e) => ({ ...e, [c.id]: !isExpanded }))
                  }
                  aria-label={isExpanded ? "Collapse" : "Expand"}
                  className="grid h-5 w-5 place-items-center text-[#1F1F1F]/50 hover:text-[#1F1F1F]"
                >
                  <ChevronDown rotated={isExpanded} />
                </button>
              </div>
              {isExpanded && subs.length > 0 && (
                <ul className="ml-4 mt-0.5 flex flex-col gap-0.5 border-l border-[#1F1F1F]/8 pl-3">
                  {subs.map((s) => {
                    const subActive = subId === s.id;
                    return (
                      <li key={s.id}>
                        <button
                          onClick={() => {
                            onSelectCategory(c.id);
                            onSelectSubcategory(s.id);
                          }}
                          className="flex w-full items-center gap-2 py-1.5 text-left text-[12px]"
                        >
                          <span
                            className={
                              "grid h-4 w-4 place-items-center rounded-full ring-1 " +
                              (subActive
                                ? "ring-[var(--color-accent)] bg-[var(--color-accent)]/15"
                                : "ring-[#1F1F1F]/20")
                            }
                          >
                            {subActive && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                            )}
                          </span>
                          <span
                            className={
                              subActive
                                ? "font-medium text-[#1F1F1F]"
                                : "font-normal text-[#1F1F1F]/65"
                            }
                          >
                            {s.name}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

// ===========================================================================
// Category card grid (top level)
// ===========================================================================

function CategoryCardGrid({
  products,
  onSelect,
  viewMode,
}: {
  products: Product[];
  onSelect: (id: string) => void;
  viewMode: "grid" | "list";
}) {
  const cats = categoriesOf(products);
  if (cats.length === 0) {
    return (
      <EmptyState message="No categories match the current filters." />
    );
  }
  if (viewMode === "list") {
    return (
      <ul className="flex flex-col gap-2">
        {cats.map((c) => {
          const subs = subcategoriesIn(
            products.filter((p) => p.categoryId === c.id)
          );
          const sampleCount = products.filter(
            (p) => p.categoryId === c.id
          ).length;
          return (
            <ListRow
              key={c.id}
              onClick={() => onSelect(c.id)}
              swatch={c.swatch}
              title={c.name}
              caption={`${subs.length} subcategor${subs.length === 1 ? "y" : "ies"} · ${sampleCount} sample${sampleCount === 1 ? "" : "s"}`}
            />
          );
        })}
      </ul>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      {cats.map((c) => {
        const subs = subcategoriesIn(
          products.filter((p) => p.categoryId === c.id)
        );
        return (
          <CategoryCard
            key={c.id}
            onClick={() => onSelect(c.id)}
            swatch={c.swatch}
            title={c.name}
            subBadge={`${subs.length} Subcategor${subs.length === 1 ? "y" : "ies"}`}
          />
        );
      })}
    </div>
  );
}

// ===========================================================================
// Subcategory card grid (level 2)
// ===========================================================================

function SubcategoryCardGrid({
  category,
  products,
  onSelect,
  viewMode,
}: {
  category: Category;
  products: Product[];
  onSelect: (id: string) => void;
  viewMode: "grid" | "list";
}) {
  void category;
  const subs = subcategoriesIn(products);
  if (subs.length === 0) {
    return (
      <EmptyState message="No subcategories match the current filters." />
    );
  }
  if (viewMode === "list") {
    return (
      <ul className="flex flex-col gap-2">
        {subs.map((s) => {
          const count = products.filter((p) => p.subcategoryId === s.id).length;
          return (
            <ListRow
              key={s.id}
              onClick={() => onSelect(s.id)}
              swatch={s.swatch}
              title={s.name}
              caption={`${count} sample${count === 1 ? "" : "s"}`}
            />
          );
        })}
      </ul>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-6">
      {subs.map((s) => {
        const count = products.filter((p) => p.subcategoryId === s.id).length;
        return (
          <CategoryCard
            key={s.id}
            onClick={() => onSelect(s.id)}
            swatch={s.swatch}
            title={s.name}
            subBadge={`${count} Sample${count === 1 ? "" : "s"}`}
            compact
          />
        );
      })}
    </div>
  );
}

// ===========================================================================
// Sample grid (level 3)
// ===========================================================================

function SampleGrid({
  subcategory,
  products,
  viewMode,
}: {
  subcategory: Subcategory;
  products: Product[];
  viewMode: "grid" | "list";
}) {
  void subcategory;
  if (products.length === 0) {
    return <EmptyState message="No samples match the current filters." />;
  }
  if (viewMode === "list") {
    return (
      <ul className="flex flex-col gap-2">
        {products.map((p) => (
          <SampleListRow key={p.id} product={p} />
        ))}
      </ul>
    );
  }
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-3 @[22rem]:grid-cols-2 @[36rem]:grid-cols-3 @[52rem]:grid-cols-4 @[36rem]:gap-4">
        {products.map((p) => (
          <SampleCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

// ===========================================================================
// Card components
// ===========================================================================

function CategoryCard({
  onClick,
  swatch,
  title,
  subBadge,
  compact = false,
}: {
  onClick: () => void;
  swatch?: string;
  title: string;
  subBadge: string;
  compact?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col overflow-hidden rounded-[18px] bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-22px_rgba(31,16,72,0.28),0_0_0_1px_rgba(151,71,255,0.18)] active:scale-[0.985]"
      style={{
        boxShadow:
          "0 14px 30px -18px rgba(31,16,72,0.20), 0 0 0 1px rgba(151,71,255,0.10)",
      }}
    >
      <div
        className={
          "relative w-full overflow-hidden " +
          (compact ? "aspect-[5/3]" : "aspect-[4/3]")
        }
        style={{ background: swatch }}
      >
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 80% 15%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%), radial-gradient(80% 70% at 10% 100%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 60%)",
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
      </div>
      <div className="flex flex-col gap-2 px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <div className="text-[15px] font-semibold leading-tight tracking-[-0.005em] text-[#1F1F1F] sm:text-[17px]">
          {title}
        </div>
        <span
          className="inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[10px] font-medium text-[var(--color-accent-deep)] sm:text-[11px]"
          style={{
            background: "rgba(151,71,255,0.08)",
            boxShadow: "inset 0 0 0 1px rgba(151,71,255,0.16)",
          }}
        >
          {subBadge}
        </span>
      </div>
    </button>
  );
}

function SampleCard({ product }: { product: Product }) {
  return <SampleProductCard product={product} />;
}

// ===========================================================================
// View toggle (grid / list)
// ===========================================================================

function ViewToggle({
  value,
  onChange,
}: {
  value: "grid" | "list";
  onChange: (v: "grid" | "list") => void;
}) {
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full bg-white p-1"
      style={{
        boxShadow:
          "0 0 0 1px rgba(151,71,255,0.10), 0 4px 10px -6px rgba(31,16,72,0.10)",
      }}
    >
      <ViewToggleButton
        active={value === "grid"}
        onClick={() => onChange("grid")}
        ariaLabel="Grid view"
      >
        <GridSmallIcon />
      </ViewToggleButton>
      <ViewToggleButton
        active={value === "list"}
        onClick={() => onChange("list")}
        ariaLabel="List view"
      >
        <ListIcon />
      </ViewToggleButton>
    </div>
  );
}

function ViewToggleButton({
  active,
  onClick,
  ariaLabel,
  children,
}: {
  active: boolean;
  onClick: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={
        "grid h-8 w-8 place-items-center rounded-full transition " +
        (active ? "text-white" : "text-[#1F1F1F]/55 hover:text-[#1F1F1F]")
      }
      style={
        active
          ? {
              background:
                "linear-gradient(105deg, #9747FF 0%, #7C2FE6 100%)",
            }
          : undefined
      }
    >
      {children}
    </button>
  );
}

function GridSmallIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <rect x="1.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 4h12M2 8h12M2 12h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ===========================================================================
// List row (used in list view for categories and subcategories)
// ===========================================================================

function ListRow({
  onClick,
  swatch,
  title,
  caption,
}: {
  onClick: () => void;
  swatch?: string;
  title: string;
  caption?: string;
}) {
  return (
    <li>
      <button
        onClick={onClick}
        className="group flex w-full items-center gap-4 rounded-[14px] bg-white p-3 text-left transition active:scale-[0.99]"
        style={{
          boxShadow:
            "0 0 0 1px rgba(151,71,255,0.08), 0 6px 18px -12px rgba(31,16,72,0.18)",
        }}
      >
        <span
          className="h-14 w-14 shrink-0 rounded-[10px]"
          style={{ background: swatch }}
        />
        <span className="flex min-w-0 flex-col">
          <span className="text-[14px] font-medium text-[#1F1F1F] sm:text-[15px]">
            {title}
          </span>
          {caption && (
            <span className="text-[12px] font-light text-[#1F1F1F]/55">
              {caption}
            </span>
          )}
        </span>
        <span className="ml-auto text-[#1F1F1F]/35">
          <ChevronRight />
        </span>
      </button>
    </li>
  );
}

function SampleListRow({ product }: { product: Product }) {
  const brand = brandById(product.brandId);
  const cat = categoryById(product.categoryId);
  const config = getKioskConfig();
  const shortRack = blockName(product.location.rackId, config.display.block);
  return (
    <li>
      <Link
        href={`/product/${product.id}`}
        className="flex items-center gap-4 rounded-[14px] bg-white p-3 text-left transition active:scale-[0.99]"
        style={{
          boxShadow:
            "0 0 0 1px rgba(151,71,255,0.08), 0 6px 18px -12px rgba(31,16,72,0.18)",
        }}
      >
        <span
          className="h-16 w-20 shrink-0 rounded-[10px]"
          style={{ background: product.swatch }}
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-accent)] sm:text-[11px]">
            {brand?.name}
          </span>
          <span className="mt-0.5 text-[14px] font-medium text-[#1F1F1F] sm:text-[15px]">
            {product.name}
          </span>
          <span className="mt-0.5 text-[11px] font-light text-[#1F1F1F]/55">
            {cat?.name} · {product.sku} · {shortRack}
          </span>
        </span>
        <span className="text-[#1F1F1F]/35">
          <ChevronRight />
        </span>
      </Link>
    </li>
  );
}

function blockName(rackId: string, block: string): string {
  const letter = block.replace(/^Block\s+/i, "");
  const num = rackId.replace(/^R/i, "");
  return `${letter}${num}`;
}

function ChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="m6 4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ===========================================================================
// Empty state
// ===========================================================================

function EmptyState({ message }: { message: string }) {
  return (
    <div
      className="grid place-items-center rounded-[20px] bg-white p-10 text-center"
      style={{
        boxShadow:
          "0 18px 40px -22px rgba(31,16,72,0.18), 0 0 0 1px rgba(151,71,255,0.08)",
      }}
    >
      <div className="grid h-12 w-12 place-items-center rounded-full bg-[var(--color-accent)]/10">
        <SearchGlyph />
      </div>
      <div className="mt-4 text-[15px] font-medium text-[#1F1F1F]">
        {message}
      </div>
    </div>
  );
}

// ===========================================================================
// Icons
// ===========================================================================

function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="100%" height="100%">
      <rect x="1.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9.5" y="1.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="1.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ChevronDown({ rotated }: { rotated?: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      style={{
        transform: rotated ? "rotate(180deg)" : undefined,
        transition: "transform 0.18s",
      }}
    >
      <path
        d="m4 6 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="m4 4 8 8M12 4l-8 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

