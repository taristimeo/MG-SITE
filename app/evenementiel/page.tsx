import type { Metadata } from "next";
import Link from "next/link";
import { Still } from "@/components/Poster";
import { HeroZoom } from "@/components/HeroZoom";
import { MaskTitle } from "@/components/MaskTitle";
import { Reveal } from "@/components/Reveal";
import { ProjectVideo } from "@/components/ProjectVideo";
import { ContactBand } from "@/components/ContactBand";
import { DevisModal } from "@/components/DevisModal";
import { projects, projectThumb, site } from "@/lib/site";

// Page de prospection événementielle. Elle n'est liée nulle part sur le site,
// n'apparaît pas dans le sitemap et n'est pas indexée : on l'envoie à la main,
// par lien, aux organisateurs qu'on démarche.
export const metadata: Metadata = {
  title: "Événementiel — Teaser & aftermovie",
  description: `${site.name}, studio de production vidéo à ${site.city} : le teaser qui remplit votre événement, l'aftermovie qui le fait durer.`,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/evenementiel" },
  openGraph: {
    title: "Votre événement mérite deux films — Mauvais Grain",
    description:
      "Le teaser remplit votre événement avant qu'il commence. L'aftermovie le fait durer, et vend déjà la prochaine édition.",
    url: `${site.url}/evenementiel`,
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
    moment: "Avant l'événement",
    title: "Le teaser",
    videoId: TEASER_ID,
    poster: "/evenementiel/teaser.jpg",
    videoTitle: "Les Déferlantes — Teaser",
    legend: "Les Déferlantes · Teaser",
    role: "Un format court, nerveux, pensé pour circuler. Le teaser installe l'ambiance, annonce la date et donne une raison de prendre son billet maintenant plutôt que demain.",
    gains: [
      "Lance la billetterie et relance les ventes à chaque temps fort de la communication.",
      "Donne à vos réseaux un contenu fort au moment exact où il compte.",
      "Présente l'événement aux partenaires et aux artistes avant même qu'il ait lieu.",
    ],
    link: null as null | { href: string; label: string },
  },
  {
    id: "aftermovie",
    index: "02",
    moment: "Après l'événement",
    title: "L'aftermovie",
    videoId: AFTERMOVIE_ID,
    poster: "/projects/deferlantes-2026/1.jpg",
    videoTitle: "Les Déferlantes 2026 — Aftermovie",
    legend: "Les Déferlantes 2026 · Aftermovie · Production IMPCT",
    role: "Quelques minutes pour faire revivre toute une édition. Les visages, la musique, la lumière : ceux qui y étaient le partagent, ceux qui l'ont manqué se promettent de venir.",
    gains: [
      "Remercie votre public et prolonge l'événement sur les réseaux, bien après la dernière note.",
      "Montre à vos partenaires et sponsors ce que leur présence a vraiment donné.",
      "Devient l'argument le plus convaincant pour vendre l'édition suivante.",
    ],
    link: { href: "/realisations/deferlantes-2026", label: "Voir la fiche du film" },
  },
];

const cycle = [
  {
    moment: "Avant",
    title: "On donne envie",
    text: "Le teaser crée l'attente, lance les ventes et donne le ton de l'édition.",
  },
  {
    moment: "Pendant",
    title: "On filme sans gêner",
    text: "Sur place, au cœur du public, discret pour l'organisation comme pour les artistes.",
  },
  {
    moment: "Après",
    title: "On fait durer",
    text: "L'aftermovie remercie, fait revivre et prépare déjà l'année d'après.",
  },
];

const gains = [
  {
    title: "Billetterie",
    text: "Un teaser qui circule, ce sont des billets vendus plus tôt, et un public qui arrive déjà conquis.",
  },
  {
    title: "Partenaires",
    text: "Des images qui montrent leur marque en situation, au milieu de la foule : de quoi renouveler les sponsors et convaincre les nouveaux.",
  },
  {
    title: "Réseaux",
    text: "Teaser, aftermovie, extraits courts : de quoi alimenter vos comptes avant, pendant et toute l'année qui suit.",
  },
  {
    title: "Image",
    text: "Votre événement a une identité. Le film la fixe, et la rend reconnaissable édition après édition.",
  },
];

