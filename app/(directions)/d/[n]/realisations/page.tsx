import { FilmsPage } from "@/components/directions/Films";
import { films } from "../films";

export default async function DirectionFilms({ params }: { params: Promise<{ n: string }> }) {
  return <FilmsPage n={Number((await params).n)} films={films} />;
}
