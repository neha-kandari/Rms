"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { KioskShell } from "@/components/KioskShell";
import { useBom } from "@/lib/bom-store";
import { brandById, categoryById, productById } from "@/lib/mock-data";

export default function BomPage() {
  const bom = useBom();
  const router = useRouter();

  if (!bom.isAuthenticated) {
    return (
      <KioskShell eyebrow="Bill of Materials" title="Sign in to continue">
        <div className="max-w-[60ch] text-[16px] text-white/65">
          The BOM is a member-only feature. Authenticate with your registered
          mobile, email or Member ID to unlock saving and sending.
        </div>
        <div className="mt-6">
          <Link
            href="/bom/auth"
            className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-[14px] font-medium text-white accent-glow"
          >
            Sign in
          </Link>
        </div>
      </KioskShell>
    );
  }

  if (bom.items.length === 0) {
    return (
      <KioskShell eyebrow={`Member ${bom.memberId}`} title="Your BOM is empty">
        <div className="max-w-[60ch] text-[16px] text-white/65">
          Tap any product card and choose <em>Add to Bill of Materials</em> to
          start your list.
        </div>
        <div className="mt-6 flex gap-3">
          <Link
            href="/local"
            className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-black"
          >
            Browse this rack
          </Link>
          <Link
            href="/global"
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[14px] text-white"
          >
            Browse all of IH
          </Link>
        </div>
      </KioskShell>
    );
  }

  return (
    <KioskShell
      eyebrow={`Member ${bom.memberId}`}
      title="Bill of Materials"
      right={
        <button
          onClick={() => bom.signOut()}
          className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[12px] text-white/70"
        >
          Sign out
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-3">
          {bom.items.map((item) => {
            const p = productById(item.productId);
            if (!p) return null;
            const brand = brandById(p.brandId);
            const cat = categoryById(p.categoryId);
            return (
              <div
                key={item.productId}
                className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div
                  className="h-20 w-20 shrink-0 rounded-xl"
                  style={{ background: p.swatch }}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                    {brand?.name} · {cat?.name}
                  </div>
                  <div className="mt-0.5 truncate text-[17px] font-medium">
                    {p.name}
                  </div>
                  <div className="mt-1 text-[12px] text-white/45">
                    {p.sku} · {p.location.clusterId} / {p.location.faceId} /{" "}
                    {p.location.rackId} / {p.location.trayId}
                  </div>
                </div>
                <Link
                  href={`/product/${p.id}`}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[12px] text-white/80"
                >
                  Details
                </Link>
                <button
                  onClick={() => bom.remove(p.id)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] text-white/70 hover:bg-white/10"
                  aria-label="Remove from BOM"
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>

        <aside className="self-start rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
            Summary
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[40px] font-light text-white">
              {bom.items.length}
            </span>
            <span className="text-[14px] text-white/60">items selected</span>
          </div>
          <div className="mt-3 text-[12px] text-white/45">
            BOM owner: {bom.memberId}
            <br />
            Identifier: {bom.identifier}
          </div>

          <div className="my-6 h-px bg-white/10" />

          <button
            onClick={() => router.push("/bom/deliver")}
            className="w-full rounded-2xl bg-[var(--color-accent)] py-4 text-[15px] font-medium text-white accent-glow active:scale-[0.99]"
          >
            Review & send →
          </button>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href="/local"
              className="rounded-2xl border border-white/10 bg-white/[0.02] py-3 text-center text-[13px] text-white/80"
            >
              Keep browsing
            </Link>
            <button
              onClick={() => bom.reset()}
              className="rounded-2xl border border-white/10 bg-white/[0.02] py-3 text-[13px] text-white/60"
            >
              Clear BOM
            </button>
          </div>
        </aside>
      </div>
    </KioskShell>
  );
}
