"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DIRECTIONS } from "./data";

// La barre du banc d'essai : passer d'une direction à l'autre en gardant la
// page où l'on est (accueil, réalisations, studio, contact).
export function Chooser() {
  const path = usePathname();
  const m = path.match(/^\/d\/(\d+)(\/.*)?$/);
  if (!m) return null;
  const cur = Number(m[1]);
  const rest = m[2] ?? "";
  const d = DIRECTIONS.find((x) => x.n === cur);
  const total = DIRECTIONS.length;
  const prev = ((cur - 2 + total) % total) + 1;
  const next = (cur % total) + 1;
  return (
    <div className="dz-bar">
      <Link href="/" className="dz-all">
        ← Toutes
      </Link>
      <Link href={`/d/${prev}${rest}`} className="dz-step" aria-label="Direction précédente">
        ‹
      </Link>
      <span className="dz-nums">
        {DIRECTIONS.map((x) => (
          <Link key={x.n} href={`/d/${x.n}${rest}`} className={x.n === cur ? "on" : ""} aria-label={`Direction ${x.n} — ${x.name}`}>
            {x.n}
          </Link>
        ))}
      </span>
      <span className="dz-name">
        {cur}/{total} · {d?.name}
      </span>
      <Link href={`/d/${next}${rest}`} className="dz-step" aria-label="Direction suivante">
        ›
      </Link>
      <span className="dz-hint">Tu choisis ? Donne le numéro.</span>
    </div>
  );
}
