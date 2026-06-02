"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getKioskConfig } from "@/lib/kiosk-config";
import { useBom } from "@/lib/bom-store";
import { Logo } from "@/components/Logo";

interface Props {
  children: React.ReactNode;
  title?: string;
  eyebrow?: string;
  right?: React.ReactNode;
}

export function KioskShell({ children, title, eyebrow, right }: Props) {
  const config = getKioskConfig();
  const bom = useBom();
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[var(--color-ink-strong)] text-white">
      {/* ambient purple aura */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 0%, rgba(151,71,255,0.18) 0%, rgba(151,71,255,0) 60%), radial-gradient(50% 40% at 0% 100%, rgba(151,71,255,0.10) 0%, rgba(151,71,255,0) 60%)",
        }}
      />

      {/* header */}
      <header className="flex flex-wrap items-center justify-between gap-y-3 px-4 pt-5 sm:px-6 md:px-10 md:pt-8">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-7 w-auto text-white sm:h-8" />
          <div className="leading-tight">
            <div className="text-[11px] uppercase tracking-[0.22em] text-white/50">
              Knowledge Center
            </div>
            <div className="text-[15px] font-medium text-white/90">
              Immersive Hub
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-3 text-[12px] text-white/55">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
            {config.node}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
            Cluster {config.clusterId} · Face {config.faceId}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
            {time}
          </span>
          {bom.isAuthenticated && (
            <Link
              href="/bom"
              className="rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/15 px-3 py-1 text-[12px] text-white"
            >
              {bom.memberId} · {bom.items.length} in BOM
            </Link>
          )}
        </div>
      </header>

      {/* page header */}
      {(title || eyebrow || right) && (
        <div className="flex items-end justify-between gap-8 px-10 pt-12 pb-8">
          <div>
            {eyebrow && (
              <div className="mb-3 text-[12px] uppercase tracking-[0.28em] text-white/45">
                {eyebrow}
              </div>
            )}
            {title && (
              <h1 className="text-[48px] font-light leading-[1.05] tracking-[-0.01em]">
                {title}
              </h1>
            )}
          </div>
          {right && <div>{right}</div>}
        </div>
      )}

      {/* main scroll region */}
      <main className="relative flex-1 overflow-y-auto px-10 pb-10">
        {children}
      </main>
    </div>
  );
}

