"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { ProjectVideo } from "@/components/ProjectVideo";
import { ProjectStory, type StorySection } from "@/components/ProjectStory";

export type TabVideo = {
  label: string;
  videoId: string;
  posterSrc: string;
  text?: string;
  sections: StorySection[];
};

// Un lecteur, plusieurs films du même projet (teaser, aftermovie…). Les
// onglets reprennent le style des filtres de la page Réalisations : mot en
// mono, soulignement terracotta qui se trace sous l'onglet actif. Changer
// d'onglet remonte le lecteur sur l'affiche du film choisi, et remplace le
// récit (Le projet / L'approche / Le résultat) par celui de ce film.
// `between` : ce qui s'intercale entre le lecteur et le récit (le générique).
export function VideoTabs({
  videos,
  title,
  between,
}: {
  videos: TabVideo[];
  title: string;
  between?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const current = videos[active];

  return (
    <div>
      <div className="px-5 sm:px-8 lg:px-10">
        <div
          role="tablist"
          aria-label={`Films du projet ${title}`}
          className="mx-auto mb-5 flex max-w-[1600px] gap-7 sm:mb-6"
        >
          {videos.map((v, i) => (
            <button
              key={v.videoId}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`filter-chip font-cond text-[11px] tracking-[0.18em] transition-colors duration-300 ${
                i === active
                  ? "is-active text-[var(--color-cream)]"
                  : "text-[var(--color-bone-faint)] hover:text-[var(--color-bone)]"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        {current.text && (
          <p
            key={current.videoId}
            className="font-sans mx-auto mb-6 max-w-[1600px] text-[15px] leading-relaxed text-[var(--color-bone-dim)] sm:mb-8 sm:text-[17px]"
          >
            <span className="block max-w-[60ch]">{current.text}</span>
          </p>
        )}
      </div>
      <div role="tabpanel">
        <ProjectVideo
          key={current.videoId}
          videoId={current.videoId}
          posterSrc={current.posterSrc}
          title={`${title} — ${current.label}`}
        />
      </div>
      {between}
      <section className="px-5 pt-12 sm:px-8 sm:pt-28 lg:pt-36">
        <ProjectStory key={current.videoId} sections={current.sections} />
      </section>
    </div>
  );
}
