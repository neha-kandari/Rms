"use client";

import { useEffect, useMemo, useState } from "react";
import { useBom } from "@/lib/bom-store";
import {
  brandById,
  categoryById,
  productById,
  subcategoryById,
} from "@/lib/mock-data";
import { formatRackLabel, getKioskConfig } from "@/lib/kiosk-config";
import type { Product } from "@/lib/types";

/**
 * Slide-in BOM drawer.
 *
 * Mounted globally (in layout). Visibility is driven by `useBom().drawerOpen`.
 * Three concurrent UX states:
 *   1. Not authenticated → inline auth (mobile / email / member-id)
 *   2. Authenticated, empty list → friendly empty state
 *   3. Authenticated, items present → list + delivery actions
 *
 * Delivery channels:
 *   - WhatsApp: opens https://wa.me/?text=… (user chooses chat)
 *   - Email   : opens mailto: with formatted body
 *   - PDF     : opens a printable view in a new tab → browser "Save as PDF"
 */
export function BomDrawer() {
  const bom = useBom();
  const open = bom.drawerOpen;
  const [sentVia, setSentVia] = useState<null | "whatsapp" | "email" | "pdf">(
    null,
  );

  // Lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Reset success badge when reopened.
  useEffect(() => {
    if (open) setSentVia(null);
  }, [open]);

  // ESC closes the drawer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") bom.closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, bom]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden={!open}
        onClick={() => bom.closeDrawer()}
        className={
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 " +
          (open ? "opacity-100" : "pointer-events-none opacity-0")
        }
      />

      {/* Panel */}
      <aside
        aria-hidden={!open}
        aria-label="Bill of Materials"
        className={
          "fixed right-0 top-0 z-50 flex h-[100dvh] w-full max-w-[460px] flex-col bg-[#FAF8FD] text-[#1F1F1F] shadow-[-20px_0_60px_-20px_rgba(31,16,72,0.35)] transition-transform duration-300 ease-out " +
          (open ? "translate-x-0" : "translate-x-full")
        }
      >
        <DrawerHeader />

        {bom.items.length === 0 ? (
          <EmptyState />
        ) : (
          <PopulatedView sentVia={sentVia} setSentVia={setSentVia} />
        )}
      </aside>
    </>
  );
}

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------

function DrawerHeader() {
  const bom = useBom();
  return (
    <header className="flex items-start justify-between gap-3 border-b border-[#1F1F1F]/[0.06] px-6 pb-5 pt-7">
      <div>
        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--color-accent)]/80">
          Your selection
        </div>
        <h2 className="mt-1 text-[22px] font-semibold leading-tight">
          Bill of Materials
        </h2>
        <div className="mt-1 text-[12px] text-[#1F1F1F]/55">
          {bom.items.length} {bom.items.length === 1 ? "item" : "items"}
          {bom.isAuthenticated ? <> · Member {bom.memberId}</> : null}
        </div>
      </div>
      <button
        onClick={() => bom.closeDrawer()}
        aria-label="Close BOM"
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

// ---------------------------------------------------------------------------
// Inline auth
// ---------------------------------------------------------------------------

/**
 * Compact inline auth that lives in the drawer footer.
 * Shown only when the visitor wants to send (WhatsApp/Email/PDF) — adding
 * items to the BOM never requires auth.
 */
