"use client";

import { useEffect, useState } from "react";
import { useHelp } from "@/lib/help-store";
import { getKioskConfig } from "@/lib/kiosk-config";

/**
 * Slide-in Help drawer (mirrors BomDrawer's visual language).
 *
 * Visitor flows:
 *   1. "I just need a quick answer" → tap a quick-reason chip to express intent
 *      (chip flashes a soft confirmation; in production this would send a
 *      lightweight ping to the concierge dashboard).
 *   2. "Get me someone now" → tap a concierge card's Call button (tel:) or the
 *      large "Call reception" CTA at the bottom.
 *
 * Mocked concierge roster lives here for now; in production this would come
 * from the staff service with live presence.
 */

type Status = "available" | "busy" | "away";

interface Concierge {
  id: string;
  name: string;
  role: string;
  zone: string;
  status: Status;
  phone: string;
  initials: string;
  accent: string;
}

const CONCIERGES: Concierge[] = [
  {
    id: "c-aria",
    name: "Aria Mehta",
    role: "Materials specialist",
    zone: "Floor 3 · Surfaces",
    status: "available",
    phone: "+919876500001",
    initials: "AM",
    accent: "linear-gradient(135deg, #B07BFF 0%, #7C2FE6 100%)",
  },
  {
    id: "c-rohan",
    name: "Rohan Sethi",
    role: "Brand curator",
    zone: "Floor 3 · Brands",
    status: "available",
    phone: "+919876500002",
    initials: "RS",
    accent: "linear-gradient(135deg, #4285F4 0%, #1A56DB 100%)",
  },
  {
    id: "c-meera",
    name: "Meera Iyer",
    role: "Sample retrieval",
    zone: "Floor 2 · Vault",
    status: "busy",
    phone: "+919876500003",
    initials: "MI",
    accent: "linear-gradient(135deg, #F4A52A 0%, #C97A0F 100%)",
  },
];

const RECEPTION_PHONE = "+912233445566";

const QUICK_REASONS = [
  "Find a material",
  "Locate a brand",
  "Sample retrieval",
  "Floor directions",
  "Ask anything",
] as const;

