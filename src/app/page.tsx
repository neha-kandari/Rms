"use client";

import Link from "next/link";
import { getKioskConfig } from "@/lib/kiosk-config";
import { brands, categories, productsAt } from "@/lib/mock-data";
import { Logo } from "@/components/Logo";

/**
 * Attract screen — the first thing a visitor sees.
 *
 * Layered for visual depth:
 *   1. Aurora blooms in the background (soft purple radials)
 *   2. Faint architectural grid for texture
 *   3. A slow-drifting ambient orb
 *   4. The actual content: location bar, hero, three action cards, brands ribbon
 *
 * Fluid responsive (mobile / tablet / desktop).
 */
export default function AttractScreen() {
  const config = getKioskConfig();
  const localProducts = productsAt(config.clusterId, config.faceId);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#FAF8FD] text-[#1F1F1F]">
      <AmbientBackdrop />

      <LocationBar
        floor={config.display.floor}
        block={config.display.block}
        rack={config.display.rack}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-[860px] flex-1 flex-col items-center px-5 pt-10 sm:px-8 sm:pt-14 md:px-10 md:pt-16">
        <Hero node={config.node} />

        <div className="mt-8 flex w-full flex-col gap-4 sm:mt-12 sm:gap-5 md:mt-14 md:gap-6">
          <DiscoveryCard
            href="/local"
            title="What's In This Rack"
            description={`See all materials available in ${config.display.rack}, organised by level.`}
            badge={`${localProducts.length} materials on this face`}
            gradient="linear-gradient(105deg, #C660FF 0%, #8A36E3 48%, #6A1FC4 100%)"
            glow="rgba(151,71,255,0.55)"
            icon={<RackIcon />}
            tone="bright"
            preview={<RackPreviewDots count={localProducts.length} />}
            animate
          />
          <DiscoveryCard
            href="/categories"
            title="Explore Products By Category"
            description="Browse materials across all racks and locations."
            badge={`${categories.length} categories`}
            gradient="linear-gradient(105deg, #7C3CFE 0%, #5D26E0 50%, #3E11C0 100%)"
            glow="rgba(124,60,254,0.5)"
            icon={<CategoryIcon />}
            tone="electric"
            preview={<CategoryPreviewGrid />}
          />
          <DiscoveryCard
            href="/brands"
            title="Explore Products By Brand"
            description="Find materials by manufacturer and collection."
            badge={`${brands.length} brand partners`}
            gradient="linear-gradient(105deg, #4E1B5B 0%, #2C0E3C 60%, #11051C 100%)"
            glow="rgba(78,27,91,0.55)"
            icon={<SearchIcon />}
            tone="deep"
            preview={<BrandPreviewStack />}
          />
        </div>
      </main>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Ambient backdrop — layered, low-contrast
// ---------------------------------------------------------------------------

function AmbientBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Aurora blooms */}
      <div
        className="absolute -top-40 -left-32 h-[560px] w-[560px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(151,71,255,0.22), rgba(151,71,255,0))",
          animation: "float-orb 14s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -bottom-48 -right-24 h-[640px] w-[640px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(106,45,204,0.20), rgba(106,45,204,0))",
          animation: "float-orb-slow 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(176,123,255,0.14), rgba(176,123,255,0))",
        }}
      />

      {/* Architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(31,31,31,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(31,31,31,0.4) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 80%)",
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Top location bar
// ---------------------------------------------------------------------------

function LocationBar({
  floor,
  block,
  rack,
}: {
  floor: string;
  block: string;
  rack: string;
}) {
  return (
    <div
      className="relative z-10 w-full text-white"
      style={{
        background:
          "linear-gradient(180deg, #1C0A33 0%, #2A1148 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 py-3.5 text-center sm:py-4 md:py-5">
        <div className="text-[10px] font-normal uppercase tracking-[0.36em] text-white/55 sm:text-[11px] md:text-[12px]">
          You are at
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8 md:gap-x-10">
          <Chip icon={<PinIcon />} label={floor} />
          <Divider />
          <Chip icon={<BlocksIcon />} label={block} />
          <Divider />
          <Chip icon={<ShelfIcon />} label={rack} />
        </div>
      </div>
    </div>
  );
}

function Chip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 text-[15px] font-normal text-white sm:gap-2.5 sm:text-[17px] md:text-[20px]">
      <span className="grid h-5 w-5 place-items-center text-white sm:h-6 sm:w-6 md:h-7 md:w-7">
        {icon}
      </span>
      <span>{label}</span>
    </div>
  );
}

function Divider() {
  return <span className="hidden h-7 w-px bg-white/25 sm:block" />;
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

function Hero({ node }: { node: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Logo
        className="h-12 w-auto text-[#1A1A1A] drop-shadow-[0_8px_24px_rgba(31,16,72,0.18)] sm:h-14 md:h-16"
      />
      <div className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.42em] text-[var(--color-accent)] sm:text-[11px]">
        Knowledge Center
      </div>

      <h1
        className="mt-8 leading-[1.05] tracking-[0.01em] text-[#1F1F1F] sm:mt-10"
        style={{ fontSize: "clamp(22px, 4.4vw, 40px)" }}
      >
        <span className="font-normal">Welcome To </span>
        <span className="font-semibold">{node}</span>
      </h1>

      <p className="mt-2 text-[14px] font-medium text-[var(--color-accent)] sm:text-[15px] md:text-[17px]">
        Choose Your Discovery Mode Below
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Discovery card — the action hero
// ---------------------------------------------------------------------------

function DiscoveryCard({
  href,
  title,
  description,
  badge,
  gradient,
  glow,
  icon,
  preview,
  animate = false,
}: {
  href: string;
  title: string;
  description: string;
  badge: string;
  gradient: string;
  glow: string;
  icon: React.ReactNode;
  tone: "bright" | "electric" | "deep";
  preview: React.ReactNode;
  animate?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group relative isolate flex items-center gap-4 overflow-hidden rounded-[22px] px-5 py-5 text-white transition duration-200 active:scale-[0.985] sm:gap-6 sm:rounded-[26px] sm:px-6 sm:py-6 md:gap-8 md:rounded-[32px] md:px-8 md:py-7"
      style={{
        background: gradient,
        boxShadow: `0 26px 60px -22px ${glow}, 0 10px 24px -14px rgba(0,0,0,0.4), inset 0 1px 0 0 rgba(255,255,255,0.18)`,
      }}
    >
      {/* Top highlight gloss */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background:
            "radial-gradient(120% 70% at 20% -10%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%)",
        }}
      />

      {/* Idle sheen sweep — only on the first (priority) card */}
      {animate && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
            animation: "card-sheen 5.5s ease-in-out 1.2s infinite",
          }}
        />
      )}

      {/* Icon well */}
      <span
        className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white sm:h-[64px] sm:w-[64px] md:h-[76px] md:w-[76px]"
        style={{
          boxShadow:
            "inset 0 -3px 8px rgba(106,45,204,0.18), 0 12px 24px -10px rgba(0,0,0,0.35), 0 0 0 5px rgba(255,255,255,0.18)",
        }}
      >
        <span className="text-[var(--color-accent-deep)] [&_svg]:h-6 [&_svg]:w-6 sm:[&_svg]:h-7 sm:[&_svg]:w-7 md:[&_svg]:h-8 md:[&_svg]:w-8">
          {icon}
        </span>
      </span>

      {/* Text + badge */}
      <span className="relative flex min-w-0 flex-1 flex-col">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[9px] font-normal uppercase tracking-[0.18em] text-white/85 ring-1 ring-white/15 sm:text-[10px]">
          <span className="h-1 w-1 rounded-full bg-white/70" />
          {badge}
        </span>
        <span className="mt-2 text-[16px] font-medium leading-tight sm:text-[19px] md:text-[22px]">
          {title}
        </span>
        <span className="mt-1 text-[11px] font-light text-white/80 sm:text-[12px] md:mt-1.5 md:text-[13px]">
          {description}
        </span>
      </span>

      {/* Preview hint (mid-card visual) */}
      <span className="relative hidden self-stretch items-center pr-2 md:flex">
        {preview}
      </span>

      {/* Chevron in its own button */}
      <span
        className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-white/25 transition group-active:translate-x-[2px] group-active:bg-white/25 sm:h-11 sm:w-11 md:h-12 md:w-12"
        style={{ background: "rgba(255,255,255,0.14)" }}
      >
        <Chevron />
      </span>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Card preview mini-visuals (rendered to the right inside each card on md+)
