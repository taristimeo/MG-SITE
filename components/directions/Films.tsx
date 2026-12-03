"use client";

import { useMemo, useState } from "react";
import { D2List, D3List, D4, D5, Posters } from "./A";
import { D6, D7, D8 } from "./B";
import type { Film } from "./data";

// La page Réalisations d'une direction : son titre, ses filtres, puis la liste
// des films dans la forme propre à cette direction.
export function FilmsPage({ n, films }: { n: number; films: Film[] }) {
  const cats = useMemo(() => ["Tout", ...Array.from(new Set(films.map((f) => f.category)))], [films]);
  const [cat, setCat] = useState("Tout");
  const shown = cat === "Tout" ? films : films.filter((f) => f.category === cat);
  const years = films.map((f) => Number(f.year));
  return (
    <>
      <header className="pg pg-head">
        <p className="pg-k">Le travail</p>
        <h1 className="pg-h1">Réalisations</h1>
        <p className="pg-k pg-count">
          {films.length} films · {Math.min(...years)} — {Math.max(...years)}
        </p>
        <div className="pg-tabs" role="tablist" aria-label="Catégories">
          {cats.map((c) => (
            <button key={c} type="button" role="tab" aria-selected={c === cat} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </header>
      {(n === 1 || n === 9) && <Posters films={shown} />}
      {n === 2 && <D2List films={shown} />}
      {n === 3 && <D3List films={shown} />}
      {n === 4 && <D4 key={cat} films={shown} tabs={false} />}
      {n === 5 && <D5 films={shown} />}
      {n === 6 && <D6 key={cat} films={shown} />}
      {n === 7 && <D7 films={shown} />}
      {n === 8 && <D8 films={shown} />}
    </>
  );
}
