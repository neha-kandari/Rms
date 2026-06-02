import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen w-full place-items-center bg-[var(--color-ink-strong)] px-6 text-center text-white md:px-10">
      <div>
        <div className="text-[12px] uppercase tracking-[0.28em] text-[var(--color-accent-soft)]">
          Not found
        </div>
        <h1 className="mt-4 text-[64px] font-light leading-[1.02] tracking-[-0.01em]">
          That product isn't on the floor.
        </h1>
        <p className="mt-4 max-w-[50ch] text-[16px] text-white/55">
          It may have been moved to another cluster, or the link is out of
          date.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/local"
            className="rounded-full bg-white px-6 py-3 text-[14px] font-medium text-black"
          >
            Back to this rack
          </Link>
          <Link
            href="/global"
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-[14px] text-white"
          >
            Browse all of IH
          </Link>
        </div>
      </div>
    </div>
  );
}
