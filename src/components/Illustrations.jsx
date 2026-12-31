const trait = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

// Une pousse qui sort d’un livre : les possibilités qui s’ouvrent
export function PousseLivre({ className = "" }) {
  return (
    <svg viewBox="0 0 240 210" strokeWidth="3" {...trait} className={className}>
      <path d="M120 190C95 172 60 170 35 178v-50c25-8 60-6 85 12 25-18 60-20 85-12v50c-25-8-60-6-85 12Zm0-50v50" />
      <path stroke="#B92F3B" d="M120 140V60m0 45C90 108 70 92 68 66c30-2 50 12 52 39Zm0-23c2-30 24-46 52-44 0 28-22 46-52 44Z" />
      <path d="M120 38V22M92 44 82 30m66-2 8-14M48 100H32m176 0h-16" />
    </svg>
  );
}

// Un dessin par besoin, dans le même ordre que la liste
const dessins = [
  "M32 18C25 12 15 12 8 15v35c7-3 17-3 24 3 7-6 17-6 24-3V15c-7-3-17-3-24 3Zm0 0v35",
  "M12 52l4-14 26-26 10 10-26 26-14 4Zm24-34 10 10M16 38l10 10",
  "M32 8a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM14 36a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm36 0a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM22 19 16 33m26-14 6 14M23 48q9 5 18 0",
  "M14 16h36v28H14ZM6 52h52",
];

export function Dessin({ index, className = "" }) {
  return (
    <svg viewBox="0 0 64 64" strokeWidth="2.5" {...trait} className={className}>
      <path d={dessins[index]} />
    </svg>
  );
}