export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-4 w-full overflow-hidden rounded-full bg-[#dfe7e1]"
    >
      <div
        className="h-full rounded-full bg-green transition-[width] duration-300"
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
  );
}
