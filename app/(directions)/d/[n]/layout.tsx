import { notFound } from "next/navigation";
import { Shell } from "@/components/directions/Shell";
import { directionParams } from "./films";

export const generateStaticParams = directionParams;
export const dynamicParams = false;

export default async function DirectionLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ n: string }>;
}) {
  const n = Number((await params).n);
  if (!(n >= 1 && n <= 9)) notFound();
  return <Shell n={n}>{children}</Shell>;
}
