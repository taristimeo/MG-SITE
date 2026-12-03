import type { Metadata } from "next";
import "@/components/directions/directions.css";
import { Chooser } from "@/components/directions/Chooser";
import { directionFonts } from "./fonts";

// Banc d'essai privé : neuf directions à comparer. Jamais indexé.
export const metadata: Metadata = {
  title: "Neuf directions",
  robots: { index: false, follow: false },
};

export default function DirectionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`dz ${directionFonts}`}>
      <Chooser />
      {children}
    </div>
  );
}