function InlineAuthPanel() {
  const bom = useBom();
  const [mode, setMode] = useState<"mobile" | "email" | "memberId">("mobile");
  const [value, setValue] = useState("");

  const placeholder =
    mode === "mobile"
      ? "98765 43210"
      : mode === "email"
        ? "you@studio.com"
        : "KC-M-000000";

  const onContinue = () => {
    if (!value.trim()) return;
    bom.authenticate(value.trim());
  };

  return (
    <div className="rounded-2xl bg-white p-4"
      style={{
        boxShadow:
          "0 6px 18px -14px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.10)",
      }}
    >
      <div className="flex items-start gap-2.5">
        <span
          className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white"
          style={{
            background:
              "linear-gradient(135deg, #B07BFF 0%, #9747FF 60%, #7C2FE6 100%)",
            boxShadow: "0 6px 14px -8px rgba(151,71,255,0.55)",
          }}
        >
          <LockIcon />
        </span>
        <div className="min-w-0">
          <div className="text-[13px] font-semibold leading-tight">
            Sign in to send your BOM
          </div>
          <div className="mt-0.5 text-[11px] leading-snug text-[#1F1F1F]/55">
            We&apos;ll deliver it to the channel on your KC profile.
          </div>
        </div>
      </div>

      <div className="mt-3 inline-flex rounded-full bg-[#1F1F1F]/[0.05] p-0.5 text-[11px]">
        {(["mobile", "email", "memberId"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              setValue("");
            }}
            className={
              "rounded-full px-3 py-1 transition " +
              (mode === m
                ? "bg-white text-[var(--color-accent)] shadow-[0_2px_6px_-3px_rgba(31,16,72,0.18)]"
                : "text-[#1F1F1F]/55 hover:text-[#1F1F1F]")
            }
          >
            {m === "mobile" ? "Mobile" : m === "email" ? "Email" : "Member ID"}
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onContinue();
          }}
          placeholder={placeholder}
          type={mode === "email" ? "email" : "text"}
          inputMode={mode === "mobile" ? "numeric" : undefined}
          className="min-w-0 flex-1 rounded-full bg-[#FAF8FD] px-4 py-2.5 text-[13px] font-light text-[#1F1F1F] placeholder:text-[#1F1F1F]/35 focus:outline-none"
          style={{ boxShadow: "0 0 0 1.4px rgba(151,71,255,0.35)" }}
        />
        <button
          onClick={onContinue}
          disabled={!value.trim()}
          className="rounded-full px-4 py-2.5 text-[12px] font-medium text-white transition active:scale-[0.97] disabled:opacity-50"
          style={{
            background:
              "linear-gradient(105deg, #B07BFF 0%, #9747FF 50%, #7C2FE6 100%)",
            boxShadow: "0 8px 18px -10px rgba(151,71,255,0.55)",
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <rect
        x="3"
        y="7"
        width="10"
        height="7"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Empty
// ---------------------------------------------------------------------------

function EmptyState() {
  const bom = useBom();
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
      <div
        className="grid h-16 w-16 place-items-center rounded-full"
        style={{
          background: "linear-gradient(135deg, #EFE3FF 0%, #D8B8FF 100%)",
          boxShadow: "0 14px 28px -16px rgba(151,71,255,0.45)",
        }}
      >
        <BasketIcon />
      </div>
      <div className="mt-5 text-[17px] font-medium">Your BOM is empty</div>
      <p className="mt-2 max-w-[34ch] text-[13px] text-[#1F1F1F]/55">
        Tap <strong className="font-semibold text-[var(--color-accent)]">Add to BOM</strong> on any product card to start your list.
      </p>
      <button
        onClick={() => bom.closeDrawer()}
        className="mt-6 rounded-full bg-[var(--color-accent)] px-6 py-3 text-[13px] font-medium text-white"
        style={{ boxShadow: "0 8px 20px -10px rgba(151,71,255,0.45)" }}
      >
        Keep browsing
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Populated (list + send)
// ---------------------------------------------------------------------------

function PopulatedView({
  sentVia,
  setSentVia,
}: {
  sentVia: null | "whatsapp" | "email" | "pdf";
  setSentVia: (v: null | "whatsapp" | "email" | "pdf") => void;
}) {
  const bom = useBom();
  const config = getKioskConfig();

  const items = useMemo(
    () =>
      bom.items
        .map((i) => productById(i.productId))
        .filter((p): p is Product => Boolean(p)),
    [bom.items],
  );

  const summaryText = useMemo(() => {
    const lines = [
      `Bill of Materials — ${config.node}`,
      `Member: ${bom.memberId}`,
      `Date: ${new Date().toLocaleString()}`,
      "",
      ...items.map((p, i) => {
        const brand = brandById(p.brandId)?.name ?? "";
        const finish = subcategoryById(p.subcategoryId)?.name ?? "";
        const loc = `${p.location.clusterId}/${p.location.faceId}/${p.location.rackId}/${p.location.trayId}`;
        return `${i + 1}. ${p.name} — ${brand}${finish ? " · " + finish : ""}\n   SKU ${p.sku} · ${loc}`;
      }),
      "",
      `Total items: ${items.length}`,
    ];
    return lines.join("\n");
  }, [items, bom.memberId, config.node]);

  const onWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSentVia("whatsapp");
  };

  const onEmail = () => {
    const subject = `Bill of Materials — ${items.length} items`;
    const body = summaryText;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSentVia("email");
  };

  const onDownload = () => {
    openPrintable(items, bom.memberId ?? "—", config.node);
    setSentVia("pdf");
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Items list — scrollable */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <ul className="space-y-2.5">
          {items.map((p) => (
            <BomRow key={p.id} product={p} />
          ))}
        </ul>
      </div>

      {/* Footer — actions (auth-gated send) */}
      <div className="border-t border-[#1F1F1F]/[0.06] bg-white/60 px-5 pb-6 pt-4 backdrop-blur-sm">
        {sentVia && bom.isAuthenticated && (
          <div className="mb-3 flex items-center gap-2 rounded-xl bg-[var(--color-accent)]/10 px-3 py-2 text-[12px] text-[var(--color-accent)]">
            <CheckIcon />
            <span>
              {sentVia === "whatsapp"
                ? "WhatsApp opened — choose a chat to send."
                : sentVia === "email"
                  ? "Email draft opened in your mail app."
                  : "Printable view opened — use Save as PDF."}
            </span>
          </div>
        )}

        {bom.isAuthenticated ? (
          <>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#1F1F1F]/40">
              Send to yourself
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <ActionTile
                label="WhatsApp"
                sub="Share link"
                onClick={onWhatsApp}
                color="#25D366"
                icon={<WhatsAppIcon />}
              />
              <ActionTile
                label="Email"
                sub="mailto draft"
                onClick={onEmail}
                color="#5B6CFF"
                icon={<MailIcon />}
              />
              <ActionTile
                label="PDF"
                sub="Print / save"
                onClick={onDownload}
                color="#9747FF"
                icon={<PdfIcon />}
              />
            </div>
          </>
        ) : (
          <InlineAuthPanel />
        )}

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => bom.reset()}
            className="flex-1 rounded-2xl bg-[#1F1F1F]/[0.05] py-2.5 text-[12px] font-medium text-[#1F1F1F]/65 transition hover:bg-[#1F1F1F]/[0.08]"
          >
            Clear all
          </button>
          <button
            onClick={() => bom.closeDrawer()}
            className="flex-1 rounded-2xl py-2.5 text-[12px] font-medium text-white"
            style={{
              background: "#1F1F1F",
              boxShadow: "0 8px 20px -10px rgba(31,16,72,0.45)",
            }}
          >
            Keep browsing
          </button>
        </div>
      </div>
    </div>
  );
}

function BomRow({ product }: { product: Product }) {
  const bom = useBom();
  const config = getKioskConfig();
  const brand = brandById(product.brandId);
  const cat = categoryById(product.categoryId);
  const rackLabel = formatRackLabel(
    config.display.block,
    product.location.rackId,
  );

  return (
    <li
      className="flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-3 transition"
      style={{
        boxShadow:
          "0 6px 18px -14px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.08)",
      }}
    >
      <span
        aria-hidden
        className="h-14 w-14 shrink-0 rounded-xl"
        style={{ background: product.swatch }}
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
          {brand?.name}
        </div>
        <div className="mt-0.5 truncate text-[14px] font-medium leading-tight">
          {product.name}
        </div>
        <div className="mt-0.5 truncate text-[11px] text-[#1F1F1F]/50">
          {cat?.name} · {rackLabel} · T{product.location.trayId.replace(/^T/i, "")}
        </div>
      </div>
      <button
        onClick={() => bom.remove(product.id)}
        aria-label="Remove from BOM"
        className="grid h-8 w-8 place-items-center rounded-full text-[#1F1F1F]/55 transition hover:bg-[#1F1F1F]/[0.06] hover:text-[#1F1F1F]"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M2 2l8 8M10 2L2 10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </li>
  );
}

function ActionTile({
  label,
  sub,
  onClick,
  color,
  icon,
}: {
  label: string;
  sub: string;
  onClick: () => void;
  color: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col items-center gap-1 rounded-2xl bg-white py-3 text-center transition active:scale-[0.97]"
      style={{
        boxShadow:
          "0 6px 18px -14px rgba(31,16,72,0.22), 0 0 0 1px rgba(151,71,255,0.10)",
      }}
    >
      <span
        className="grid h-9 w-9 place-items-center rounded-xl text-white transition group-hover:scale-[1.04]"
        style={{
          background: color,
          boxShadow: `0 8px 18px -10px ${color}88`,
        }}
      >
        {icon}
      </span>
      <span className="mt-1 text-[12px] font-semibold text-[#1F1F1F]">
        {label}
      </span>
      <span className="text-[10px] text-[#1F1F1F]/50">{sub}</span>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Printable view (PDF via browser Save-as-PDF)
// ---------------------------------------------------------------------------

function openPrintable(items: Product[], memberId: string, node: string) {
  const rows = items
    .map((p) => {
      const brand = brandById(p.brandId)?.name ?? "";
      const finish = subcategoryById(p.subcategoryId)?.name ?? "";
      const loc = `${p.location.clusterId} / ${p.location.faceId} / ${p.location.rackId} / ${p.location.trayId}`;
      return `<tr>
        <td><div class="sw" style="background:${escapeHtml(p.swatch)}"></div></td>
        <td>
          <div class="brand">${escapeHtml(brand)}</div>
          <div class="name">${escapeHtml(p.name)}</div>
          <div class="meta">SKU ${escapeHtml(p.sku)} · ${escapeHtml(finish)}</div>
        </td>
        <td class="loc">${escapeHtml(loc)}</td>
      </tr>`;
    })
    .join("");

  const html = `<!doctype html>
<html><head><meta charset="utf-8" />
<title>BOM — ${escapeHtml(node)}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1F1F1F; margin: 0; padding: 48px; background: #FAF8FD; }
  h1 { margin: 0 0 4px; font-size: 24px; color: #9747FF; }
  .sub { color: #1F1F1F99; font-size: 12px; letter-spacing: .02em; }
  table { width: 100%; border-collapse: collapse; margin-top: 28px; background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 6px 18px -14px rgba(31,16,72,.22); }
  th, td { padding: 12px 14px; text-align: left; vertical-align: middle; border-bottom: 1px solid #1F1F1F0F; font-size: 12px; }
  th { background: #F5F0FB; color: #1F1F1F99; font-weight: 600; font-size: 11px; text-transform: uppercase; letter-spacing: .16em; }
  tr:last-child td { border-bottom: 0; }
  .sw { width: 44px; height: 44px; border-radius: 8px; box-shadow: inset 0 0 0 1px #1F1F1F14; }
  .brand { font-size: 10px; color: #9747FF; letter-spacing: .16em; text-transform: uppercase; font-weight: 600; }
  .name { font-size: 14px; font-weight: 600; margin-top: 2px; }
  .meta { font-size: 11px; color: #1F1F1F88; margin-top: 2px; }
  .loc { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11px; color: #1F1F1FAA; white-space: nowrap; }
  .footer { margin-top: 24px; color: #1F1F1F66; font-size: 11px; }
  @media print { body { padding: 24px; background: #fff; } table { box-shadow: none; border: 1px solid #1F1F1F22; } }
</style></head>
<body>
  <h1>Bill of Materials</h1>
  <div class="sub">${escapeHtml(node)} · Member ${escapeHtml(memberId)} · ${new Date().toLocaleString()}</div>
  <table>
    <thead><tr><th></th><th>Material</th><th>Location</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="footer">${items.length} items · Generated by IH RMS Kiosk</div>
  <script>setTimeout(() => window.print(), 350);<\/script>
</body></html>`;

  const w = window.open("", "_blank");
  if (!w) return;
  w.document.open();
  w.document.write(html);
  w.document.close();
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

function BasketIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 8h16l-1.5 10a2 2 0 0 1-2 1.7H7.5a2 2 0 0 1-2-1.7L4 8Z"
        stroke="#7C2FE6"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8 8V6a4 4 0 1 1 8 0v2"
        stroke="#7C2FE6"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path
        d="M2.5 6.5l2.4 2.4L9.5 3.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.5 3.5A11.6 11.6 0 0 0 3.4 18.3L2 22l3.8-1.4A11.6 11.6 0 1 0 20.5 3.5Zm-8.6 18a9.7 9.7 0 0 1-4.9-1.3l-.3-.2-2.3.8.8-2.2-.2-.4a9.7 9.7 0 1 1 6.9 3.3Zm5.5-7.2c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8 8 0 0 1-2.3-1.4 8.7 8.7 0 0 1-1.6-2c-.2-.3 0-.5.1-.7s.3-.4.5-.5l.2-.4a.5.5 0 0 0 0-.5l-.7-1.8c-.2-.4-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.3 5.3 0 0 0 1.1 2.7c.2.2 2 3 4.7 4.2a16 16 0 0 0 1.6.6 3.8 3.8 0 0 0 1.7.1c.5-.1 1.6-.7 1.9-1.4s.3-1.2.2-1.3-.3-.2-.6-.4Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PdfIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M9 14h6M9 17h4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
