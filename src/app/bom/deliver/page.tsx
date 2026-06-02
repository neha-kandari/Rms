"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { KioskShell } from "@/components/KioskShell";
import { useBom } from "@/lib/bom-store";
import type { DeliveryChannel } from "@/lib/types";

export default function DeliverPage() {
  const bom = useBom();
  const router = useRouter();
  const [channel, setChannel] = useState<DeliveryChannel>("email");

  const empty = !bom.isAuthenticated || bom.items.length === 0;

  useEffect(() => {
    if (empty) router.replace("/bom");
  }, [empty, router]);

  if (empty) return null;

  const onSend = () => {
    // In production: POST to BOM service, which routes to Email / WhatsApp /
    // Dashboard. Here we just go straight to confirmation.
    router.push(`/bom/success?via=${channel}`);
  };

  return (
    <KioskShell eyebrow={`Member ${bom.memberId}`} title="Send your BOM">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-3">
          <DeliveryOption
            channel="email"
            label="Email"
            description="A PDF copy of your BOM, delivered to the email on your KC profile."
            selected={channel}
            onSelect={setChannel}
          />
          <DeliveryOption
            channel="whatsapp"
            label="WhatsApp"
            description="A shareable link, sent to the WhatsApp number on your KC profile."
            selected={channel}
            onSelect={setChannel}
          />
          <DeliveryOption
            channel="dashboard"
            label="Member Dashboard"
            description="Saved to your Knowledge Center dashboard for later editing and export."
            selected={channel}
            onSelect={setChannel}
          />
        </div>

        <aside className="self-start rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="text-[11px] uppercase tracking-[0.22em] text-white/45">
            BOM contains
          </div>
          <div className="mt-3 text-[40px] font-light text-white">
            {bom.items.length} items
          </div>
          <div className="mt-2 text-[13px] text-white/55">
            Channel: <span className="text-white">{labelFor(channel)}</span>
            <br />
            Member: {bom.memberId}
          </div>

          <div className="my-6 h-px bg-white/10" />

          <button
            onClick={onSend}
            className="w-full rounded-2xl bg-[var(--color-accent)] py-4 text-[15px] font-medium text-white accent-glow active:scale-[0.99]"
          >
            Send BOM
          </button>
          <button
            onClick={() => router.push("/bom")}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.02] py-3 text-[13px] text-white/70"
          >
            Back to BOM
          </button>
        </aside>
      </div>
    </KioskShell>
  );
}

function labelFor(c: DeliveryChannel) {
  if (c === "email") return "Email";
  if (c === "whatsapp") return "WhatsApp";
  return "Member Dashboard";
}

function DeliveryOption({
  channel,
  label,
  description,
  selected,
  onSelect,
}: {
  channel: DeliveryChannel;
  label: string;
  description: string;
  selected: DeliveryChannel;
  onSelect: (c: DeliveryChannel) => void;
}) {
  const active = selected === channel;
  return (
    <button
      onClick={() => onSelect(channel)}
      className={
        "flex w-full items-start gap-5 rounded-2xl border p-5 text-left transition " +
        (active
          ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10"
          : "border-white/10 bg-white/[0.03] hover:bg-white/[0.05]")
      }
    >
      <div
        className={
          "mt-1 grid h-6 w-6 place-items-center rounded-full border " +
          (active
            ? "border-[var(--color-accent)] bg-[var(--color-accent)]"
            : "border-white/20")
        }
      >
        {active && <span className="h-2 w-2 rounded-full bg-white" />}
      </div>
      <div>
        <div className="text-[18px] font-medium text-white">{label}</div>
        <div className="mt-1 text-[14px] text-white/55">{description}</div>
      </div>
    </button>
  );
}
