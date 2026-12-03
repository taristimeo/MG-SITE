import Link from "next/link";
import { DevisForm } from "@/components/DevisForm";
import { clients, founder, processSteps, site, testimonials, values } from "@/lib/site";

const num = (k: number) => String(k + 1).padStart(2, "0");

/** La page Studio, commune aux neuf directions : le thème fait la différence. */
export function StudioPage({ n }: { n: number }) {
  return (
    <article className="pg">
      <header className="pg-head">
        <p className="pg-k">Le studio — depuis {site.founded}</p>
        <h1 className="pg-h1">Observer avant de filmer.</h1>
      </header>

      <section className="pg-split">
        <figure className="pg-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photo-studio.jpg" alt={`${founder.name}, ${founder.role}`} />
        </figure>
        <div>
          <p className="pg-k">
            {founder.name} — {founder.role}
          </p>
          <ul className="pg-lines">
            {founder.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pg-split pg-text">
        <h2 className="pg-h2">Un réalisateur, un interlocuteur, un film.</h2>
        <div>
          <p className="pg-p">
            {site.name} démarre à {site.city} en {site.founded}{" "}
            avec une idée simple : chaque commande mérite une vraie
            écriture. Clip, corporate, événement, territoire — le format change, l&apos;exigence reste. Avant de toucher
            une caméra, on pose des questions. Ce que vous faites, pourquoi vous le faites, à qui vous parlez. C&apos;est
            de là que vient le film.
          </p>
          <p className="pg-p">
            L&apos;exigence ne se voit pas toujours. Elle est dans le repérage qu&apos;on refait, le plan qu&apos;on
            garde, la couleur qu&apos;on reprend image par image. Ce travail discret sépare une vidéo correcte d&apos;un
            film dont on se souvient.
          </p>
        </div>
      </section>

      <section>
        <p className="pg-k">La méthode</p>
        <ol className="pg-rows">
          {processSteps.map((s, k) => (
            <li key={s.label}>
              <span className="pg-k">{num(k)}</span>
              <b className="pg-h3">{s.label}</b>
              <span className="pg-p">{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <p className="pg-k">Ce qu&apos;on vous doit</p>
        <div className="pg-cols">
          {values.map((v) => (
            <div key={v.title}>
              <b className="pg-h3">{v.title}</b>
              <p className="pg-p">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <p className="pg-k">Ils nous ont fait confiance</p>
        <p className="pg-h2 pg-clients">{clients.map((c) => c.name).join(", ")}.</p>
      </section>

      <section>
        <p className="pg-k">Ce qu&apos;ils en disent</p>
        <div className="pg-cols three">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote className="pg-p">« {t.quote} »</blockquote>
              <figcaption className="pg-k">{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <p className="pg-cta">
        <Link href={`/d/${n}/realisations`}>Voir les réalisations →</Link>
      </p>
    </article>
  );
}

/** La page Contact : les accès directs, puis la demande de devis. */
export function ContactPage() {
  return (
    <article className="pg">
      <header className="pg-head">
        <p className="pg-k">Un projet ?</p>
        <h1 className="pg-h1">On en parle.</h1>
      </header>
      <section className="pg-split pg-contact">
        <dl>
          <div>
            <dt className="pg-k">Écrire</dt>
            <dd>
              <a className="pg-h3 pg-mail" href={`mailto:${site.email}`}>
                {site.email.split("@")[0]}@<wbr />
                {site.email.split("@")[1]}
              </a>
            </dd>
          </div>
          <div>
            <dt className="pg-k">Appeler</dt>
            <dd>
              <a className="pg-h3" href={`tel:${site.phoneHref}`}>
                {site.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="pg-k">Venir</dt>
            <dd className="pg-p">
              {site.street}
              <br />
              {site.postalCode} {site.city}
            </dd>
          </div>
          <div>
            <dt className="pg-k">Suivre</dt>
            <dd className="pg-k pg-soc">
              {site.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>
        <div className="pg-form">
          <p className="pg-k">Décrire le projet — réponse sous 24 h</p>
          <DevisForm />
        </div>
      </section>
    </article>
  );
}
