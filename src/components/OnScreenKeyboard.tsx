"use client";

import { useEffect, useState } from "react";

/**
 * Touch-friendly on-screen keyboard for the kiosk.
 *
 * Renders as a fixed bottom-anchored overlay with a backdrop. Three letter
 * rows + a control row (numbers toggle, space, backspace, done). Numbers
 * mode swaps letter rows for digits and common search punctuation.
 *
 * The keyboard never tries to read or modify focus on the underlying input —
 * it mutates the controlled value directly via `onChange`, which keeps the
 * iOS / Android native keyboard from surfacing on touch devices that still
 * have one.
 */

const ROW_1 = "qwertyuiop".split("");
const ROW_2 = "asdfghjkl".split("");
const ROW_3 = "zxcvbnm".split("");

const NUM_ROW_1 = "1234567890".split("");
const NUM_ROW_2 = "-/:;()$&@\"".split("");
const NUM_ROW_3 = ".,?!'".split("");

export function OnScreenKeyboard({
  value,
  onChange,
  onClose,
  placeholder,
}: {
  value: string;
  onChange: (next: string) => void;
  onClose: () => void;
  placeholder?: string;
}) {
  const [mode, setMode] = useState<"letters" | "numbers">("letters");
  const [shift, setShift] = useState(false);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const press = (k: string) => {
    if (shift && mode === "letters") {
      onChange(value + k.toUpperCase());
      setShift(false);
    } else {
      onChange(value + k);
    }
  };
  const backspace = () => onChange(value.slice(0, -1));
  const space = () => onChange(value + " ");
  const clear = () => onChange("");

  const rows =
    mode === "letters"
      ? [ROW_1, ROW_2, ROW_3]
      : [NUM_ROW_1, NUM_ROW_2, NUM_ROW_3];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-stretch justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close keyboard"
        onClick={onClose}
        className="absolute inset-0 bg-[#1F1F1F]/30 backdrop-blur-[2px]"
        style={{ animation: "backdrop-fade-in 200ms ease-out both" }}
      />

      {/* Keyboard panel */}
      <div
        className="relative z-10 mx-auto w-full max-w-[1100px] rounded-t-[24px] bg-[#FAF8FD] p-3 sm:p-4 md:p-5"
        style={{
          boxShadow: "0 -20px 40px -16px rgba(31,16,72,0.35)",
          animation: "drawer-slide-up 280ms ease-out both",
        }}
      >
        {/* Preview row */}
        <div className="mb-3 flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[14px] font-light text-[#1F1F1F] ring-1 ring-[var(--color-accent)]/30 sm:text-[15px]">
          <span className="text-[var(--color-accent)]">
            <SearchGlyph />
          </span>
          <span className="min-w-0 flex-1 truncate">
            {value || (
              <span className="text-[#1F1F1F]/40">
                {placeholder ?? "Type to search"}
              </span>
            )}
          </span>
          {value && (
            <button
              type="button"
              onClick={clear}
              className="rounded-full bg-[#1F1F1F]/[0.06] px-2.5 py-0.5 text-[11px] font-normal text-[#1F1F1F]/70"
            >
              Clear
            </button>
          )}
        </div>

        {/* Letter / number rows */}
        <div className="flex flex-col gap-1.5 sm:gap-2">
          {rows.map((row, ri) => (
            <div
              key={ri}
              className={
                "flex items-stretch gap-1 sm:gap-1.5 " +
                (mode === "letters" && ri === 1
                  ? "px-[2.5%]"
                  : mode === "letters" && ri === 2
                    ? "px-[7%]"
                    : "")
              }
            >
              {row.map((k) => (
                <Key key={k} onPress={() => press(k)}>
                  {shift && mode === "letters" ? k.toUpperCase() : k}
                </Key>
              ))}
            </div>
          ))}

          {/* Control row */}
          <div className="mt-1 flex items-stretch gap-1 sm:gap-1.5">
            {mode === "letters" && (
              <ControlKey
                onPress={() => setShift((s) => !s)}
                active={shift}
                width="14%"
              >
                ⇧
              </ControlKey>
            )}
            <ControlKey
              onPress={() => setMode((m) => (m === "letters" ? "numbers" : "letters"))}
              width="14%"
            >
              {mode === "letters" ? "123" : "ABC"}
            </ControlKey>
            <Key onPress={space} width="38%">
              space
            </Key>
            <ControlKey onPress={backspace} width="14%">
              ⌫
            </ControlKey>
            <ControlKey onPress={onClose} width="14%" tone="primary">
              done
            </ControlKey>
          </div>
        </div>
      </div>
    </div>
  );
}

function Key({
  children,
  onPress,
  width,
}: {
  children: React.ReactNode;
  onPress: () => void;
  width?: string;
}) {
  return (
    <button
      type="button"
      onClick={onPress}
      style={width ? { flexBasis: width } : undefined}
      className="flex h-12 flex-1 items-center justify-center rounded-[10px] bg-white text-[16px] font-medium text-[#1F1F1F] transition active:scale-95 active:bg-[#F0E7FC] sm:h-14 sm:text-[18px]"
    >
      {children}
    </button>
  );
}

function ControlKey({
  children,
  onPress,
  active = false,
  width,
  tone = "muted",
}: {
  children: React.ReactNode;
  onPress: () => void;
  active?: boolean;
  width?: string;
  tone?: "muted" | "primary";
}) {
  const styles =
    tone === "primary"
      ? {
          background:
            "linear-gradient(105deg, #9747FF 0%, #7C2FE6 100%)",
          color: "white",
          boxShadow: "0 6px 16px -8px rgba(151,71,255,0.5)",
        }
      : active
        ? {
            background: "rgba(151,71,255,0.15)",
            color: "var(--color-accent-deep)",
          }
        : {
            background: "rgba(31,31,31,0.06)",
            color: "#1F1F1F",
          };
  return (
    <button
      type="button"
      onClick={onPress}
      style={{ ...styles, flexBasis: width }}
      className="flex h-12 flex-1 items-center justify-center rounded-[10px] text-[14px] font-medium transition active:scale-95 sm:h-14 sm:text-[15px]"
    >
      {children}
    </button>
  );
}

function SearchGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
      <circle cx="9" cy="9" r="6.25" stroke="#9747FF" strokeWidth="1.5" />
      <path
        d="m14 14 3.5 3.5"
        stroke="#9747FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
