import { useId } from "react";
import { dollars } from "@/lib/finance";

export function Slider({
  label,
  value,
  onChange,
  min = 0,
  max,
  step,
  format = dollars,
  hint,
  warn = false,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max: number;
  step: number;
  format?: (value: number) => string;
  hint?: string;
  warn?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex justify-between gap-4 font-semibold">
        {label}
        <span className="whitespace-nowrap tabular-nums">{format(value)}</span>
      </label>
      {hint && (
        <p id={`${id}-hint`} className={`text-sm ${warn ? "font-semibold text-coral-ink" : "text-muted"}`}>
          {hint}
        </p>
      )}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        aria-describedby={hint && `${id}-hint`}
        className="mt-1 h-8 w-full cursor-pointer accent-green-deep"
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
