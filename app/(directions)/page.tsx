import Link from "next/link";
import { DIRECTIONS } from "@/components/directions/data";

// L'accueil du banc d'essai : les neuf directions, à ouvrir et à comparer.
export default function DirectionsHub() {
  return (
    <main className="dh">
      <h1>Neuf directions.</h1>
      <p>
        Neuf sites différents, montés avec tes films, tes extraits et tes images. Ouvre-les, défile, survole, clique
        sur un film. La barre noire en haut te fait passer de l&apos;un à l&apos;autre. Quand tu as choisi, donne-moi
        le numéro.
      </p>
      <div className="dh-g">
        {DIRECTIONS.map((d) => (
          <Link key={d.n} href={`/d/${d.n}`} className="dh-c">
            <span className="i">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/directions/s${d.n}.jpg`} alt={`Direction ${d.n} — ${d.name}`} />
            </span>
            <b>
              <i>{String(d.n).padStart(2, "0")}</i>
              {d.name}
            </b>
            <em>{d.line}</em>
          </Link>
        ))}
      </div>
    </main>
  );
}