export function HelpDrawer() {
  const help = useHelp();
  const config = getKioskConfig();
  const [pingedReason, setPingedReason] = useState<string | null>(null);

  // Body scroll lock + ESC to close
  useEffect(() => {
    if (!help.isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") help.close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [help]);

  // Reset transient state when re-opened
  useEffect(() => {
    if (help.isOpen) setPingedReason(null);
  }, [help.isOpen]);

  const pingReason = (reason: string) => {
    setPingedReason(reason);
    // In production: POST a low-priority ping to the concierge dashboard.
    // Visual feedback only here.
    window.setTimeout(() => setPingedReason((r) => (r === reason ? null : r)), 1800);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden={!help.isOpen}
        onClick={help.close}
        className={
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 " +
          (help.isOpen ? "opacity-100" : "pointer-events-none opacity-0")
        }
      />

      {/* Panel */}
      <aside
        aria-hidden={!help.isOpen}
        aria-label="Help & concierge"
        className={
          "fixed right-0 top-0 z-50 flex h-[100dvh] w-full max-w-[460px] flex-col bg-[#FAF8FD] text-[#1F1F1F] shadow-[-20px_0_60px_-20px_rgba(31,16,72,0.35)] transition-transform duration-300 ease-out " +
          (help.isOpen ? "translate-x-0" : "translate-x-full")
        }
      >
        <Header onClose={help.close} node={config.node} />

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* Quick reasons */}
          <section>
            <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#1F1F1F]/45">
              I&apos;m looking for help with…
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_REASONS.map((reason) => {
                const pinged = pingedReason === reason;
                return (
                  <button
                    key={reason}
                    onClick={() => pingReason(reason)}
                    className={
                      "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium transition active:scale-[0.97] sm:text-[13px] " +
                      (pinged
                        ? "text-white"
                        : "text-[var(--color-accent)]")
                    }
                    style={
                      pinged
                        ? {
                            background:
                              "linear-gradient(105deg, #B07BFF 0%, #9747FF 60%, #7C2FE6 100%)",
                            boxShadow:
                              "0 8px 20px -10px rgba(151,71,255,0.55)",
                          }
                        : {
                            background: "#FFFFFF",
                            boxShadow:
                              "inset 0 0 0 1.2px rgba(151,71,255,0.30), 0 4px 14px -10px rgba(31,16,72,0.20)",
                          }
                    }
                  >
                    {pinged ? <CheckTinyIcon /> : <SparkleIcon />}
                    <span>{pinged ? "Concierge notified" : reason}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[11px] leading-snug text-[#1F1F1F]/55">
              Tap a chip to ping the nearest available concierge — they&apos;ll
              walk over. Or call directly below.
            </p>
          </section>

          {/* On-floor concierges */}
          <section className="mt-7">
            <div className="flex items-baseline justify-between">
              <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#1F1F1F]/45">
                On-floor right now
              </div>
              <div className="text-[11px] text-[#1F1F1F]/45">
                {CONCIERGES.filter((c) => c.status === "available").length}{" "}
                available
              </div>
            </div>

            <ul className="mt-3 space-y-2.5">
              {CONCIERGES.map((c) => (
                <ConciergeCard key={c.id} concierge={c} />
              ))}
            </ul>
          </section>

          {/* Live tip */}
          <section className="mt-7 rounded-2xl bg-white p-4"
            style={{
              boxShadow:
                "0 6px 18px -14px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.10)",
            }}
          >
            <div className="flex items-start gap-3">
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white"
                style={{
                  background: "linear-gradient(135deg, #F4A52A 0%, #C97A0F 100%)",
                  boxShadow: "0 8px 18px -10px rgba(244,165,42,0.55)",
                }}
              >
                <LightbulbIcon />
              </span>
              <div>
                <div className="text-[13px] font-semibold leading-tight">
                  Already in front of a rack?
                </div>
                <p className="mt-1 text-[12px] leading-snug text-[#1F1F1F]/55">
                  Tell the concierge the rack code printed on the shelf (e.g.{" "}
                  <strong className="font-mono font-semibold text-[var(--color-accent)]">
                    {config.display.rack.replace(/^Rack\s+/i, "")}
                  </strong>
                  ) — they&apos;ll meet you there.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer — call reception */}
        <div className="border-t border-[#1F1F1F]/[0.06] bg-white/60 px-5 pb-6 pt-4 backdrop-blur-sm">
          <a
            href={`tel:${RECEPTION_PHONE}`}
            className="flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-[15px] font-semibold text-white transition active:scale-[0.99]"
            style={{
              background:
                "linear-gradient(105deg, #B07BFF 0%, #9747FF 50%, #7C2FE6 100%)",
              boxShadow: "0 14px 28px -12px rgba(151,71,255,0.6)",
            }}
          >
            <PhoneIcon />
            Call KC reception
          </a>
          <button
            onClick={help.close}
            className="mt-2 w-full rounded-2xl bg-[#1F1F1F]/[0.05] py-2.5 text-[12px] font-medium text-[#1F1F1F]/65 transition hover:bg-[#1F1F1F]/[0.08]"
          >
            Close
          </button>
        </div>
      </aside>
    </>
  );
}

// ── Header ────────────────────────────────────────────────────────────────

function Header({ onClose, node }: { onClose: () => void; node: string }) {
  return (
    <header className="flex items-start justify-between gap-3 border-b border-[#1F1F1F]/[0.06] px-6 pb-5 pt-7">
      <div>
        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-accent)]/80">
          We&apos;re here for you
        </div>
        <h2 className="mt-1 text-[22px] font-semibold leading-tight">
          Need a hand?
        </h2>
        <div className="mt-1 text-[12px] text-[#1F1F1F]/55">
          KC concierge · {node}
        </div>
      </div>
      <button
        onClick={onClose}
        aria-label="Close help"
        className="grid h-9 w-9 place-items-center rounded-full bg-[#1F1F1F]/[0.05] text-[#1F1F1F]/70 transition hover:bg-[#1F1F1F]/[0.10] active:scale-[0.95]"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M2 2l10 10M12 2L2 12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </header>
  );
}

// ── Concierge card ────────────────────────────────────────────────────────

function ConciergeCard({ concierge }: { concierge: Concierge }) {
  const c = concierge;
  const isAvailable = c.status === "available";
  const statusColor =
    c.status === "available"
      ? "#34A853"
      : c.status === "busy"
        ? "#F4A52A"
        : "#9BA1A6";
  const statusLabel =
    c.status === "available" ? "Available" : c.status === "busy" ? "Busy" : "Away";

  return (
    <li
      className="flex items-center gap-3 rounded-2xl bg-white p-3"
      style={{
        boxShadow:
          "0 6px 18px -14px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.10)",
      }}
    >
      <span
        aria-hidden
        className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full text-[13px] font-semibold text-white"
        style={{
          background: c.accent,
          boxShadow: "0 8px 18px -10px rgba(31,16,72,0.35)",
        }}
      >
        {c.initials}
        <span
          aria-hidden
          className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-white"
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: statusColor }}
          />
        </span>
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[14px] font-semibold leading-tight">
          {c.name}
        </div>
        <div className="mt-0.5 truncate text-[11.5px] text-[#1F1F1F]/55">
          {c.role}
        </div>
        <div className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-[#1F1F1F]/45">
          <span style={{ color: statusColor }}>● {statusLabel}</span>
          <span>·</span>
          <span className="truncate">{c.zone}</span>
        </div>
      </div>
      <a
        href={`tel:${c.phone}`}
        aria-label={`Call ${c.name}`}
        aria-disabled={!isAvailable}
        onClick={(e) => {
          if (!isAvailable) e.preventDefault();
        }}
        className={
          "flex h-10 items-center gap-1.5 rounded-full px-4 text-[12px] font-semibold transition active:scale-[0.96] " +
          (isAvailable ? "text-white" : "pointer-events-none text-[#1F1F1F]/35")
        }
        style={
          isAvailable
            ? {
                background:
                  "linear-gradient(105deg, #B07BFF 0%, #9747FF 60%, #7C2FE6 100%)",
                boxShadow: "0 10px 22px -10px rgba(151,71,255,0.55)",
              }
            : {
                background: "#1F1F1F0A",
                boxShadow: "inset 0 0 0 1px rgba(31,31,31,0.10)",
              }
        }
      >
        <PhoneIcon />
        <span>{isAvailable ? "Call" : "Busy"}</span>
      </a>
    </li>
  );
}

// ── Glyphs ────────────────────────────────────────────────────────────────

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2.2 2C10.8 20.4 3.6 13.2 3 6.2A2 2 0 0 1 5 4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M12 4l-2 2M6 10l-2 2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckTinyIcon() {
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

function LightbulbIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11c.6.5 1 1.2 1 2v0h4v0c0-.8.4-1.5 1-2a6 6 0 0 0-3-11Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
