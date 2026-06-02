"use client";

interface Props {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder }: Props) {
  return (
    <div className="flex w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3">
      <SearchIcon />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? "Search brand, material or category"}
        className="w-full bg-transparent text-[15px] text-white placeholder:text-white/35 focus:outline-none"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="rounded-full bg-white/10 px-3 py-1 text-[12px] text-white/70"
        >
          Clear
        </button>
      )}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      className="text-white/45"
    >
      <circle cx="9" cy="9" r="6.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="m14 14 3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
