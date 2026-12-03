import { notFound } from "next/navigation";
import { D1, D2, D3, D4, D5 } from "@/components/directions/A";
import { D6, D7, D8, D9 } from "@/components/directions/B";
import { DIRECTIONS, type Film } from "@/components/directions/data";
import { projectPreview, projects, projectStills, projectThumb, youtubeId } from "@/lib/site";

export function generateStaticParams() {
  return DIRECTIONS.map((d) => ({ n: String(d.n) }));
}
export const dynamicParams = false;

const VIEWS = [D1, D2, D3, D4, D5, D6, D7, D8, D9];

export default async function DirectionPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const View = VIEWS[Number(n) - 1];
  if (!View) notFound();
  const films: Film[] = projects.map((p) => ({
    slug: p.slug,
    title: p.title,
    client: p.client,
    category: p.category,
    year: p.year,
    thumb: projectThumb(p),
    stills: projectStills(p),
    preview: projectPreview(p),
    yt: youtubeId(p.video),
  }));
  return <View films={films} />;
}
