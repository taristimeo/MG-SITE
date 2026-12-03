import {
  Anton,
  Antonio,
  Archivo,
  Archivo_Black,
  Inter,
  Playfair_Display,
  Silkscreen,
  Space_Mono,
  Unbounded,
} from "next/font/google";

// Les polices des neuf directions. Chacune expose une variable CSS ; seules
// les pages du banc d'essai les chargent.
const antonio = Antonio({ subsets: ["latin"], weight: ["100", "200", "300", "400"], variable: "--d-antonio", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--d-anton", display: "swap" });
const black = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--d-black", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--d-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--d-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], style: ["italic"], weight: ["500", "700"], variable: "--d-playfair", display: "swap" });
const pixel = Silkscreen({ subsets: ["latin"], weight: ["400", "700"], variable: "--d-pixel", display: "swap" });
const space = Space_Mono({ subsets: ["latin"], weight: ["400"], variable: "--d-space", display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--d-unbounded", display: "swap" });

export const directionFonts = [antonio, anton, black, archivo, inter, playfair, pixel, space, unbounded]
  .map((f) => f.variable)
  .join(" ");
