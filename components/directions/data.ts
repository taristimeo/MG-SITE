// Données partagées du banc d'essai (utilisables côté serveur comme côté client).
export type Film = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  thumb: string;
  stills: string[];
  preview?: string;
  yt: string | null;
};

export const DIRECTIONS = [
  { n: 1, name: "Affiche", line: "Sombre, cinéma. Un film plein écran, comme une affiche." },
  { n: 2, name: "Grand nom", line: "Le nom en énorme, posé sur la vidéo qui tourne." },
  { n: 3, name: "Noir massif", line: "Fond noir, lettres très grasses qui débordent de l'image." },
  { n: 4, name: "Mosaïque", line: "Blanc, de grandes vignettes, la liste des films à gauche." },
  { n: 5, name: "Catalogue", line: "Blanc, grille serrée de petites images légendées." },
  { n: 6, name: "Liste", line: "Crème, la liste des films à gauche, l'image qui répond à droite." },
  { n: 7, name: "Magazine", line: "Gros titres gras et photos en noir et blanc." },
  { n: 8, name: "Pop", line: "Affiches verticales, titres en lettres pixel de couleur." },
  { n: 9, name: "Minimal sombre", line: "Une image, un titre, une ligne de numéros." },
] as const;

