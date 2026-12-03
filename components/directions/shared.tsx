"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export { DIRECTIONS, type Film } from "./data";
import type { Film } from "./data";

/** Extrait muet en boucle (ou image fixe si le film n'a pas d'extrait). */
export function Loop({ film, active = true, className = "" }: { film: Film; active?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(active);
  useEffect(() => {
    if (active) setArmed(true);
  }, [active]);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active) v.play().catch(() => {});
    else v.pause();
  }, [active, armed]);
  if (!film.preview) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={film.thumb} alt="" className={className} />;
  }
  return (
    <video
      ref={ref}
      className={className}
      src={armed ? film.preview : undefined}
      poster={film.thumb}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

/** Image qui devient extrait au survol. */
export function HoverLoop({ film, src, className = "" }: { film: Film; src?: string; className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <span className={`dz-hover ${className}`} onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src ?? film.thumb} alt="" loading="lazy" />
      {on && film.preview && <Loop film={film} active className="dz-hover-v" />}
    </span>
  );
}

/** Fond qui passe d'un film à l'autre en fondu, l'extrait du film courant en lecture. */
export function Cross({ film, className = "" }: { film: Film; className?: string }) {
  const prev = useRef<Film>(film);
  const [under, setUnder] = useState<Film>(film);
  useEffect(() => {
    setUnder(prev.current);
    prev.current = film;
  }, [film]);
  return (
    <div className={`dz-cross ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={under.thumb} alt="" />
      <div key={film.slug} className="dz-cross-in">
        <Loop film={film} active />
      </div>
    </div>
  );
}

/** Lecteur du film complet, en grand, par-dessus la page. */
export function useLightbox() {
  const [film, setFilm] = useState<Film | null>(null);
  const close = useCallback(() => setFilm(null), []);
  useEffect(() => {
    if (!film) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [film, close]);
  const node = film ? (
    <div className="dz-lb" role="dialog" aria-modal="true" aria-label={film.title} onClick={close}>
      <button type="button" className="dz-lb-x" onClick={close} aria-label="Fermer">
        Fermer ✕
      </button>
      <div className="dz-lb-f" onClick={(e) => e.stopPropagation()}>
        {film.yt ? (
          <iframe
            src={`https://www.youtube.com/embed/${film.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={film.title}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={film.thumb} alt={film.title} />
        )}
      </div>
      <p className="dz-lb-t">
        {film.title} — {film.client} · {film.year}
      </p>
    </div>
  ) : null;
  return [setFilm, node] as const;
}

/** Index qui avance tout seul (diaporama), avec remise à zéro quand on choisit à la main. */
export function useCycle(count: number, ms: number) {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % count), ms);
    return () => clearTimeout(t);
  }, [i, tick, count, ms]);
  const go = useCallback(
    (v: number) => {
      setI(((v % count) + count) % count);
      setTick((t) => t + 1);
    },
    [count],
  );
  return [i, go] as const;
}
