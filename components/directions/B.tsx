"use client";

import { useState } from "react";
import { Cross, HoverLoop, useCycle, useLightbox, type Film } from "./shared";

/* 6 — LISTE : crème, la liste des films à gauche, l'image qui répond à droite. */
export function D6({ films }: { films: Film[] }) {
  const [cur, setCur] = useState(0);
  const [open, lb] = useLightbox();
  const f = films[cur];
  return (
    <div className="dx d6">
      <span className="d6-lg">
        MAUVAIS
        <br />
        GRAIN
      </span>
      <nav className="d6-nav">
        <span>Films</span>
        <span>Studio</span>
        <span>Événementiel</span>
        <span>Contact</span>
        <span>Instagram</span>
      </nav>
      <div className="d6-body">
        <div className="d6-left">
          <p className="d6-k">
            FR <span>Bordeaux</span>
          </p>
          <ul>
            {films.map((x, k) => {
              const [a, ...b] = x.title.split(" ");
              return (
                <li key={x.slug} className={k === cur ? "on" : ""}>
                  <button type="button" onPointerEnter={() => setCur(k)} onFocus={() => setCur(k)} onClick={() => open(x)}>
                    <b>{a}</b> {b.join(" ") || x.category}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <button type="button" className="d6-im" onClick={() => open(f)} aria-label={`Voir ${f.title}`}>
          <Cross film={f} />
          <span className="d6-cap">
            {f.client} · {f.category} · {f.year} — Voir le film →
          </span>
        </button>
      </div>
      {lb}
    </div>
  );
}

/* 7 — MAGAZINE : gros titres gras, photos en noir et blanc. */
const HEADLINES: Record<string, string> = {
  "deferlantes-2026": "Déferlantes 2026, l'énergie d'un festival en quelques minutes",
  "the-sound-of-discovery": "The Sound of Discovery, l'Égypte racontée par ceux qui y vivent",
  silhouette: "Silhouette, un clip à contre-courant d'un monde où tout bouge",
  "the-shape-of-vastness": "The Shape of Vastness, les Canaries à hauteur de silence",
  "delaurentis-gone-colors": "Gone Colors, une live session au coucher du soleil",
  graduation: "Graduation, le jour où tout le monde lance son chapeau",
  "la-medocaine": "La Médocaine, la nuit où la course devient une fête",
};
export function D7({ films }: { films: Film[] }) {
  const [open, lb] = useLightbox();
  return (
    <div className="dx d7">
      <header className="d7-top">
        <span>mauvais grain</span>
        <i />
      </header>
      {films.map((f) => (
        <article key={f.slug} className="d7-a">
          <button type="button" onClick={() => open(f)}>
            <h2>{HEADLINES[f.slug] ?? f.title}</h2>
            <HoverLoop film={f} className="d7-im" />
            <span className="d7-m">
              {f.category} — {f.client} — {f.year}
            </span>
          </button>
        </article>
      ))}
      {lb}
    </div>
  );
}

/* 8 — POP : affiches verticales, titres en lettres pixel de couleur. */
const POP = ["#f4e409", "#ff4d1c", "#b6ff3c", "#39e6ff", "#ff5fd2", "#f4e409", "#ff4d1c"];
export function D8({ films }: { films: Film[] }) {
  const [open, lb] = useLightbox();
  return (
    <div className="dx d8">
      <header className="d8-bar">
        <span>mauvais grain ⦿ réalisateur ⦾ studio</span>
        <nav>
          <span>films</span>
          <span>images</span>
          <span>studio</span>
          <span>contact</span>
        </nav>
      </header>
      <div className="d8-w">
        {films.map((f, k) => (
          <button key={f.slug} type="button" className="d8-t" onClick={() => open(f)}>
            <HoverLoop film={f} src={f.stills[Math.min(1, f.stills.length - 1)]} />
            <h2 style={{ color: POP[k % POP.length] }}>
              {f.title.split(" ").map((w, j) => (
                <span key={j}>{w}</span>
              ))}
            </h2>
            <p>
              {f.category} · {f.year} ▶
            </p>
          </button>
        ))}
      </div>
      {lb}
    </div>
  );
}

/* 9 — MINIMAL SOMBRE : une image, un titre, une ligne de numéros. */
export function D9({ films }: { films: Film[] }) {
  const MS = 7000;
  const [i, go] = useCycle(films.length, MS);
  const [open, lb] = useLightbox();
  const f = films[i];
  return (
    <div className="dx d9">
      <button type="button" className="d9-stage" onClick={() => open(f)} aria-label={`Voir ${f.title}`}>
        <Cross film={f} className="d9-bg" />
        <span className="d9-sh" />
        <span className="d9-t" key={f.slug}>
          <b>{f.title}</b>
          <span>
            {f.client} · {f.category}
          </span>
        </span>
      </button>
      <span className="d9-lg">MAUVAIS GRAIN</span>
      <nav className="d9-nav">
        <span>Films</span>
        <span>Clips</span>
        <span>Événementiel</span>
        <span>Tourisme</span>
        <span>Studio</span>
      </nav>
      <nav className="d9-nr">
        <span>FR</span>
        <span>Contact</span>
      </nav>
      <div className="d9-n">
        {films.map((x, k) => (
          <button key={x.slug} type="button" className={k === i ? "on" : ""} onClick={() => go(k)} aria-label={x.title}>
            {k + 1}
          </button>
        ))}
        <span
          key={i}
          className="d9-pr"
          style={{ left: `calc(28px + ${i} * var(--step))`, animationDuration: `${MS}ms` }}
        />
      </div>
      {lb}
    </div>
  );
}
