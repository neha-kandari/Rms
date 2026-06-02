"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useMemo } from "react";
import { AmbientBackdrop } from "@/components/AttractChrome";
import { KioskHeader } from "@/components/KioskHeader";
import { SampleDetailView } from "@/components/SampleDetailView";
import {
  brandById,
  categoryById,
  productById,
  products,
  subcategoryById,
} from "@/lib/mock-data";

/**
 * Product detail — shared layout with the brand-detail view so a sample looks
 * identical regardless of whether it was opened from a category drill-down,
 * a brand drill-down, or a QR scan.
 *
 * The carousel sibling set = the current product + other samples from the
 * same brand. If the brand only has one sample, we fall back to other samples
 * in the same subcategory so the visitor can still browse adjacent options.
 */
export default function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = productById(id);

  if (!product) notFound();

  const brand = brandById(product.brandId);
  const category = categoryById(product.categoryId);
  const sub = subcategoryById(product.subcategoryId);

  // Sibling carousel: prefer same brand, otherwise same subcategory
  const siblings = useMemo(() => {
    const sameBrand = products.filter((p) => p.brandId === product.brandId);
    if (sameBrand.length > 1) return sameBrand;
    const sameSub = products.filter(
      (p) => p.subcategoryId === product.subcategoryId
    );
    return sameSub.length > 1 ? sameSub : [product];
  }, [product]);

  const initialIndex = siblings.findIndex((p) => p.id === product.id);

  // Crumb context — pick the most specific available
  const crumb = brand?.name ?? sub?.name ?? category?.name ?? "Sample";

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#FAF8FD] text-[#1F1F1F]">
      <AmbientBackdrop />
      <KioskHeader />

      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pb-16 pt-5 sm:px-6 sm:pt-6 md:px-8 2xl:max-w-[1600px]">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-1.5 text-[12px] font-normal text-[#1F1F1F]/55 sm:text-[13px]">
          <Link
            href="/"
            className="rounded-md transition hover:text-[var(--color-accent)] hover:underline"
          >
            Home
          </Link>
          <span className="text-[#1F1F1F]/30">›</span>
          <Link
            href="/local"
            className="rounded-md transition hover:text-[var(--color-accent)] hover:underline"
          >
            Browse
          </Link>
          {brand && (
            <>
              <span className="text-[#1F1F1F]/30">›</span>
              <span className="text-[#1F1F1F]/70">{crumb}</span>
            </>
          )}
          <span className="text-[#1F1F1F]/30">›</span>
          <span className="text-[#1F1F1F]">{product.name}</span>
        </div>

        {/* Page heading */}
        <h1 className="mt-1 text-[18px] font-medium text-[var(--color-accent)] sm:text-[22px]">
          {brand?.name ?? product.name}
        </h1>

        {/* Detail */}
        <div className="mt-6 flex flex-1 gap-5 sm:mt-7">
          <div className="min-w-0 flex-1">
            <SampleDetailView
              items={siblings}
              initialIndex={initialIndex >= 0 ? initialIndex : 0}
              moreSamplesLabel={brand ? "Samples From this brand" : "Related samples"}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
