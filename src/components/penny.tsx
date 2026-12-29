/** Penny the acorn: small things that grow. Decorative, so hidden from screen readers. */
export function Penny({ className, mood = "happy" }: { className?: string; mood?: "happy" | "thinking" }) {
  return (
    <svg viewBox="0 0 100 104" className={className} aria-hidden="true">
      <path d="M50 24c0-11 8-19 20-20 0 12-8 20-20 20Z" fill="#43C900" />
      <path d="M50 24c4-7 9-12 15-15" stroke="#2F8F00" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M18 46c0 28 15 43 32 52 17-9 32-24 32-52Z" fill="#FFC233" />
      <path d="M68 46c0 26-9 42-18 52 17-9 32-24 32-52Z" fill="#F2A900" />
      <path d="M12 46c0-16 16-25 38-25s38 9 38 25c0 5-4 7-8 7H20c-4 0-8-2-8-7Z" fill="#8A5530" />
      <path
        d="M22 42l8-9M36 45l12-14M52 45l12-13M68 45l9-9"
        stroke="#A96C40"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="38" cy="65" r="5" fill="#142A43" />
      <circle cx="62" cy="65" r="5" fill="#142A43" />
      <circle cx="39.8" cy="63" r="1.7" fill="#fff" />
      <circle cx="63.8" cy="63" r="1.7" fill="#fff" />
      <path
        d={mood === "happy" ? "M42 74c3 6 13 6 16 0" : "M44 77c4-3 8-3 12 0"}
        stroke="#142A43"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
