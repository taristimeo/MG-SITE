import type { Metadata } from "next";
import Link from "next/link";
import { Still } from "@/components/Poster";
import { HeroZoom } from "@/components/HeroZoom";
import { MaskTitle } from "@/components/MaskTitle";
import { Reveal } from "@/components/Reveal";
import { ProjectVideo } from "@/components/ProjectVideo";
import { ContactBand } from "@/components/ContactBand";
import { DevisModal } from "@/components/DevisModal";
import { site } from "@/lib/site";

// Page de prospection événementielle. Elle n'est liée nulle part sur le site,
// n'apparaît pas dans le sitemap et n'est pas indexée : on l'envoie à la main,
// par lien, aux organisateurs qu'on démarche.
export const metadata: Metadata = {
  title: "Une vidéo de votre événement, deux façons de la filmer",
  description: `${site.name}, studio de production vidéo à ${site.city} : un teaser percutant ou un aftermovie qui raconte, le film qui ressemble à votre événement.`,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/video-evenement-47oiiy" },
  openGraph: {
    title: "Une vidéo de votre événement, deux façons de la filmer — Mauvais Grain",
    description:
      "Deux façons de filmer votre événement : un teaser court et percutant, ou un aftermovie qui raconte l'édition et monte en puissance jusqu'au final.",
    url: `${site.url}/video-evenement-47oiiy`,
    images: [{ url: "/evenementiel/teaser.jpg", alt: "Les Déferlantes — teaser réalisé par Mauvais Grain" }],
    type: "website",
  },
};

const TEASER_ID = "Co7imw8k6Tk";
const AFTERMOVIE_ID = "spWfntmTgvg";

const films = [
  {
    id: "teaser",
    index: "01",
    moment: "L'impact",
    title: "Le teaser",
    videoId: TEASER_ID,
    poster: "/evenementiel/teaser.jpg",
    videoTitle: "Les Déferlantes — Teaser",
    legend: "Les Déferlantes · Teaser",
    role: "Court et graphique. Le teaser concentre l'énergie dès la première seconde : montage serré sur la musique, textes à l'image, couleur et noir et blanc mêlés. Il frappe vite et se partage facilement.",
    gains: [
      "Capte l'attention là où tout défile vite : réseaux, stories, écrans.",
      "Donne à votre événement une identité visuelle forte, reconnaissable en un coup d'œil.",
      "Parfait pour annoncer une date, relancer une billetterie ou faire monter l'attente.",
    ],
    link: null as null | { href: string; label: string },
  },
  {
    id: "aftermovie",
    index: "02",
    moment: "Le récit",
    title: "L'aftermovie",
    videoId: AFTERMOVIE_ID,
    poster: "/projects/deferlantes-2026/1.jpg",
    videoTitle: "Les Déferlantes 2026 — Aftermovie",
    legend: "Les Déferlantes 2026 · Aftermovie · Production IMPCT",
    role: "Plus long, construit comme une histoire. L'aftermovie pose l'ambiance, s'attarde sur les visages et la lumière, puis monte en puissance jusqu'au final, comme l'événement lui-même.",
    gains: [
      "Fait revivre l'ambiance à ceux qui y étaient, et la fait sentir à ceux qui l'ont manquée.",
      "Raconte toute l'édition : l'arrivée, l'ambiance qui s'installe, puis l'énergie qui monte jusqu'à la fin.",
      "Un film qu'on regarde jusqu'au bout, idéal pour votre site, YouTube ou vos partenaires.",
    ],
    link: { href: "/realisations/deferlantes-2026", label: "Voir la fiche du film" },
  },
];

const compare = [
  { label: "La construction", teaser: "Intense dès la première seconde", aftermovie: "Une montée en puissance, de l'ambiance au final" },
  { label: "La durée", teaser: "Court", aftermovie: "Plus long" },
  { label: "Le style", teaser: "Graphique : textes, effets, montage serré", aftermovie: "Immersif : les visages, la lumière, l'émotion" },
  { label: "L'effet", teaser: "Donner envie, tout de suite", aftermovie: "Faire revivre, raconter" },
  { label: "Où il vit", teaser: "Réseaux, stories, publicités", aftermovie: "Site, YouTube, partenaires" },
  { label: "Prenez-le si", teaser: "Vous voulez un impact immédiat", aftermovie: "Vous voulez raconter votre événement" },
];

