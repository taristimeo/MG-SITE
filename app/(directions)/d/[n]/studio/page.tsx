import { StudioPage } from "@/components/directions/pages";

export default async function DirectionStudio({ params }: { params: Promise<{ n: string }> }) {
  return <StudioPage n={Number((await params).n)} />;
}
