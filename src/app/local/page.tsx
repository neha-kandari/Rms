"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AmbientBackdrop } from "@/components/AttractChrome";
import { KioskHeader } from "@/components/KioskHeader";
import { formatRackLabel, getKioskConfig } from "@/lib/kiosk-config";
import {
  brandById,
  brandsOf,
  categoriesOf,
  categoryById,
  productFinishLabel,
  products as allProducts,
  productsAtRack,
  racksInBlock,
  rackPrimaryCategory,
  subcategoriesIn,
  subcategoriesOf,
  subcategoryById,
} from "@/lib/mock-data";
import type { Brand, Category, Product, Subcategory } from "@/lib/types";
import { SampleDetailView } from "@/components/SampleDetailView";
import { OnScreenKeyboard } from "@/components/OnScreenKeyboard";
import { BomAddButton } from "@/components/BomAddButton";
import { SampleProductCard } from "@/components/SampleProductCard";

type Mode = "browse" | "categories" | "brands";
type ViewMode = "grid" | "list";

interface CatPath {
  catId: string | null;
  subId: string | null;
}
interface BrandPath {
  brandId: string | null;
}

// Top color stripes for rack cards, cycled per rack index.
const RACK_COLORS = [
  "#9747FF", // purple
  "#4285F4", // blue
  "#34A853", // green
  "#F4A52A", // orange
  "#EA4F5B", // red/pink
  "#06B6D4", // cyan
  "#A855F7", // violet
  "#10B981", // emerald
];

