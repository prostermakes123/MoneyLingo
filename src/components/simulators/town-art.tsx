import type { ItemId, PlaceId } from "@/content/town";
import type { WeekPlaceId } from "@/content/week";

export type ArtId = PlaceId | WeekPlaceId;

const house = (roof: string) => (
  <>
    <path d="M66 12h9v22h-9Z" fill="#8A5530" />
    <path d="M8 44 50 10l42 34Z" fill={roof} />
    <path d="M16 44h68v44H16Z" fill="#fff" />
    <path d="M24 52h14v13H24ZM62 52h14v13H62Z" fill="#FFE08A" />
    <path d="M42 62h16v26H42Z" fill="#203B56" />
  </>
);

/** Small flat buildings in the style of the home page's town. Each stands on y = 88 of a 100 by 92 box. Decorative. */
const art: Record<ArtId, React.ReactNode> = {
  shared: house("#B49BFF"),
  ortiz: house("#FF8F6B"),
  transit: (
    <>
      <path d="M10 26h80v50H10Z" fill="#3F8FE8" />
      <path d="M10 26h80v8H10Z" fill="#203B56" />
      <path d="M17 40h15v15H17ZM36 40h15v15H36ZM55 40h15v15H55Z" fill="#BDEBFF" />
      <path d="M74 40h11v36H74Z" fill="#fff" />
      <path d="M10 62h60v4H10Z" fill="#FFC233" />
      <circle cx="28" cy="78" r="9" fill="#203B56" />
      <circle cx="68" cy="78" r="9" fill="#203B56" />
      <circle cx="28" cy="78" r="3" fill="#fff" />
      <circle cx="68" cy="78" r="3" fill="#fff" />
    </>
  ),
  bank: (
    <>
      <path d="M8 38 50 12l42 26Z" fill="#2CC9B6" />
      <circle cx="50" cy="29" r="6" fill="#fff" />
      <path d="M12 38h76v7H12ZM8 80h84v8H8Z" fill="#fff" />
      <path d="M16 45h68v35H16Z" fill="#158F81" />
      <path d="M18 45h9v35h-9ZM36 45h9v35h-9ZM55 45h9v35h-9ZM73 45h9v35h-9Z" fill="#fff" />
    </>
  ),
  library: (
    <>
      <path d="M12 34h76v54H12Z" fill="#C98B55" />
      <path d="M8 26h84v10H8Z" fill="#8A5530" />
      <path d="M20 44h18v18H20ZM62 44h18v18H62Z" fill="#FFE08A" />
      <path d="M42 56h16v32H42Z" fill="#203B56" />
      <path d="M50 12c-6-5-14-5-20-3v14c6-2 14-2 20 3 6-5 14-5 20-3V9c-6-2-14-2-20 3Z" fill="#fff" />
      <path d="M50 12v14" stroke="#203B56" strokeWidth="2" />
    </>
  ),
  studio: (
    <>
      <path d="M24 14h52v74H24Z" fill="#2CC9B6" />
      <path d="M20 10h60v8H20Z" fill="#158F81" />
      <path d="M31 25h11v10H31ZM58 25h11v10H58ZM31 42h11v10H31ZM58 42h11v10H58ZM31 59h11v10H31ZM58 59h11v10H58Z" fill="#fff" />
      <path d="M44 68h12v20H44Z" fill="#203B56" />
    </>
  ),
  cafe: (
    <>
      <path d="M14 38h72v50H14Z" fill="#fff" />
      <path d="M22 54h26v20H22Z" fill="#BDEBFF" />
      <path d="M58 54h18v34H58Z" fill="#8A5530" />
      <path d="M8 32h84l-6 16H14Z" fill="#FF8F6B" />
      <path d="M25 32h16l-2 16H26ZM59 32h16l-1 16H61Z" fill="#fff" />
      <path d="M40 12h18v9a9 9 0 0 1-18 0Z" fill="#8A5530" />
      <path d="M58 14h4a4 4 0 0 1 0 8h-4" fill="none" stroke="#8A5530" strokeWidth="3" />
    </>
  ),
  warehouse: (
    <>
      <path d="M6 40 28 24v16l22-16v16l22-16v16h22v48H6Z" fill="#6DB3FF" />
      <path d="M14 54h34v34H14Z" fill="#203B56" />
      <path d="M14 60h34M14 68h34" stroke="#3F8FE8" strokeWidth="3" />
      <path d="M58 70h18v18H58ZM76 76h12v12H76Z" fill="#C98B55" />
      <path d="M66 70h3v18h-3Z" fill="#FFE08A" />
    </>
  ),
  truck: (
    <>
      <path d="M8 34h60v42H8Z" fill="#FFC233" />
      <path d="M68 48h15l9 14v14H68Z" fill="#F2A900" />
      <path d="M74 53h7l6 10H74Z" fill="#BDEBFF" />
      <path d="M16 46h38v14H16Z" fill="#203B56" />
      <path d="M12 36h46l4 10H10Z" fill="#fff" />
      <path d="M21 36h10l-1 10H20ZM41 36h10l2 10H42Z" fill="#FF8F6B" />
      <circle cx="26" cy="78" r="9" fill="#203B56" />
      <circle cx="74" cy="78" r="9" fill="#203B56" />
      <circle cx="26" cy="78" r="3" fill="#fff" />
      <circle cx="74" cy="78" r="3" fill="#fff" />
    </>
  ),
  grocery: (
    <>
      <path d="M8 36h84v52H8Z" fill="#fff" />
      <path d="M8 24h84v14H8Z" fill="#43C900" />
      <path d="M16 48h28v24H16Z" fill="#BDEBFF" />
      <path d="M54 48h28v40H54Z" fill="#203B56" />
      <path d="M68 48v40" stroke="#fff" strokeWidth="2" />
      <circle cx="50" cy="20" r="10" fill="#FF6B57" />
      <path d="M50 11c0-5 3-7 7-7 0 5-3 7-7 7Z" fill="#2F8F00" />
      <path d="M14 76h32v12H14Z" fill="#C98B55" />
    </>
  ),
  thrift: (
    <>
      <path d="M12 30h76v58H12Z" fill="#FFD9CC" />
      <path d="M12 30h76v11H12Z" fill="#C2410C" />
      <path d="M20 50h36v24H20Z" fill="#fff" />
      <path d="m31 54 4 3h6l4-3 6 5-4 4v9H29v-9l-4-4Z" fill="#14B8A6" />
      <path d="M64 50h16v38H64Z" fill="#203B56" />
    </>
  ),
  cinema: (
    <>
      <path d="M10 30h80v58H10Z" fill="#203B56" />
      <path d="M4 34h92v18H4Z" fill="#FFC233" />
      <path d="M16 43h68" stroke="#fff" strokeWidth="6" strokeDasharray="8 6" />
      <path d="M22 60h16v28H22ZM62 60h16v28H62Z" fill="#FF8F6B" />
      <path d="M42 60h16v28H42Z" fill="#fff" />
      <path d="m50 6 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#FFC233" />
    </>
  ),
  park: (
    <>
      <ellipse cx="50" cy="82" rx="42" ry="8" fill="#6DB3FF" />
      <path d="M24 44h6v36h-6ZM72 50h5v28h-5Z" fill="#8A5530" />
      <ellipse cx="27" cy="34" rx="19" ry="24" fill="#2F8F00" />
      <ellipse cx="23" cy="28" rx="10" ry="13" fill="#43A81A" />
      <ellipse cx="74" cy="42" rx="14" ry="18" fill="#2F8F00" />
      <path d="M42 62h20v4H42ZM44 66h3v10h-3ZM57 66h3v10h-3Z" fill="#C98B55" />
    </>
  ),
};

