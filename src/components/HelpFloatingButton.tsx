"use client";

import { usePathname } from "next/navigation";
import { useHelp } from "@/lib/help-store";

/**
 * Always-visible "Need help?" launcher, bottom-right on every page except the
 * attract/home screen. Sibling to the BOM floating cart (bottom-left).
 *
 * Visual: white pill with purple-tinted accent halo + headset icon.
 * The label is intentionally inline (not icon-only) so first-time visitors
 * understand its purpose at a glance — kiosk users are often new.
 */
export function HelpFloatingButton() {
  const help = useHelp();
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <button
      onClick={help.open}
      aria-label="Get help from KC staff"
      className="group fixed bottom-6 right-6 z-30 flex items-center gap-3 rounded-full pl-3 pr-5 py-2.5 text-[#1F1F1F] transition duration-200 hover:scale-[1.02] active:scale-[0.97] sm:bottom-8 sm:right-8"
      style={{
        background: "#FFFFFF",
        boxShadow:
          "0 18px 36px -14px rgba(151,71,255,0.45), inset 0 0 0 1.4px rgba(151,71,255,0.35)",
      }}
    >
      <span
        className="relative grid h-10 w-10 place-items-center rounded-full text-white"
        style={{
          background:
            "linear-gradient(135deg, #B07BFF 0%, #9747FF 55%, #7C2FE6 100%)",
          boxShadow: "0 8px 18px -10px rgba(151,71,255,0.6)",
        }}
      >
        <HeadsetIcon />
        {/* Soft live-pulse dot */}
        <span
          aria-hidden
          className="absolute -right-0.5 -top-0.5 grid h-3 w-3 place-items-center rounded-full bg-white"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#34A853]" />
        </span>
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#1F1F1F]/45">
          KC concierge
        </span>
        <span className="text-[14px] font-semibold">Need help?</span>
      </span>
    </button>
  );
}

function HeadsetIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 13v-1a8 8 0 1 1 16 0v1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect
        x="3"
        y="13"
        width="4"
        height="6"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="17"
        y="13"
        width="4"
        height="6"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M20 19v1a3 3 0 0 1-3 3h-2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
