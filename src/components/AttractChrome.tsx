"use client";

/**
 * Shared chrome (ambient backdrop + dark purple location bar) used by every
 * light-themed visitor-facing screen. Keeping it in one place so the attract
 * screen, Local View, etc. all stay in lock-step.
 */

import { getKioskConfig } from "@/lib/kiosk-config";

export function AmbientBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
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

export function LocationBar() {
  const config = getKioskConfig();
  return (
    <div
      className="relative z-10 w-full text-white"
      style={{
        background: "linear-gradient(180deg, #1C0A33 0%, #2A1148 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center px-5 py-3.5 text-center sm:py-4 md:py-5">
        <div className="text-[10px] font-normal uppercase tracking-[0.36em] text-white/55 sm:text-[11px] md:text-[12px]">
          You are at
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8 md:gap-x-10">
          <Chip icon={<PinIcon />} label={config.display.floor} />
          <Divider />
          <Chip icon={<BlocksIcon />} label={config.display.block} />
          <Divider />
          <Chip icon={<ShelfIcon />} label={config.display.rack} />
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
      <rect
        x="1"
        y="3"
        width="24"
        height="16"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M1 11h24" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
