import { notFound } from "next/navigation";
import { D1, D2, D3, D4, D5 } from "@/components/directions/A";
import { D6, D7, D8, D9 } from "@/components/directions/B";
import { films } from "./films";

const VIEWS = [D1, D2, D3, D4, D5, D6, D7, D8, D9];

export default async function DirectionHome({ params }: { params: Promise<{ n: string }> }) {
  const View = VIEWS[Number((await params).n) - 1];
  if (!View) notFound();
  return <View films={films} />;
}
