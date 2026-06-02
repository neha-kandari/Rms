"use client";

import { categories } from "@/lib/mock-data";

interface Props {
  active: string | null;
  onChange: (categoryId: string | null) => void;
  counts?: Record<string, number>;
}

export function CategoryFilter({ active, onChange, counts }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Chip
        label="All"
        active={active === null}
        onClick={() => onChange(null)}
      />
      {categories.map((c) => (
        <Chip
          key={c.id}
          label={c.name}
          count={counts?.[c.id]}
          active={active === c.id}
          onClick={() => onChange(c.id)}
        />
      ))}
    </div>
  );
}

function Chip({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "rounded-full border px-4 py-2 text-[13px] transition " +
        (active
          ? "border-white bg-white text-black"
          : "border-white/10 bg-white/[0.03] text-white/70 hover:text-white")
      }
    >
      {label}
      {typeof count === "number" && (
        <span className={active ? "ml-2 text-black/55" : "ml-2 text-white/35"}>
          {count}
        </span>
      )}
    </button>
  );
}