const gains = [
  {
    title: "Billetterie",
    text: "Des images qui donnent envie, ce sont des billets vendus plus tôt et un public qui arrive déjà conquis.",
  },
  {
    title: "Partenaires",
    text: "Des images qui montrent leur marque en situation, au milieu de la foule : de quoi renouveler les sponsors et convaincre les nouveaux.",
  },
  {
    title: "Réseaux",
    text: "Le film et ses extraits courts : de quoi alimenter vos comptes bien après l'événement.",
  },
  {
    title: "Image",
    text: "Votre événement a une identité. Le film la fixe, et la rend reconnaissable édition après édition.",
  },
];

const steps = [
  {
    title: "Échange",
    text: "On choisit ensemble le bon format, puis on cale l'ambiance, les temps forts et les contraintes d'accès. Vous savez ce qu'on filme avant qu'on arrive.",
  },
  {
    title: "Tournage",
    text: "Sur place, de l'installation au dernier morceau, à hauteur de public. Un seul réalisateur, un seul interlocuteur.",
  },
  {
    title: "Montage",
    text: "Un récit calé sur la musique et sur l'énergie de l'édition. Une version de travail que vous validez avant la version finale.",
  },
  {
    title: "Livraison",
    text: "Des fichiers prêts à diffuser, aux formats dont vous avez besoin, y compris en vertical pour les réseaux.",
  },
];

