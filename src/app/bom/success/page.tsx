"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { KioskShell } from "@/components/KioskShell";
import { useBom } from "@/lib/bom-store";

export default function SuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessInner />
    </Suspense>
  );
}

function SuccessInner() {
  const search = useSearchParams();
  const router = useRouter();
  const bom = useBom();
  const via = search.get("via") ?? "email";

  const channelLabel =
    via === "whatsapp"
      ? "WhatsApp"
      : via === "dashboard"
        ? "Member Dashboard"
        : "Email";

  const itemCount = bom.items.length;
  const memberId = bom.memberId;
  const identifier = bom.identifier;

  const [secondsLeft, setSecondsLeft] = useState(20);

  useEffect(() => {
    // session reset on this screen — the BOM has been delivered
    const t = setTimeout(() => bom.reset(), 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          router.push("/");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [router]);

  return (
    <KioskShell>
      <div className="mx-auto flex max-w-3xl flex-col items-center pt-10 text-center">
        <div className="relative grid h-20 w-20 place-items-center rounded-full bg-[var(--color-accent)]/15 ring-1 ring-[var(--color-accent)]/40">
          <span
            className="absolute inset-0 rounded-full bg-[var(--color-accent)]/40"
            style={{ animation: "pulse-ring 1.8s ease-out infinite" }}
          />
          <CheckIcon />
        </div>
        <div className="mt-6 text-[12px] uppercase tracking-[0.28em] text-[var(--color-accent-soft)]">
          BOM delivered
        </div>
        <h1 className="mt-4 text-[48px] font-light leading-[1.05] tracking-[-0.01em]">
          Your Bill of Materials is on its way.
        </h1>
        <p className="mt-5 max-w-[52ch] text-[16px] text-white/65">
          {itemCount} item{itemCount === 1 ? "" : "s"} sent to{" "}
          <span className="text-white">{channelLabel}</span>
          {identifier ? (
            <>
              {" "}
              at <span className="text-white">{identifier}</span>
            </>
          ) : null}
          .
        </p>

        <div className="mt-8 inline-flex flex-wrap items-center gap-2 text-[12px] text-white/45">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
            Member {memberId}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
            Channel: {channelLabel}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
            {itemCount} items
          </span>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/local"
            className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-black"
          >
            Keep browsing this rack
          </Link>
          <Link
            href="/global"
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[14px] text-white"
          >
            Explore all of IH
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[14px] text-white/80"
          >
            End session
          </Link>
        </div>

        <div className="mt-6 text-[12px] text-white/35">
          This screen will return to the welcome view in {secondsLeft}s.
        </div>
      </div>
    </KioskShell>
  );
}

function CheckIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
