"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Cross, HoverLoop, useCycle, useLightbox, type Film } from "./shared";

const num = (k: number) => String(k + 1).padStart(2, "0");

/** Glisser du doigt à gauche ou à droite pour changer de film. */
function useSwipe(onPrev: () => void, onNext: () => void) {
  const x = useRef<number | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      x.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (x.current === null) return;
      const dx = e.changedTouches[0].clientX - x.current;
      x.current = null;
      if (dx > 48) onPrev();
      else if (dx < -48) onNext();
    },
  };
}

/* 1 — AFFICHE : sombre, cinéma. Un film plein écran, on passe au suivant. */
export function D1({ films }: { films: Film[] }) {
  const [i, go] = useCycle(films.length, 9000);
  const [open, lb] = useLightbox();
  const f = films[i];
  const swipe = useSwipe(
    () => go(i - 1),
    () => go(i + 1),
  );
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, go]);
  return (
    <div className="d1" {...swipe}>
      <Cross film={f} className="d1-bg" />
      <div className="d1-sh" />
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
        {num(i)} / {String(films.length).padStart(2, "0")}
      </div>
      {lb}
    </div>
  );
}

/** Réalisations des directions plein écran (1 et 9) : de grandes affiches. */
export function Posters({ films }: { films: Film[] }) {
  const [open, lb] = useLightbox();
  return (
    <div className="dp">
      {films.map((f, k) => (
        <button key={f.slug} type="button" className="dp-c" onClick={() => open(f)}>
          <HoverLoop film={f} />
          <span className="dp-sh" />
          <span className="dp-t">
            <small>
              {num(k)} — {f.category} · {f.year}
            </small>
            <b>{f.title}</b>
          </span>
        </button>
      ))}
      {lb}
    </div>
  );
}

/* 2 — GRAND NOM : le nom en énorme sur la vidéo, puis les films en grandes lignes. */
export function D2List({ films }: { films: Film[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [open, lb] = useLightbox();
  return (
    <section id="films" className="d2-list">
      {films.map((f, k) => (
        <button
          key={f.slug}
          type="button"
          className={`d2-row ${hover === k ? "on" : ""}`}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(k)}
          onPointerLeave={() => setHover(null)}
          onClick={() => open(f)}
          style={{ backgroundImage: hover === k ? `url(${f.thumb})` : undefined }}
        >
          <span className="d2-n">{num(k)}</span>
          <span className="d2-ti">{f.title}</span>
          <span className="d2-m">
            {f.category} · {f.year}
          </span>
          <span className="d2-th">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.thumb} alt="" loading="lazy" />
          </span>
        </button>
      ))}
      {lb}
    </section>
  );
}
export function D2({ films }: { films: Film[] }) {
  const [i] = useCycle(films.length, 5000);
  return (
    <div className="d2">
      <section className="d2-hero">
        <Cross film={films[i]} className="d2-f" />
        <h1>
          Mauvais
          <br />
          Grain
        </h1>
        <span className="d2-k d2-c">Bordeaux — depuis 2022</span>
        <a className="d2-k d2-d" href="#films">
          Les films ↓
        </a>
      </section>
      <D2List films={films} />
    </div>
  );
}

/* 3 — NOIR MASSIF : fond noir, lettres très grasses qui débordent de l'image. */
export function D3List({ films }: { films: Film[] }) {
  const [open, lb] = useLightbox();
  return (
    <div className="d3-list">
      {films.map((f, k) => (
        <button key={f.slug} type="button" className={`d3-film ${k % 2 ? "alt" : ""}`} onClick={() => open(f)}>
          <HoverLoop film={f} className="d3-fi" />
          <span className="d3-ft">{f.title}</span>
          <span className="d3-fm">
            {num(k)} — {f.category} · {f.client} · {f.year}
          </span>
        </button>
      ))}
      {lb}
    </div>
  );
}
export function D3({ films }: { films: Film[] }) {
  const [i] = useCycle(films.length, 5000);
  return (
    <div className="d3">
      <section className="d3-hero">
        <Cross film={films[i]} className="d3-im" />
        <h1>
          Mauvais
          <br />
          Grain
        </h1>
        <p className="d3-sub">
          Studio de production vidéo — Bordeaux
          <a href="#d3-films">Les films ↓</a>
        </p>
      </section>
      <div id="d3-films" />
      <D3List films={films} />
    </div>
  );
}

/* 4 — MOSAÏQUE : blanc, grandes vignettes, la liste à gauche, le titre en bas. */
export function D4({ films, tabs = true }: { films: Film[]; tabs?: boolean }) {
  const cats = useMemo(() => ["Tout", ...Array.from(new Set(films.map((f) => f.category)))], [films]);
  const [cat, setCat] = useState("Tout");
  const [cur, setCur] = useState(films[0]?.slug ?? "");
  const [open, lb] = useLightbox();
  const shown = !tabs || cat === "Tout" ? films : films.filter((f) => f.category === cat);
  const active = films.find((f) => f.slug === cur) ?? films[0];
  if (!active) return null;
  const [first, ...rest] = active.title.split(" ");
  return (
    <div className="d4">
      <ul className="d4-list">
        {films.map((f) => (
          <li key={f.slug} className={f.slug === cur ? "on" : ""} onPointerEnter={() => setCur(f.slug)} onClick={() => open(f)}>
            {f.title}
          </li>
        ))}
      </ul>
      {tabs && (
        <div className="d4-tabs">
          {cats.map((c) => (
            <button key={c} type="button" className={c === cat ? "on" : ""} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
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
            <span className="d4-cap">
              <b>{f.title}</b>
              {f.category} · {f.year}
            </span>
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
    const max = Math.max(0, ...films.map((f) => f.stills.length));
    for (let k = 0; k < max; k++) films.forEach((f) => f.stills[k] && out.push({ f, src: f.stills[k], k }));
    return out;
  }, [films]);
  return (
    <div className="d5">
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