export default function EvenementielPage() {
  return (
    <article className="pb-16 sm:pb-24">
      {/* Ouverture : l'image en fond, très assombrie, la promesse par-dessus. */}
      <header className="relative flex min-h-[86svh] flex-col justify-end overflow-hidden px-5 pb-14 pt-28 sm:min-h-[92svh] sm:px-8 sm:pb-20 lg:px-10">
        <div aria-hidden className="absolute inset-0">
          <div className="h-full w-full opacity-40">
            <HeroZoom>
              <Still src="/projects/deferlantes-2026/3.jpg" alt="" />
            </HeroZoom>
          </div>
          <div className="absolute inset-0 bg-[rgba(10,9,8,0.35)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,9,8,0.85)] via-transparent to-[var(--color-ink)]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1400px]">
          <Reveal as="p" className="font-cond text-sm tracking-[0.3em] text-[var(--color-terra)]">
            Événementiel
          </Reveal>
          <h1 className="font-wide mt-5 max-w-[17ch] text-[clamp(2.6rem,7.6vw,7rem)] leading-[0.95] text-[var(--color-cream)]">
            <MaskTitle>Une vidéo de votre événement, deux façons de la filmer.</MaskTitle>
          </h1>
          <Reveal delay={300}>
            <p className="font-sans mt-7 max-w-[52ch] text-[17px] leading-relaxed text-[var(--color-bone-dim)] sm:mt-9 sm:text-[19px]">
              Un teaser court qui frappe fort, ou un aftermovie qui raconte
              l&apos;édition et monte en puissance jusqu&apos;au final. Vous
              choisissez celui qui vous ressemble.
            </p>
          </Reveal>
          <Reveal delay={420}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 sm:mt-11">
              <DevisModal label="Parler de votre événement" />
              <a
                href="#teaser"
                className="font-cond text-[11px] tracking-[0.22em] text-[var(--color-bone-dim)] transition-colors duration-300 hover:text-[var(--color-terra)]"
              >
                Comparer les deux styles ↓
              </a>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Pour qui. */}
      <section className="px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-cond mx-auto max-w-[1400px] border-y border-[var(--color-line-soft)] py-5 text-[11px] leading-relaxed tracking-[0.22em] text-[var(--color-bone-faint)]">
            Festivals · Soirées · Concerts · Salons · Lancements · Séminaires ·
            Événements sportifs et d&apos;entreprise
          </p>
        </Reveal>
      </section>

      {/* Les deux styles, chacun avec son exemple. */}
      {films.map((f) => (
        <section key={f.id} id={f.id} className="scroll-mt-24 pt-20 sm:pt-32 lg:pt-40">
          <div className="px-5 sm:px-8 lg:px-10">
            <div className="mx-auto mb-8 flex max-w-[1600px] items-end justify-between gap-6 sm:mb-12">
              <div>
                <Reveal as="p" className="font-cond text-xs tracking-[0.25em] text-[var(--color-terra)]">
                  {f.index} — {f.moment}
                </Reveal>
                <h2 className="font-wide mt-3 text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.95] text-[var(--color-cream)]">
                  <MaskTitle>{f.title}</MaskTitle>
                </h2>
              </div>
            </div>
          </div>

          <ProjectVideo videoId={f.videoId} posterSrc={f.poster} title={f.videoTitle} />

          <div className="px-5 sm:px-8 lg:px-10">
            <div className="mx-auto mt-5 flex max-w-[1600px] flex-wrap items-baseline justify-between gap-3">
              <p className="font-cond text-[11px] tracking-[0.2em] text-[var(--color-bone-faint)]">{f.legend}</p>
              {f.link && (
                <Link
                  href={f.link.href}
                  className="font-cond text-[11px] tracking-[0.2em] text-[var(--color-bone-dim)] transition-colors duration-300 hover:text-[var(--color-terra)]"
                >
                  {f.link.label} →
                </Link>
              )}
            </div>

            <div className="mx-auto mt-14 grid max-w-[1400px] grid-cols-1 gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-5">
                <p className="font-cond text-xs tracking-[0.2em] text-[var(--color-terra)]">Son rôle</p>
                <p className="font-wide mt-4 text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.15] text-[var(--color-bone)]">
                  {f.role}
                </p>
              </Reveal>
              <div className="lg:col-span-6 lg:col-start-7">
                <Reveal as="p" className="font-cond text-xs tracking-[0.2em] text-[var(--color-terra)]">
                  Ce qu&apos;il fait pour vous
                </Reveal>
                <ul className="mt-4 border-t border-[var(--color-line-soft)]">
                  {f.gains.map((g, i) => (
                    <Reveal as="li" key={g} delay={i * 90} className="flex gap-5 border-b border-[var(--color-line-soft)] py-5">
                      <span className="font-cond pt-1 text-[11px] tracking-[0.2em] text-[var(--color-bone-faint)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-sans text-[16px] leading-relaxed text-[var(--color-bone-dim)] sm:text-[17px]">{g}</span>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Lequel choisir. */}
      <section className="px-5 pt-24 sm:px-8 sm:pt-40 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal as="p" className="font-cond text-xs tracking-[0.25em] text-[var(--color-terra)]">
            Lequel choisir
          </Reveal>
          <h2 className="font-wide mt-5 max-w-[16ch] text-[clamp(2.2rem,6vw,5rem)] leading-[1] text-[var(--color-cream)]">
            <MaskTitle>Deux styles, le même soin.</MaskTitle>
          </h2>

          <div className="mt-12 sm:mt-16">
            <div className="grid grid-cols-2 gap-x-6 border-b border-[var(--color-line)] pb-4 md:grid-cols-[14rem_1fr_1fr] md:gap-x-10">
              <span className="hidden md:block" />
              <a href="#teaser" className="font-wide text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight text-[var(--color-bone)] transition-colors duration-500 hover:text-[var(--color-terra)]">
                Le teaser
              </a>
              <a href="#aftermovie" className="font-wide text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight text-[var(--color-bone)] transition-colors duration-500 hover:text-[var(--color-terra)]">
                L&apos;aftermovie
              </a>
            </div>
            <dl>
              {compare.map((row, i) => (
                <Reveal key={row.label} delay={i * 70} className="grid grid-cols-2 gap-x-6 gap-y-2 border-b border-[var(--color-line-soft)] py-5 md:grid-cols-[14rem_1fr_1fr] md:gap-x-10 md:py-6">
                  <dt className="font-cond col-span-2 text-[11px] tracking-[0.2em] text-[var(--color-terra)] md:col-span-1 md:pt-1">
                    {row.label}
                  </dt>
                  <dd className="font-sans m-0 text-[15px] leading-relaxed text-[var(--color-bone-dim)] sm:text-[17px]">{row.teaser}</dd>
                  <dd className="font-sans m-0 text-[15px] leading-relaxed text-[var(--color-bone-dim)] sm:text-[17px]">{row.aftermovie}</dd>
                </Reveal>
              ))}
            </dl>
          </div>

          <Reveal delay={200}>
            <div className="mt-12 flex flex-col items-start gap-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-wide max-w-[30ch] text-[clamp(1.4rem,2.4vw,2rem)] leading-tight text-[var(--color-bone)]">
                Vous hésitez ? Décrivez-nous votre événement, on vous conseille le format le plus juste.
              </p>
              <DevisModal label="Demander conseil" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ce que vous y gagnez. */}
      <section className="px-5 pt-24 sm:px-8 sm:pt-40 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal as="p" className="font-cond text-xs tracking-[0.25em] text-[var(--color-terra)]">
              Ce que vous y gagnez
            </Reveal>
            <h2 className="font-wide mt-5 text-[clamp(2.2rem,5vw,4rem)] leading-[1] text-[var(--color-cream)]">
              <MaskTitle>Un film qui travaille pour vous.</MaskTitle>
            </h2>
          </div>
          <ol className="border-t border-[var(--color-line)] lg:col-span-7 lg:col-start-6">
            {gains.map((g, i) => (
              <Reveal as="li" key={g.title} delay={i * 80} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-[var(--color-line)] py-7 sm:grid-cols-[4rem_12rem_1fr] sm:py-9">
                <span className="font-cond pt-2 text-[11px] tracking-[0.2em] text-[var(--color-bone-faint)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-wide text-[clamp(1.5rem,2.4vw,2rem)] leading-tight text-[var(--color-bone)]">{g.title}</span>
                <span className="font-sans col-start-2 mt-2 text-[16px] leading-relaxed text-[var(--color-bone-dim)] sm:col-start-3 sm:mt-1">
                  {g.text}
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Comment ça se passe. */}
      <section className="px-5 pt-24 sm:px-8 sm:pt-40 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal as="p" className="font-cond text-xs tracking-[0.25em] text-[var(--color-terra)]">
            Comment ça se passe
          </Reveal>
          <h2 className="font-wide mt-5 text-[clamp(2.2rem,5vw,4rem)] leading-[1] text-[var(--color-cream)]">
            <MaskTitle>Simple pour vous, du brief au fichier.</MaskTitle>
          </h2>
          <ol className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="border-t border-[var(--color-line)] pt-6">
                <p className="font-cond text-[11px] tracking-[0.2em] text-[var(--color-bone-faint)]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="font-wide mt-3 text-[clamp(1.5rem,2.2vw,1.9rem)] leading-tight text-[var(--color-bone)]">{s.title}</p>
                <p className="font-sans mt-3 text-[15px] leading-relaxed text-[var(--color-bone-dim)]">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Appel à l'action. */}
      <section className="px-5 pt-24 text-center sm:px-8 sm:pt-40 lg:px-10">
        <Reveal>
          <p className="font-cond text-xs tracking-[0.25em] text-[var(--color-bone-faint)]">
            Votre prochaine édition
          </p>
        </Reveal>
        <h2 className="font-wide mx-auto mt-4 max-w-[14ch] text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.95] text-[var(--color-cream)]">
          <MaskTitle>On en parle ?</MaskTitle>
        </h2>
        <Reveal delay={200}>
          <div className="mx-auto mt-12 max-w-[1100px] sm:mt-16">
            <ContactBand />
          </div>
        </Reveal>
        <Reveal delay={300}>
          <p className="font-cond mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[11px] tracking-[0.2em] text-[var(--color-bone-dim)]">
            <a href={`mailto:${site.email}`} className="normal-case tracking-[0.08em] transition-colors duration-300 hover:text-[var(--color-terra)]">
              {site.email}
            </a>
            <a href={`tel:${site.phoneHref}`} className="transition-colors duration-300 hover:text-[var(--color-terra)]">
              {site.phone}
            </a>
          </p>
        </Reveal>
      </section>
    </article>
  );
}
