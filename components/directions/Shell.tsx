"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// Accueils plein écran : pas de pied de page, l'en-tête flotte sur l'image.
const FULL = [1, 9];
const LINKS = [
  ["realisations", "Réalisations"],
  ["studio", "Studio"],
  ["contact", "Contact"],
] as const;

/**
 * L'enveloppe d'une direction : son thème (classe tN), son en-tête, son menu
 * mobile plein écran et son pied de page. Les quatre pages d'une direction
 * (accueil, réalisations, studio, contact) vivent dedans.
 */
export function Shell({ n, children }: { n: number; children: React.ReactNode }) {
  const path = usePathname();
  const base = `/d/${n}`;
  const isHome = path === base;
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const cur = (s: string) => (path.startsWith(`${base}/${s}`) ? "page" : undefined);

  return (
    <div className={`dx t${n} ${isHome ? "is-home" : "is-sub"}`}>
      <header className="dn">
        <Link href={base} className="dn-logo" aria-label="Mauvais Grain — accueil">
          <span>Mauvais</span>
          <i>/</i>
          <span>Grain</span>
        </Link>
        <nav className="dn-links" aria-label="Navigation">
          {LINKS.map(([s, l]) => (
            <Link key={s} href={`${base}/${s}`} aria-current={cur(s)}>
              {l}
            </Link>
          ))}
        </nav>
        <button type="button" className="dn-burger" onClick={() => setOpen(true)} aria-expanded={open}>
          Menu
        </button>
      </header>

      {open && (
        <div className="dn-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="dn-close" onClick={() => setOpen(false)}>
            Fermer
          </button>
          <nav>
            <Link href={base} aria-current={isHome ? "page" : undefined}>
              Accueil
            </Link>
            {LINKS.map(([s, l]) => (
              <Link key={s} href={`${base}/${s}`} aria-current={cur(s)}>
                {l}
              </Link>
            ))}
          </nav>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </p>
        </div>
      )}

      <div className="dx-main">{children}</div>

      {!(isHome && FULL.includes(n)) && (
        <footer className="df">
          <p className="df-big">
            <Link href={`${base}/contact`}>On en parle →</Link>
          </p>
          <div className="df-row">
            <span>
              {site.name} — {site.city}
            </span>
            <span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
              {site.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </span>
            <span>© 2026</span>
          </div>
        </footer>
      )}
    </div>
  );
}
