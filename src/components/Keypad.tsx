"use client";

interface Props {
  value: string;
  onChange: (next: string) => void;
  maxLength?: number;
}

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "@", "0", "←"];

export function Keypad({ value, onChange, maxLength = 24 }: Props) {
  const press = (k: string) => {
    if (k === "←") {
      onChange(value.slice(0, -1));
    } else if (value.length < maxLength) {
      onChange(value + k);
    }
  };
  return (
    <div className="grid grid-cols-3 gap-3">
      {keys.map((k) => (
        <button
          key={k}
          onClick={() => press(k)}
          className="rounded-2xl border border-white/10 bg-white/[0.04] py-5 text-[22px] font-light text-white transition active:bg-white/15"
        >
          {k}
        </button>
      ))}
    </div>
  );
}