export const Building = ({ place, className }: { place: ArtId; className?: string }) => (
  <svg viewBox="0 0 100 92" className={className} aria-hidden="true">
    {art[place]}
  </svg>
);

/** Your room, with the things you've bought. */
export function Room({ items, food }: { items: ItemId[]; food: number }) {
  const has = (id: ItemId) => items.includes(id);
  return (
    <svg
      viewBox="0 0 320 150"
      className="w-full rounded-xl"
      role="img"
      aria-label={`Your room: a bed, a fridge${has("plant") ? ", a potted plant" : ""}${has("console") ? ", a game console" : ""}${has("bike") ? ", your bike" : ""}.`}
    >
      <path d="M0 0h320v112H0Z" fill="#E3F7F4" />
      <path d="M0 112h320v38H0Z" fill="#E8C9A4" />
      <path d="M96 18h54v44H96Z" fill="#BDEBFF" stroke="#fff" strokeWidth="6" />
      <path d="M123 18v44" stroke="#fff" strokeWidth="4" />
      {/* Bed */}
      <path d="M12 72h10v50H12ZM102 96h8v26h-8Z" fill="#8A5530" />
      <path d="M20 90h84v22H20Z" fill="#B49BFF" />
      <path d="M22 82h26v12H22Z" fill="#fff" />
      {/* Fridge, with a shelf that fills up */}
      <path d="M264 34h44v90h-44Z" fill="#fff" stroke="#D5DFD8" strokeWidth="3" />
      <path d="M264 62h44" stroke="#D5DFD8" strokeWidth="3" />
      {Array.from({ length: food }, (_, i) => (
        <circle key={i} cx={274 + (i % 4) * 8} cy={114 - Math.floor(i / 4) * 11} r="3.5" fill={i % 2 ? "#43C900" : "#FF6B57"} />
      ))}
      {has("console") && (
        <>
          <path d="M168 58h58v36h-58Z" fill="#203B56" />
          <path d="M173 63h48v26h-48Z" fill="#43C900" />
          <path d="M160 98h74v20h-74Z" fill="#8A5530" />
          <path d="M184 102h26v7h-26Z" fill="#fff" />
        </>
      )}
      {has("plant") && (
        <>
          <path d="M240 104h18l-3 18h-12Z" fill="#C2410C" />
          <path d="M249 104c-14-6-12-22-8-26 6 4 9 12 8 26Zm0 0c0-16 6-24 13-26 3 8-1 22-13 26Z" fill="#2F8F00" />
        </>
      )}
      {has("bike") && (
        <g fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="146" cy="128" r="15" stroke="#203B56" />
          <circle cx="194" cy="128" r="15" stroke="#203B56" />
          <path d="m146 128 14-22h26l8 22M160 106l12 22 14-22M172 128h-26M154 100h12M186 106l-3-9h8" stroke="#C2410C" />
        </g>
      )}
    </svg>
  );
}
