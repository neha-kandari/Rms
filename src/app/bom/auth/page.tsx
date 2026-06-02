"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { KioskShell } from "@/components/KioskShell";
import { Keypad } from "@/components/Keypad";
import { useBom } from "@/lib/bom-store";

export default function BomAuthPage() {
  return (
    <Suspense fallback={null}>
      <BomAuthInner />
    </Suspense>
  );
}

function BomAuthInner() {
  const router = useRouter();
  const search = useSearchParams();
  const bom = useBom();

  const next = search.get("next") ?? "/local";
  const addProduct = search.get("add");

  const [mode, setMode] = useState<"mobile" | "email" | "memberId">("mobile");
  const [value, setValue] = useState("");

  const onContinue = () => {
    if (!value.trim()) return;
    bom.authenticate(value.trim());
    if (addProduct) bom.add(addProduct);
    router.push(next);
  };

  const label =
    mode === "mobile"
      ? "Mobile number"
      : mode === "email"
        ? "Email address"
        : "Member ID";

  return (
    <KioskShell
      eyebrow="Members only"
      title="Sign in to build a BOM"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="max-w-[52ch] text-[16px] leading-[1.6] text-white/65">
            The Bill of Materials is a private list, tied to your KC membership.
            Authenticate with the method you registered with — we'll deliver
            your BOM to that channel.
          </p>

          <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
            {(["mobile", "email", "memberId"] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setValue("");
                }}
                className={
                  "rounded-full px-5 py-2 text-[13px] transition " +
                  (mode === m
                    ? "bg-white text-black"
                    : "text-white/60 hover:text-white")
                }
              >
                {m === "mobile"
                  ? "Mobile"
                  : m === "email"
                    ? "Email"
                    : "Member ID"}
              </button>
            ))}
          </div>

          <div className="mt-6 max-w-md">
            <label className="text-[11px] uppercase tracking-[0.22em] text-white/45">
              {label}
            </label>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={
                mode === "mobile"
                  ? "e.g. 98765 43210"
                  : mode === "email"
                    ? "you@studio.com"
                    : "KC-M-000000"
              }
              type={mode === "email" ? "email" : "text"}
              className="mt-2 w-full rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 text-[20px] font-light text-white placeholder:text-white/30 focus:border-[var(--color-accent)]/60 focus:outline-none"
            />
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={onContinue}
              className="rounded-full bg-[var(--color-accent)] px-7 py-4 text-[15px] font-medium text-white accent-glow active:scale-[0.98]"
            >
              Continue
            </button>
            <button
              onClick={() => router.back()}
              className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-[15px] text-white/80"
            >
              Cancel
            </button>
          </div>

          <p className="mt-6 max-w-[52ch] text-[12px] text-white/40">
            By continuing you confirm you're a registered KC member.
            Non-members can keep browsing — only the BOM feature is gated.
          </p>
        </div>

        {/* Keypad — only for mobile / member-id modes */}
        {mode !== "email" && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="mb-4 flex items-baseline justify-between">
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
                On-screen keypad
              </div>
              <div className="text-[14px] font-mono text-white">
                {value || "—"}
              </div>
            </div>
            <Keypad value={value} onChange={setValue} maxLength={20} />
          </div>
        )}
      </div>
    </KioskShell>
  );
}
