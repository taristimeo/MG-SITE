import type { Film } from "@/components/directions/data";
import { DIRECTIONS } from "@/components/directions/data";
import { projectPreview, projects, projectStills, projectThumb, youtubeId } from "@/lib/site";

export const directionParams = () => DIRECTIONS.map((d) => ({ n: String(d.n) }));

export const films: Film[] = projects.map((p) => ({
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
