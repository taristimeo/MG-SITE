import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

// Le site « papier » d'origine de cette branche (nav + pied de page).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer year={new Date().getFullYear()} />
    </>
  );
}
