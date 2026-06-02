"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import { brandById, categoryById } from "@/lib/mock-data";
import { useBom } from "@/lib/bom-store";
import { BomAddButton } from "@/components/BomAddButton";

interface Props {
  product: Product;
  showLocation?: boolean;
}

export function ProductCard({ product, showLocation = false }: Props) {
  const brand = brandById(product.brandId);
  const category = categoryById(product.categoryId);
  const bom = useBom();
  const inBom = bom.has(product.id);

  return (
    <Link
      href={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition active:scale-[0.985]"
    >
      <div
        className="aspect-[4/5] w-full overflow-hidden"
        style={{ background: product.swatch }}
      >
        <div
          className="h-full w-full opacity-0 transition group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(80% 60% at 50% 0%, rgba(255,255,255,0.10), rgba(255,255,255,0) 60%)",
          }}
        />
      </div>

      <div className="flex flex-col gap-1 p-5">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-white/45">
          <span>{brand?.name}</span>
          {inBom && (
            <span className="rounded-full bg-[var(--color-accent)]/20 px-2 py-0.5 text-[10px] tracking-[0.15em] text-[var(--color-accent-soft)]">
              IN BOM
            </span>
          )}
        </div>
        <div className="mt-1 text-[18px] font-medium leading-tight text-white">
          {product.name}
        </div>
        <div className="mt-2 text-[12px] text-white/45">
          {category?.name}
          {showLocation && (
            <>
              {"  ·  "}
              {product.location.clusterId} / {product.location.faceId} / {product.location.rackId} / {product.location.trayId}
            </>
          )}
        </div>
        <div className="mt-3">
          <BomAddButton productId={product.id} size="sm" />
        </div>
      </div>
    </Link>
  );
}
