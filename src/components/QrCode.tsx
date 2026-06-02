/**
 * A lightweight, deterministic QR-like pattern rendered as a CSS grid.
 * Not a real scannable QR — that would require a library — but reads as a QR
 * to a visitor. Real implementations should swap this for `qrcode.react` or a
 * server-generated SVG that encodes a deep-link URL.
 *
 * The pattern is seeded by `seed` so the same product always renders the
 * same shape — gives the illusion of a unique QR per product.
 */
export function QrCode({
  seed,
  className = "",
}: {
  seed: string;
  className?: string;
}) {
  const size = 21;
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const cells: boolean[] = [];
  for (let i = 0; i < size * size; i++) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    cells.push((h & 1) === 1);
  }
  // Anchor finder patterns to the three corners so it reads as a QR
  const setBlock = (r: number, c: number) => {
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 7; j++) {
        const ring = i === 0 || i === 6 || j === 0 || j === 6;
        const inner = i >= 2 && i <= 4 && j >= 2 && j <= 4;
        cells[(r + i) * size + (c + j)] = ring || inner;
      }
  };
  setBlock(0, 0);
  setBlock(0, size - 7);
  setBlock(size - 7, 0);

  return (
    <div
      className={"grid h-full w-full " + className}
      style={{
        gridTemplateColumns: `repeat(${size}, 1fr)`,
        gridTemplateRows: `repeat(${size}, 1fr)`,
      }}
    >
      {cells.map((on, i) => (
        <div key={i} className={on ? "bg-[#0c0c0c]" : "bg-transparent"} />
      ))}
    </div>
  );
}

/**
 * A small white card overlay containing the QR + a "Scan from your phone" caption.
 * Intended for use absolutely-positioned over a hero image's bottom-right corner.
 */
export function QrOverlay({ seed }: { seed: string }) {
  return (
    <div
      className="rounded-[14px] bg-white p-2.5"
      style={{
        boxShadow:
          "0 14px 30px -12px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.06)",
      }}
    >
      <div className="grid h-[88px] w-[88px] place-items-center sm:h-[100px] sm:w-[100px]">
        <QrCode seed={seed} />
      </div>
      <div className="mt-1.5 text-center text-[9px] font-medium leading-tight text-[#1F1F1F]/70 sm:text-[10px]">
        Scan from your phone
        <br />
        to add to BOM
      </div>
    </div>
  );
}
