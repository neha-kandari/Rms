"use client";

import { useMemo, useState } from "react";
import { KioskShell } from "@/components/KioskShell";
import { ProductCard } from "@/components/ProductCard";
import { ViewModeToggle } from "@/components/ViewModeToggle";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SearchBar } from "@/components/SearchBar";
import { BomFloatingCart } from "@/components/BomFloatingCart";
import {
  brandById,
  brands,
  categoryById,
  products,
} from "@/lib/mock-data";

export default function GlobalView() {
  const [category, setCategory] = useState<string | null>(null);
  const [brand, setBrand] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () =>
      products.reduce<Record<string, number>>((acc, p) => {
        acc[p.categoryId] = (acc[p.categoryId] ?? 0) + 1;
        return acc;
      }, {}),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category && p.categoryId !== category) return false;
      if (brand && p.brandId !== brand) return false;
      if (!q) return true;
      const b = brandById(p.brandId)?.name?.toLowerCase() ?? "";
      const c = categoryById(p.categoryId)?.name?.toLowerCase() ?? "";
      return (
        p.name.toLowerCase().includes(q) ||
        b.includes(q) ||
        c.includes(q) ||
        p.tags.some((t) => t.includes(q))
      );
    });
  }, [category, brand, query]);

  return (
    <KioskShell
      eyebrow="Entire Immersive Hub inventory"
      title="Global View"
      right={<ViewModeToggle />}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <CategoryFilter
            active={category}
            onChange={setCategory}
            counts={counts}
          />
          <div className="w-full lg:max-w-md">
            <SearchBar value={query} onChange={setQuery} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.22em] text-white/40">
            Brand
          </span>
          <BrandChip label="All" active={brand === null} onClick={() => setBrand(null)} />
          {brands.map((b) => (
            <BrandChip
              key={b.id}
              label={b.name}
              active={brand === b.id}
              onClick={() => setBrand(b.id)}
            />
          ))}
        </div>

        {filtered.length === 0 ? (
          <Empty />
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} showLocation />
            ))}
          </div>
        )}

        <div className="pt-6 text-[12px] text-white/40">
          {filtered.length} of {products.length} materials in the Immersive Hub
          inventory.
        </div>
      </div>

      <BomFloatingCart />
    </KioskShell>
  );
}

function BrandChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "rounded-full border px-3 py-1.5 text-[12px] transition " +
        (active
          ? "border-[var(--color-accent)]/40 bg-[var(--color-accent)]/15 text-white"
          : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white")
      }
    >
      {label}
    </button>
  );
}

function Empty() {
  return (
    <div className="grid place-items-center rounded-2xl border border-white/10 bg-white/[0.02] py-24 text-center">
      <div className="text-[20px] font-light text-white/80">
        Nothing matches that filter.
      </div>
      <div className="mt-2 text-[14px] text-white/45">
        Clear the filters to see the full Immersive Hub library.
      </div>
    </div>
  );
}