// ---------------------------------------------------------------------------

function RackPreviewDots({ count }: { count: number }) {
  // 5 stacked material chips
  const swatches = [
    "linear-gradient(135deg, #efece6, #d8cfbe)",
    "linear-gradient(135deg, #2f4a3a, #14241c)",
    "linear-gradient(135deg, #c9b89a, #a78f6c)",
    "linear-gradient(135deg, #d6b16b, #856321)",
    "linear-gradient(135deg, #5a3a23, #261509)",
  ];
  return (
    <span className="flex items-center gap-2">
      <span className="flex -space-x-2">
        {swatches.slice(0, Math.min(5, count)).map((s, i) => (
          <span
            key={i}
            className="h-7 w-7 rounded-full ring-2 ring-white/70"
            style={{ background: s }}
          />
        ))}
      </span>
    </span>
  );
}

function CategoryPreviewGrid() {
  return (
    <span className="grid grid-cols-3 gap-1.5">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="h-3 w-3 rounded-[3px] bg-white/40"
          style={{ opacity: 0.4 + (i % 3) * 0.18 }}
        />
      ))}
    </span>
  );
}

function BrandPreviewStack() {
  return (
    <span className="flex flex-col gap-1.5">
      {[14, 22, 18].map((w, i) => (
        <span
          key={i}
          className="h-[5px] rounded-full bg-white/35"
          style={{ width: `${w * 2}px` }}
        />
      ))}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
      <path
        d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function BlocksIcon() {
  // A stacked-rows shelf: outer frame with 3 internal horizontal rows,
  // each row marked with small vertical ticks (suggesting items on a shelf).
  return (
    <svg viewBox="0 0 26 22" fill="none" className="h-full w-full">
      <rect
        x="1"
        y="2"
        width="24"
        height="18"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M1 8h24M1 14h24" stroke="currentColor" strokeWidth="1.5" />
      {/* Row ticks — vertical strokes representing items */}
      <path
        d="M5 4v2 M9 4v2 M13 4v2 M17 4v2 M21 4v2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M5 10v2 M9 10v2 M13 10v2 M17 10v2 M21 10v2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M5 16v2 M9 16v2 M13 16v2 M17 16v2 M21 16v2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ShelfIcon() {
  return (
    <svg viewBox="0 0 26 22" fill="none" className="h-full w-full">
      <rect x="1" y="3" width="24" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1 11h24" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function RackIcon() {
  return (
    <svg viewBox="0 0 34 34" fill="none">
      <rect x="3" y="3" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M3 12h28M3 22h28" stroke="currentColor" strokeWidth="2" />
      <path d="M12 3v28M22 3v28" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function CategoryIcon() {
  return (
    <svg viewBox="0 0 34 34" fill="none">
      <rect x="4" y="4" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="19" y="4" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="19" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="19" y="19" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none">
      <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="m22 22 6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Chevron() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 22 22"
      fill="none"
      className="text-white sm:h-5 sm:w-5 md:h-6 md:w-6"
    >
      <path
        d="m8 5 7 6-7 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