const steps = [
  {
    title: "Échange",
    text: "On cale l'intention, l'ambiance, les temps forts, les contraintes d'accès et les délais. Vous savez ce qu'on filme avant qu'on arrive.",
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
  const references = ["deferlantes-2026", "la-medocaine", "graduation"]
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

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
          <h1 className="font-wide mt-5 max-w-[13ch] text-[clamp(2.9rem,10.5vw,8.5rem)] leading-[0.95] text-[var(--color-cream)]">
            <MaskTitle>Votre événement mérite deux films.</MaskTitle>
          </h1>
          <Reveal delay={300}>
            <p className="font-sans mt-7 max-w-[52ch] text-[17px] leading-relaxed text-[var(--color-bone-dim)] sm:mt-9 sm:text-[19px]">
              Le teaser remplit votre événement avant qu&apos;il commence.
              L&apos;aftermovie le fait durer bien après la dernière note, et
              vend déjà la prochaine édition.
            </p>
          </Reveal>
          <Reveal delay={420}>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 sm:mt-11">
              <DevisModal label="Parler de votre événement" />
              <a
                href="#teaser"
                className="font-cond text-[11px] tracking-[0.22em] text-[var(--color-bone-dim)] transition-colors duration-300 hover:text-[var(--color-terra)]"
              >
                Voir les deux films ↓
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

      {/* Les deux films. */}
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

      {/* Pourquoi les deux. */}
      <section className="px-5 pt-24 sm:px-8 sm:pt-40 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal as="p" className="font-cond text-xs tracking-[0.25em] text-[var(--color-terra)]">
            Pourquoi les deux
          </Reveal>
          <h2 className="font-wide mt-5 max-w-[18ch] text-[clamp(2.2rem,6vw,5rem)] leading-[1] text-[var(--color-cream)]">
            <MaskTitle>Les images de cette édition font le teaser de la suivante.</MaskTitle>
          </h2>
          <Reveal delay={200}>
            <p className="font-sans mt-8 max-w-[58ch] text-[17px] leading-relaxed text-[var(--color-bone-dim)] sm:text-[18px]">
              Confier les deux films au même réalisateur, c&apos;est une seule ligne
              visuelle d&apos;un bout à l&apos;autre de votre communication, un seul
              interlocuteur, et des images tournées une fois qui servent deux fois.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 sm:mt-20 md:grid-cols-3 md:gap-8">
            {cycle.map((c, i) => (
              <Reveal key={c.moment} delay={i * 110} className="border-t border-[var(--color-terra)] pt-6">
                <p className="font-cond text-[11px] tracking-[0.25em] text-[var(--color-terra)]">{c.moment}</p>
                <p className="font-wide mt-4 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-[var(--color-bone)]">{c.title}</p>
                <p className="font-sans mt-3 text-[15px] leading-relaxed text-[var(--color-bone-dim)]">{c.text}</p>
              </Reveal>
            ))}
          </div>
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

      {/* Références événementielles. */}
      <section className="px-5 pt-24 sm:px-8 sm:pt-40 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal as="p" className="font-cond text-xs tracking-[0.25em] text-[var(--color-terra)]">
            Ils nous ont confié leur événement
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 md:grid-cols-3 md:gap-6">
            {references.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <Link href={`/realisations/${p.slug}`} className="group block">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-[var(--color-ink-2)]">
                    <div className="h-full w-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                      <Still src={projectThumb(p)} alt={`${p.title} — film événementiel réalisé par Mauvais Grain`} />
                    </div>
                  </div>
                  <p className="font-wide mt-4 text-[clamp(1.4rem,2vw,1.8rem)] leading-tight text-[var(--color-bone)] transition-colors duration-500 group-hover:text-[var(--color-terra)]">
                    {p.title}
                  </p>
                  <p className="font-cond mt-1.5 text-[11px] tracking-[0.2em] text-[var(--color-bone-faint)]">
                    {p.client} · {p.year}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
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