export default function LocalView() {
  const config = getKioskConfig();
  const racks = racksInBlock(config.clusterId, config.faceId);

  const [rackId, setRackId] = useState<string>(racks[0] ?? "R1");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<Mode>("browse");
  const [catPath, setCatPath] = useState<CatPath>({ catId: null, subId: null });
  const [brandPath, setBrandPath] = useState<BrandPath>({ brandId: null });
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onThisRack = useMemo(
    () => productsAtRack(config.clusterId, config.faceId, rackId),
    [config.clusterId, config.faceId, rackId]
  );

  const searched = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return onThisRack;
    return onThisRack.filter((p) => {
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
  }, [onThisRack, query]);

  const enterCategoryMode = () => {
    setMode("categories");
    setCatPath({ catId: null, subId: null });
    setBrandPath({ brandId: null });
  };
  const enterBrandMode = () => {
    setMode("brands");
    setBrandPath({ brandId: null });
    setCatPath({ catId: null, subId: null });
  };
  const exitFilterMode = () => {
    setMode("browse");
    setCatPath({ catId: null, subId: null });
    setBrandPath({ brandId: null });
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#FAF8FD] text-[#1F1F1F]">
      <AmbientBackdrop />
      <KioskHeader />

      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-16 pt-5 sm:px-6 sm:pt-6 md:px-8 2xl:max-w-[1600px]">
        {(() => {
          const selectedBrand =
            mode === "browse" && brandPath.brandId
              ? brandById(brandPath.brandId)
              : null;
          return (
            <>
              {/* Breadcrumb */}
              <TopBreadcrumb
                block={config.display.block}
                rackLabel={formatRackLabel(config.display.block, rackId)}
                brandName={selectedBrand?.name}
              />

            </>
          );
        })()}

        {/* Search + CTAs + rack toggler — sticky while scrolling */}
        <div
          className={`sticky top-0 z-20 -mx-4 mt-5 px-4 pb-3 pt-3 transition-all duration-200 sm:-mx-6 sm:px-6 md:-mx-8 md:px-8 ${
            isScrolled
              ? "bg-[#FAF8FD] shadow-[0_8px_24px_-18px_rgba(31,31,31,0.25)]"
              : ""
          }`}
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
                active={mode === "categories"}
                onClick={() =>
                  mode === "categories" ? exitFilterMode() : enterCategoryMode()
                }
                icon={<GridIcon />}
                label="Categories"
              />
              <PillCTA
                active={mode === "browse" || mode === "brands"}
                onClick={() => {
                  exitFilterMode();
                  setBrandPath({ brandId: null });
                }}
                icon={<GridIcon />}
                label="Brands"
              />
            </div>
          </div>

          {/* Rack toggler — compact pill row, below search */}
          {!(mode === "browse" && brandPath.brandId) && (
            <div className="mt-4">
              <RackCardRow
                block={config.display.block}
                racks={racks}
                current={rackId}
                onSelect={(r) => {
                  setRackId(r);
                  setBrandPath({ brandId: null });
                  setCatPath({ catId: null, subId: null });
                }}
                getCount={(r) =>
                  productsAtRack(config.clusterId, config.faceId, r).length
                }
                clusterId={config.clusterId}
                faceId={config.faceId}
              />
            </div>
          )}
        </div>

        {/* Page heading — moved below the sticky toggler */}
        <h1 className="mt-5 text-[18px] font-medium text-[var(--color-accent)] sm:text-[22px]">
          {mode === "browse" && brandPath.brandId
            ? brandById(brandPath.brandId)?.name
            : `What's On This ${formatRackLabel(config.display.block, rackId)}`}
        </h1>

        {/* Slim count + view toggle row */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <ContextLine
            mode={mode}
            brandPath={brandPath}
            catPath={catPath}
            products={searched}
          />
          <ViewToggle value={viewMode} onChange={setViewMode} />
        </div>

        {/* Content area: drawer + main */}
        <div className="mt-4 flex flex-1 gap-5">
          {mode === "categories" && (
            <CategoryDrawer
              products={searched}
              catPath={catPath}
              onSelectCategory={(catId) => setCatPath({ catId, subId: null })}
              onSelectSubcategory={(subId) =>
                setCatPath((p) => ({ catId: p.catId, subId }))
              }
              onReset={() => setCatPath({ catId: null, subId: null })}
            />
          )}

          <div className="min-w-0 flex-1">
            {mode === "browse" && (
              <BrandContent
                products={searched}
                brandPath={brandPath}
                onSelectBrand={(brandId) => setBrandPath({ brandId })}
                onClearBrand={() => setBrandPath({ brandId: null })}
                viewMode={viewMode}
              />
            )}
            {mode === "categories" && (
              <CategoryContent
                products={searched}
                catPath={catPath}
                onSelectCategory={(catId) =>
                  setCatPath({ catId, subId: null })
                }
                onSelectSubcategory={(subId) =>
                  setCatPath((p) => ({ catId: p.catId, subId }))
                }
                viewMode={viewMode}
              />
            )}
          </div>
        </div>
      </main>

      {keyboardOpen && (
        <OnScreenKeyboard
          value={query}
          onChange={setQuery}
          onClose={() => setKeyboardOpen(false)}
          placeholder="Search materials, brands, finishes..."
        />
      )}
    </div>
  );
}

// ===========================================================================
// RACK CARDS
// ===========================================================================

function TopBreadcrumb({
  block,
  rackLabel,
  brandName,
}: {
  block: string;
  rackLabel: string;
  brandName?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-normal text-[#1F1F1F]/55 sm:text-[13px]">
      <Link
        href="/"
        className="rounded-md transition hover:text-[var(--color-accent)] hover:underline"
      >
        Home
      </Link>
      <span className="text-[#1F1F1F]/30">›</span>
      <span className="text-[#1F1F1F]/70">{block}</span>
      <span className="text-[#1F1F1F]/30">›</span>
      <span className={brandName ? "text-[#1F1F1F]/70" : "text-[#1F1F1F]"}>
        {rackLabel}
      </span>
      {brandName && (
        <>
          <span className="text-[#1F1F1F]/30">›</span>
          <span className="text-[#1F1F1F]">{brandName}</span>
        </>
      )}
    </div>
  );
}

/**
 * One-line status text under the search bar — replaces the redundant
 * "Brands on this rack" / "Browse by Category" heading. Communicates the
 * current mode, drill-down depth, and result count in a single tight row.
 */
function ContextLine({
  mode,
  brandPath,
  catPath,
  products,
}: {
  mode: Mode;
  brandPath: BrandPath;
  catPath: CatPath;
  products: Product[];
}) {
  let text = "";
  if (mode === "browse") {
    if (brandPath.brandId) {
      const b = brandById(brandPath.brandId);
      const items = products.filter((p) => p.brandId === brandPath.brandId);
      text = `${b?.name ?? "Brand"} — ${items.length} sample${items.length === 1 ? "" : "s"}`;
    } else {
      const bs = brandsOf(products);
      text = `${bs.length} brand${bs.length === 1 ? "" : "s"} on this rack`;
    }
  } else if (mode === "categories") {
    if (catPath.subId) {
      const cat = catPath.catId ? categoryById(catPath.catId) : undefined;
      const sub = subcategoryById(catPath.subId);
      const items = products.filter((p) => p.subcategoryId === catPath.subId);
      text = `${cat?.name ?? ""} › ${sub?.name ?? ""} — ${items.length} sample${items.length === 1 ? "" : "s"}`;
    } else if (catPath.catId) {
      const cat = categoryById(catPath.catId);
      const subs = subcategoriesIn(
        products.filter((p) => p.categoryId === catPath.catId)
      );
      text = `${cat?.name ?? ""} — ${subs.length} subcategor${subs.length === 1 ? "y" : "ies"}`;
    } else {
      const cats = categoriesOf(products);
      text = `${cats.length} categor${cats.length === 1 ? "y" : "ies"} on this rack`;
    }
  }
  return (
    <div className="text-[12px] font-normal text-[#1F1F1F]/55 sm:text-[13px]">
      {text}
    </div>
  );
}

function RackCardRow({
  block,
  racks,
  current,
  onSelect,
  getCount,
  clusterId,
  faceId,
}: {
  block: string;
  racks: string[];
  current: string;
  onSelect: (rackId: string) => void;
  getCount: (rackId: string) => number;
  clusterId: string;
  faceId: string;
}) {
  return (
    <div
      className="-mx-1 flex gap-2 overflow-x-auto overflow-y-visible px-1 py-1.5"
      style={{ scrollbarWidth: "none" }}
    >
      {racks.map((r, i) => {
        const active = r === current;
        const label = formatRackLabel(block, r);
        const id = label.replace(/^Rack\s+/i, "");
        const count = getCount(r);
        const color = RACK_COLORS[i % RACK_COLORS.length];
        void clusterId;
        void faceId;
        return (
          <button
            key={r}
            onClick={() => onSelect(r)}
            aria-pressed={active}
            className="group relative flex h-9 shrink-0 items-center gap-2 overflow-hidden rounded-full px-3 text-left transition duration-200 active:scale-[0.97]"
            style={
              active
                ? {
                    background: "transparent",
                    boxShadow:
                      "0 0 0 1.5px var(--color-accent)",
                  }
                : {
                    background: "transparent",
                    boxShadow:
                      "0 0 0 1px rgba(151,71,255,0.25)",
                  }
            }
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{
                background: active ? "var(--color-accent)" : color,
              }}
            />
            <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#1F1F1F]/55">
              Rack
            </span>
            <span
              className={
                "text-[13px] font-semibold leading-none " +
                (active ? "text-[var(--color-accent)]" : "text-[#1F1F1F]")
              }
            >
              {id}
            </span>
            <span className="text-[10px] font-light text-[#1F1F1F]/45">
              · {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ===========================================================================
// SEARCH + QUICK CTAs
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

function PillCTA({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={
        "flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-medium transition duration-200 active:scale-[0.97] sm:h-12 sm:px-6 sm:text-[14px] " +
        (active ? "text-white" : "text-[var(--color-accent)]")
      }
      style={
        active
          ? {
              background:
                "linear-gradient(105deg, #9747FF 0%, #7C2FE6 100%)",
              boxShadow: "0 10px 22px -10px rgba(151,71,255,0.5)",
            }
          : {
              background: "transparent",
              boxShadow:
                "0 0 0 1.5px var(--color-accent), 0 6px 18px -12px rgba(151,71,255,0.20)",
            }
      }
    >
      <span className="grid h-4 w-4 place-items-center sm:h-[18px] sm:w-[18px]">
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}

function ViewToggle({
  value,
  onChange,
}: {
  value: ViewMode;
  onChange: (v: ViewMode) => void;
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
        aria-label="Grid view"
      >
        <GridIcon />
      </ViewToggleButton>
      <ViewToggleButton
        active={value === "list"}
        onClick={() => onChange("list")}
        aria-label="List view"
      >
        <ListIcon />
      </ViewToggleButton>
    </div>
  );
}

function ViewToggleButton({
  active,
  onClick,
  children,
  "aria-label": ariaLabel,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  "aria-label": string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={
        "grid h-8 w-8 place-items-center rounded-full transition [&_svg]:h-3.5 [&_svg]:w-3.5 " +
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

// ===========================================================================
// CATEGORY DRAWER
// ===========================================================================

function CategoryDrawer({
  products,
  catPath,
  onSelectCategory,
  onSelectSubcategory,
  onReset,
}: {
  products: Product[];
  catPath: CatPath;
  onSelectCategory: (catId: string) => void;
  onSelectSubcategory: (subId: string) => void;
  onReset: () => void;
}) {
  const [drawerQuery, setDrawerQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    catPath.catId ? { [catPath.catId]: true } : {}
  );

  const presentCategories = categoriesOf(products);
  const visible = presentCategories.filter((c) =>
    drawerQuery
      ? c.name.toLowerCase().includes(drawerQuery.toLowerCase())
      : true
  );

  return (
    <aside
      className="hidden w-[260px] shrink-0 self-start rounded-[20px] bg-white p-4 sm:block md:w-[280px]"
      style={{
        boxShadow:
          "0 18px 40px -22px rgba(31,16,72,0.18), 0 0 0 1px rgba(151,71,255,0.08)",
        animation: "slide-in-left 240ms ease-out both",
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
        <button
          onClick={onReset}
          className="text-[11px] font-normal text-[var(--color-accent)] underline-offset-2 hover:underline"
        >
          Reset
        </button>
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
          const isActive = catPath.catId === c.id;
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
                    const subActive = catPath.subId === s.id;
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
// BRAND DRAWER
// ===========================================================================

function BrandDrawer({
  products,
  brandPath,
  onSelectBrand,
  onReset,
}: {
  products: Product[];
  brandPath: BrandPath;
  onSelectBrand: (brandId: string) => void;
  onReset: () => void;
}) {
  const [drawerQuery, setDrawerQuery] = useState("");
  const presentBrands = brandsOf(products);
  const visible = presentBrands.filter((b) =>
    drawerQuery
      ? b.name.toLowerCase().includes(drawerQuery.toLowerCase())
      : true
  );

  return (
    <aside
      className="hidden w-[260px] shrink-0 self-start rounded-[20px] bg-white p-4 sm:block md:w-[280px]"
      style={{
        boxShadow:
          "0 18px 40px -22px rgba(31,16,72,0.18), 0 0 0 1px rgba(151,71,255,0.08)",
        animation: "slide-in-left 240ms ease-out both",
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center text-[#1F1F1F]/70">
            <GridIcon />
          </span>
          <span className="text-[15px] font-medium text-[#1F1F1F]">
            Brands
          </span>
        </div>
        <button
          onClick={onReset}
          className="text-[11px] font-normal text-[var(--color-accent)] underline-offset-2 hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-full bg-[#FAF8FD] px-3 py-2 ring-1 ring-[var(--color-accent)]/12">
        <SearchGlyph />
        <input
          value={drawerQuery}
          onChange={(e) => setDrawerQuery(e.target.value)}
          placeholder="Search brands..."
          className="w-full bg-transparent text-[12px] font-light text-[#1F1F1F] placeholder:text-[#1F1F1F]/40 focus:outline-none"
        />
      </div>

      <ul className="mt-3 flex flex-col gap-0.5">
        {visible.map((b) => {
          const active = brandPath.brandId === b.id;
          const count = products.filter((p) => p.brandId === b.id).length;
          return (
            <li key={b.id}>
              <button
                onClick={() => onSelectBrand(b.id)}
                className="flex w-full items-center gap-2 py-2 text-left text-[13px]"
              >
                <span
                  className={
                    "grid h-4 w-4 place-items-center rounded-full ring-1 " +
                    (active
                      ? "ring-[var(--color-accent)] bg-[var(--color-accent)]/15"
                      : "ring-[#1F1F1F]/20")
                  }
                >
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  )}
                </span>
                <span
                  className={
                    "flex-1 " +
                    (active
                      ? "font-medium text-[#1F1F1F]"
                      : "font-normal text-[#1F1F1F]/75")
                  }
                >
                  {b.name}
                </span>
                <span className="text-[10px] text-[#1F1F1F]/40">{count}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

// ===========================================================================
// CONTENT — BROWSE MODE
// ===========================================================================

function BrowseContent({
  products,
  viewMode,
}: {
  products: Product[];
  viewMode: ViewMode;
}) {
  if (products.length === 0) {
    return <EmptyState message="No samples on this rack right now." />;
  }
  return <SampleListing products={products} viewMode={viewMode} />;
}

// ===========================================================================
// CONTENT — CATEGORY DRILL-DOWN
// ===========================================================================

function CategoryContent({
  products,
  catPath,
  onSelectCategory,
  onSelectSubcategory,
  viewMode,
}: {
  products: Product[];
  catPath: CatPath;
  onSelectCategory: (catId: string) => void;
  onSelectSubcategory: (subId: string) => void;
  viewMode: ViewMode;
}) {
  const cat = catPath.catId ? categoryById(catPath.catId) : null;
  const sub = catPath.subId ? subcategoryById(catPath.subId) : null;

  if (!cat) {
    const cats = categoriesOf(products);
    return (
      <CategoryCardGrid
        categories={cats}
        products={products}
        onSelect={onSelectCategory}
        viewMode={viewMode}
      />
    );
  }

  if (!sub) {
    const subs = subcategoriesIn(
      products.filter((p) => p.categoryId === cat.id)
    );
    return (
      <div>
        <SubcrumbBar
          parts={[
            { label: cat.name, onClick: () => onSelectCategory(cat.id) },
          ]}
        />
        <SubcategoryCardGrid
          subcategories={subs}
          products={products.filter((p) => p.categoryId === cat.id)}
          onSelect={onSelectSubcategory}
          viewMode={viewMode}
        />
      </div>
    );
  }

  const items = products.filter((p) => p.subcategoryId === sub.id);
  return (
    <div>
      <SubcrumbBar
        parts={[
          { label: cat.name, onClick: () => onSelectCategory(cat.id) },
          { label: sub.name },
        ]}
      />
      {items.length === 0 ? (
        <EmptyState message="No samples in this subcategory on the current rack." />
      ) : (
        <SampleListing products={items} viewMode={viewMode} />
      )}
    </div>
  );
}

// ===========================================================================
// CONTENT — BRAND DRILL-DOWN
// ===========================================================================

function BrandContent({
  products,
  brandPath,
  onSelectBrand,
  onClearBrand,
  viewMode,
}: {
  products: Product[];
  brandPath: BrandPath;
  onSelectBrand: (brandId: string) => void;
  onClearBrand: () => void;
  viewMode: ViewMode;
}) {
  const brand = brandPath.brandId ? brandById(brandPath.brandId) : null;

  if (!brand) {
    const presentBrands = brandsOf(products);
    return (
      <BrandCardGrid
        brands={presentBrands}
        products={products}
        onSelect={onSelectBrand}
        viewMode={viewMode}
      />
    );
  }

  // Full brand catalogue across all racks — the brand detail view shows
  // the brand's entire range (not just samples on the current rack).
  const allBrandItems = allProducts.filter((p) => p.brandId === brand.id);

  return (
    <div>
      {allBrandItems.length === 0 ? (
        <EmptyState message="No samples from this brand are catalogued yet." />
      ) : (
        <BrandDetailView
          brand={brand}
          items={allBrandItems}
          viewMode={viewMode}
        />
      )}
    </div>
  );
}

/**
/**
 * BrandDetailView — thin wrapper around the shared SampleDetailView.
 * The brand's catalogue is the carousel; the label below "More" is
 * "Samples From this brand".
 */
function BrandDetailView({
  brand,
  items,
  viewMode,
}: {
  brand: Brand;
  items: Product[];
  viewMode: ViewMode;
}) {
  void brand;
  void viewMode;
  return (
    <SampleDetailView items={items} moreSamplesLabel="Samples From this brand" />
  );
}

// ===========================================================================
// SECTION HEADER PIECES
// ===========================================================================

/**
 * Inline sub-crumb shown above drill-down content (category → subcategory →
 * samples, or Brands → brand detail). Keeps drill state visible without
 * adding a heavy heading.
 */
function SubcrumbBar({
  parts,
}: {
  parts: { label: string; onClick?: () => void }[];
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-1.5 text-[12px] font-normal text-[#1F1F1F]/55 sm:text-[13px]">
      {parts.map((p, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {p.onClick ? (
            <button
              onClick={p.onClick}
              className="rounded-md transition hover:text-[var(--color-accent)] hover:underline"
            >
              {p.label}
            </button>
          ) : (
            <span className="text-[#1F1F1F]">{p.label}</span>
          )}
          {i < parts.length - 1 && (
            <span className="text-[#1F1F1F]/30">›</span>
          )}
        </span>
      ))}
    </div>
  );
}

// ===========================================================================
// CARD GRIDS
// ===========================================================================

function CategoryCardGrid({
  categories: cats,
  products,
  onSelect,
  viewMode,
}: {
  categories: Category[];
  products: Product[];
  onSelect: (id: string) => void;
  viewMode: ViewMode;
}) {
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

function SubcategoryCardGrid({
  subcategories: subs,
  products,
  onSelect,
  viewMode,
}: {
  subcategories: Subcategory[];
  products: Product[];
  onSelect: (id: string) => void;
  viewMode: ViewMode;
}) {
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

function BrandCardGrid({
  brands: bs,
  products,
  onSelect,
  viewMode,
}: {
  brands: Brand[];
  products: Product[];
  onSelect: (id: string) => void;
  viewMode: ViewMode;
}) {
  if (viewMode === "list") {
    return (
      <ul className="flex flex-col gap-2">
        {bs.map((b) => {
          const count = products.filter((p) => p.brandId === b.id).length;
          return (
            <ListRow
              key={b.id}
              onClick={() => onSelect(b.id)}
              swatch={brandHeroSwatch(b)}
              title={b.name}
              caption={`${brandTagsFor(b).join(" · ")} · ${count} sample${count === 1 ? "" : "s"}`}
            />
          );
        })}
      </ul>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      {bs.map((b) => {
        const count = allProducts.filter((p) => p.brandId === b.id).length;
        return (
          <BrandHeroCard
            key={b.id}
            brand={b}
            tags={brandTagsFor(b)}
            count={count}
            onClick={() => onSelect(b.id)}
          />
        );
      })}
    </div>
  );
}

/**
 * Brand card — visual identity for a brand on this rack.
 *
 * Anatomy (bottom→top in z order):
 *   - White card with a soft purple-tinted multi-layer shadow
 *   - Hero panel: deterministic per-brand gradient, layered light & dark
 *     radials, and a faint diagonal noise texture for material feel
 *   - Logo badge anchored bottom-left of the hero, on top of the image
 *   - Content area: brand name, tag pills, and a single emphasised
 *     "N products" footer (no ratings — removed per spec)
 *
 * Hover/active states lift the card subtly to suggest tactility.
 */
function BrandHeroCard({
  brand,
  tags,
  count,
  onClick,
}: {
  brand: Brand;
  tags: string[];
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col overflow-hidden rounded-[20px] bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-24px_rgba(31,16,72,0.30),0_0_0_1px_rgba(151,71,255,0.18)] active:scale-[0.985]"
      style={{
        boxShadow:
          "0 18px 40px -22px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.10)",
      }}
    >
      {/* Hero swatch */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ background: brandHeroSwatch(brand) }}
      >
        {/* Highlight + vignette for depth */}
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 80% 15%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%), radial-gradient(80% 70% at 10% 100%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 60%)",
          }}
        />
        {/* Subtle diagonal grain — gives the material card a tactile feel */}
        <span
          aria-hidden
          className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 6px)",
          }}
        />
        {/* Soft inner edge — frames the hero */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[20px]"
          style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.10)" }}
        />

        {/* Logo badge — anchored bottom-left on the image */}
        <span
          className="absolute bottom-3 left-3 grid h-12 w-12 place-items-center overflow-hidden rounded-[12px] bg-white transition group-hover:scale-105 sm:bottom-3.5 sm:left-3.5 sm:h-14 sm:w-14"
          style={{
            boxShadow:
              "0 10px 22px -10px rgba(31,16,72,0.50), 0 0 0 2px #FFFFFF",
          }}
        >
          <span
            className="relative grid h-full w-full place-items-center rounded-[9px] text-[13px] font-semibold text-white sm:text-[15px]"
            style={{ background: brandLogoSwatch(brand) }}
          >
            {/* Inner highlight on the logo for slight depth */}
            <span
              aria-hidden
              className="absolute inset-0 rounded-[9px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 60%)",
              }}
            />
            <span className="relative">
              {brand.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </span>
          </span>
        </span>
      </div>

      <div className="flex flex-col gap-3 px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-5">
        {/* Brand name */}
        <div className="truncate text-[17px] font-semibold leading-tight tracking-[-0.005em] text-[#1F1F1F] sm:text-[19px]">
          {brand.name}
        </div>

        {/* Tag pills */}
        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--color-accent-deep)] sm:text-[12px]"
                style={{
                  background: "rgba(151,71,255,0.08)",
                  boxShadow: "inset 0 0 0 1px rgba(151,71,255,0.16)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Product count — emphasised, no rating */}
        <div className="mt-1 flex items-center justify-between border-t border-[#1F1F1F]/06 pt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[22px] font-semibold leading-none text-[#1F1F1F] sm:text-[24px]">
              {count}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#1F1F1F]/55 sm:text-[11px]">
              {count === 1 ? "Product" : "Products"}
            </span>
          </div>
          <span
            className="grid h-8 w-8 place-items-center rounded-full text-[var(--color-accent)]"
            style={{ background: "rgba(151,71,255,0.10)" }}
          >
            <BoxIcon />
          </span>
        </div>
      </div>
    </button>
  );
}

function brandHeroSwatch(b: Brand): string {
  // Deterministic palette per brand id so the hero is consistent.
  const palettes = [
    "linear-gradient(135deg, #2a223a 0%, #6b3c66 60%, #9747FF 120%)",
    "linear-gradient(135deg, #1b2b3a 0%, #3f5670 60%, #7895b6 120%)",
    "linear-gradient(135deg, #4a3a23 0%, #8b6e3f 60%, #d6b16b 120%)",
    "linear-gradient(135deg, #1e2818 0%, #4a5a3b 60%, #8aa672 120%)",
    "linear-gradient(135deg, #2d1830 0%, #6b3c66 60%, #b07bff 120%)",
    "linear-gradient(135deg, #2c241d 0%, #5a3a23 60%, #b3895d 120%)",
    "linear-gradient(135deg, #14241c 0%, #2f4a3a 60%, #6b8b73 120%)",
    "linear-gradient(135deg, #261509 0%, #5a3a23 60%, #a07258 120%)",
  ];
  const idx =
    Math.abs(
      Array.from(b.id).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0)
    ) % palettes.length;
  return palettes[idx];
}

function brandLogoSwatch(b: Brand): string {
  const palettes = [
    "linear-gradient(135deg, #9747FF, #6A1FC4)",
    "linear-gradient(135deg, #4285F4, #1E4FCC)",
    "linear-gradient(135deg, #34A853, #1A6B30)",
    "linear-gradient(135deg, #F4A52A, #B86F0F)",
    "linear-gradient(135deg, #EA4F5B, #9C1E2A)",
    "linear-gradient(135deg, #06B6D4, #036985)",
    "linear-gradient(135deg, #A855F7, #6622BD)",
    "linear-gradient(135deg, #10B981, #07684A)",
  ];
  const idx =
    Math.abs(
      Array.from(b.id).reduce((h, c) => (h * 17 + c.charCodeAt(0)) >>> 0, 0)
    ) % palettes.length;
  return palettes[idx];
}

/** Pick the categories this brand has products in, as short tag strings. */
function brandTagsFor(b: Brand): string[] {
  const catIds = new Set(
    allProducts.filter((p) => p.brandId === b.id).map((p) => p.categoryId)
  );
  return Array.from(catIds)
    .map((id) => categoryById(id)?.name)
    .filter((x): x is string => !!x)
    .slice(0, 3);
}

// ---------------------------------------------------------------------------
// Generic card used for category / subcategory / brand
// ---------------------------------------------------------------------------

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
        {/* Highlight + vignette */}
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 80% 15%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%), radial-gradient(80% 70% at 10% 100%, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 60%)",
          }}
        />
        {/* Diagonal grain */}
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

// ===========================================================================
// SAMPLE LISTING (grid + list)
// ===========================================================================

function SampleListing({
  products,
  viewMode,
}: {
  products: Product[];
  viewMode: ViewMode;
}) {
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

function SampleCard({ product }: { product: Product }) {
  return <SampleProductCard product={product} />;
}

function SampleListRow({ product }: { product: Product }) {
  const brand = brandById(product.brandId);
  const cat = categoryById(product.categoryId);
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
            {cat?.name} · {product.sku} · Tray{" "}
            {product.location.trayId.replace(/^T0?/i, "")}
          </span>
        </span>
        <span className="flex items-center gap-2">
          <BomAddButton productId={product.id} iconOnly />
          <span className="text-[#1F1F1F]/35">
            <ChevronRight />
          </span>
        </span>
      </Link>
    </li>
  );
}

// ===========================================================================
// EMPTY STATE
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
// ICONS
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

function ListIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="100%" height="100%">
      <path
        d="M2 4h12M2 8h12M2 12h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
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

function BoxIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path
        d="M2 5l6-3 6 3-6 3-6-3ZM2 5v6l6 3M14 5v6l-6 3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}


