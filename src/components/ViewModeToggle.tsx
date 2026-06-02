"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const modes = [
  { href: "/local", label: "Local View", hint: "This rack face" },
  { href: "/global", label: "Global View", hint: "Entire Immersive Hub" },
];

export function ViewModeToggle() {
  const pathname = usePathname();
  return (
    <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1">
      {modes.map((m) => {
        const active = pathname?.startsWith(m.href);
        return (
          <Link
            key={m.href}
            href={m.href}
            className={
              "rounded-full px-5 py-2 text-[13px] transition " +
              (active
                ? "bg-white text-black"
                : "text-white/65 hover:text-white")
            }
          >
            {m.label}
            <span className="ml-2 text-[11px] text-current/60">{m.hint}</span>
          </Link>
        );
      })}
    </div>
  );
}
