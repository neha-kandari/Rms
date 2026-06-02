"use client";

import { useRouter } from "next/navigation";
import { getKioskConfig } from "@/lib/kiosk-config";
import { Logo } from "@/components/Logo";

/**
 * The dark purple header bar used by internal kiosk screens (e.g. /local).
 *
 * Layout: back button + KC logo on the left, location chips on the right.
 * Replaces the attract screen's centered "YOU ARE AT" treatment on screens
 * where we need a more compact navigation context.
 *
 * The back button navigates one step in browser history (router.back()) and
 * falls back to the home screen (/) when there's no previous entry — handles
 * the case where a visitor opens a deep link (e.g. a QR scan) as their first
 * page on the kiosk.
 */
export function KioskHeader({ showBack = true }: { showBack?: boolean }) {
  const config = getKioskConfig();
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div
      className="relative z-10 w-full text-white"
      style={{
        background: "linear-gradient(180deg, #1C0A33 0%, #2A1148 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-y-3 px-4 py-3 sm:px-6 sm:py-4 md:px-8">
        <div className="flex items-center gap-3 sm:gap-4">
          {showBack && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="grid h-9 w-9 place-items-center rounded-full text-white/85 transition active:translate-x-[-2px] hover:bg-white/10"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="m10 4-4 4 4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
          <Logo className="h-8 w-auto text-white sm:h-10" />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 sm:gap-x-6 md:gap-x-8">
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
    <div className="flex items-center gap-2 text-[14px] font-normal text-white sm:gap-2.5 sm:text-[16px] md:text-[18px]">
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
