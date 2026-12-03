"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DIRECTIONS } from "./data";

// La barre du banc d'essai : passer d'une direction à l'autre en un clic.
export function Chooser() {
  const path = usePathname();
  const m = path.match(/^\/d\/(\d+)/);
  const cur = m ? Number(m[1]) : 0;
  if (!cur) return null;
  const d = DIRECTIONS.find((x) => x.n === cur);
  return (
    <div className="dz-bar">
      <Link href="/" className="dz-all">
        ← Toutes
      </Link>
      {DIRECTIONS.map((x) => (
        <Link key={x.n} href={`/d/${x.n}`} className={x.n === cur ? "on" : ""} aria-label={`Direction ${x.n} — ${x.name}`}>
          {x.n}
        </Link>
      ))}
      <span className="dz-name">
        {cur} · {d?.name}
      </span>
      <span className="dz-hint">Tu choisis ? Donne le numéro.</span>
    </div>
  );
}
