"use client";

import { useEffect, useMemo, useState } from "react";
import { Cross, HoverLoop, useCycle, useLightbox, type Film } from "./shared";

/* 1 — AFFICHE : sombre, cinéma. Un film plein écran, on passe au suivant. */
export function D1({ films }: { films: Film[] }) {
  const [i, go] = useCycle(films.length, 9000);
  const [open, lb] = useLightbox();
  const f = films[i];
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);
  return (
    <div className="dx d1">
      <Cross film={f} className="d1-bg" />
      <div className="d1-sh" />
      <div className="d1-logo">
        MAUVAIS<b>/</b>GRAIN<small>FILMS</small>
      </div>
      <nav className="d1-nav">
        <span>Réalisations</span>
        <span>Studio</span>
        <span>Contact</span>
      </nav>
      <div className="d1-t" key={f.slug}>
        <h1>{f.title}</h1>
        <p>Réal. Timéo Taris</p>
        <p>
          {f.category} · {f.client}
        </p>
        <p>{f.year}</p>
        <button type="button" className="d1-play" onClick={() => open(f)}>
          <i>▶</i>Voir le film
        </button>
      </div>
      <button type="button" className="d1-ar d1-l" onClick={() => go(i - 1)} aria-label="Film précédent">
        ‹
      </button>
      <button type="button" className="d1-ar d1-r" onClick={() => go(i + 1)} aria-label="Film suivant">
        ›
      </button>
      <div className="d1-c">
        {String(i + 1).padStart(2, "0")} / {String(films.length).padStart(2, "0")} — © 2026 Mauvais Grain, Bordeaux
      </div>
      {lb}
    </div>
  );
}

/* 2 — GRAND NOM : le nom en énorme sur la vidéo, puis les films en grandes lignes. */
export function D2({ films }: { films: Film[] }) {
  const [i] = useCycle(films.length, 5000);
  const [hover, setHover] = useState<number | null>(null);
  const [open, lb] = useLightbox();
  return (
    <div className="dx d2">
      <section className="d2-hero">
        <Cross film={films[i]} className="d2-f" />
        <h1>
          Mauvais
          <br />
          Grain
        </h1>
        <span className="d2-k d2-a">Bordeaux</span>
        <a className="d2-k d2-b" href="#d2-films">
          Films
        </a>
        <span className="d2-k d2-c">Studio</span>
        <span className="d2-k d2-d">Contact</span>
      </section>
      <section id="d2-films" className="d2-list">
        {films.map((f, k) => (
          <button
            key={f.slug}
            type="button"
            className={`d2-row ${hover === k ? "on" : ""}`}
            onPointerEnter={() => setHover(k)}
            onPointerLeave={() => setHover(null)}
            onClick={() => open(f)}
            style={{ backgroundImage: hover === k ? `url(${f.thumb})` : undefined }}
          >
            <span className="d2-n">{String(k + 1).padStart(2, "0")}</span>
            <span className="d2-ti">{f.title}</span>
            <span className="d2-m">
              {f.category} · {f.year}
            </span>
          </button>
        ))}
      </section>
      {lb}
    </div>
  );
}

/* 3 — NOIR MASSIF : fond noir, lettres très grasses qui débordent de l'image. */
export function D3({ films }: { films: Film[] }) {
  const [i] = useCycle(films.length, 5000);
  const [open, lb] = useLightbox();
  return (
    <div className="dx d3">
      <section className="d3-hero">
        <Cross film={films[i]} className="d3-im" />
        <h1>
          Mauvais
          <br />
          Grain
        </h1>
        <nav className="d3-m">
          <span>Films</span>
          <span>Studio</span>
          <span>Contact</span>
        </nav>
        <span className="d3-fr">FR</span>
        <span className="d3-bu" />
      </section>
      {films.map((f, k) => (
        <button key={f.slug} type="button" className={`d3-film ${k % 2 ? "alt" : ""}`} onClick={() => open(f)}>
          <HoverLoop film={f} className="d3-fi" />
          <span className="d3-ft">{f.title}</span>
          <span className="d3-fm">
            {String(k + 1).padStart(2, "0")} — {f.category} · {f.client} · {f.year}
          </span>
        </button>
      ))}
      {lb}
    </div>
  );
}

/* 4 — MOSAÏQUE : blanc, grandes vignettes, la liste à gauche, le titre en bas. */
export function D4({ films }: { films: Film[] }) {
  const cats = useMemo(() => ["Tout", ...Array.from(new Set(films.map((f) => f.category)))], [films]);
  const [cat, setCat] = useState("Tout");
  const [cur, setCur] = useState(films[0].slug);
  const [open, lb] = useLightbox();
  const shown = cat === "Tout" ? films : films.filter((f) => f.category === cat);
  const active = films.find((f) => f.slug === cur) ?? films[0];
  const [first, ...rest] = active.title.split(" ");
  return (
    <div className="dx d4">
      <header className="d4-top">
        <span>Réalisateur — Bordeaux</span>
        <span className="d4-logo">MAUVAIS GRAIN</span>
        <span>Studio &nbsp;&nbsp; Contact &nbsp;&nbsp; FR</span>
      </header>
      <ul className="d4-list">
        {films.map((f) => (
          <li key={f.slug} className={f.slug === cur ? "on" : ""} onPointerEnter={() => setCur(f.slug)} onClick={() => open(f)}>
            {f.title}
          </li>
        ))}
      </ul>
      <div className="d4-tabs">
        {cats.map((c) => (
          <button key={c} type="button" className={c === cat ? "on" : ""} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="d4-g">
        {shown.map((f) => (
          <button
            key={f.slug}
            type="button"
            className={f.slug === cur ? "on" : ""}
            onPointerEnter={() => setCur(f.slug)}
            onClick={() => open(f)}
            aria-label={`Voir ${f.title}`}
          >
            <HoverLoop film={f} />
          </button>
        ))}
      </div>
      <h2 className="d4-h">
        {first}
        {rest.length > 0 && <i>{rest.join(" ")}</i>}
      </h2>
      {lb}
    </div>
  );
}

/* 5 — CATALOGUE : blanc, grille serrée de petites images légendées. */
export function D5({ films }: { films: Film[] }) {
  const [open, lb] = useLightbox();
  const cells = useMemo(() => {
    // Les images de tous les films, entrelacées pour varier la grille.
    const out: { f: Film; src: string; k: number }[] = [];
    const max = Math.max(...films.map((f) => f.stills.length));
    for (let k = 0; k < max; k++) films.forEach((f) => f.stills[k] && out.push({ f, src: f.stills[k], k }));
    return out;
  }, [films]);
  return (
    <div className="dx d5">
      <header className="d5-top">
        <span className="d5-lg">
          Mauvais
          <br />
          Grain
        </span>
        <nav>
          <span>Studio</span>
          <b>Films</b>
          <span>Contact</span>
        </nav>
        <span className="d5-lg r">
          Mauvais
          <br />
          Grain
        </span>
      </header>
      <div className="d5-g">
        {cells.map(({ f, src, k }) => (
          <button key={src} type="button" onClick={() => open(f)}>
            <HoverLoop film={f} src={src} />
            <span>
              {f.title} – {f.category} {k > 0 ? `· plan ${k + 1}` : ""}
              <b>{f.client}</b>
            </span>
          </button>
        ))}
      </div>
      {lb}
    </div>
  );
}
