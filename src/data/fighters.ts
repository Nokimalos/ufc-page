export type FighterId =
  | "aldo"
  | "mcgregor"
  | "khabib"
  | "makhachev"
  | "volkanovski"
  | "holloway"
  | "poirier"
  | "gsp"
  | "adesanya"
  | "jones"
  | "nunes";

export interface Fighter {
  id: FighterId;
  prenom: string;
  nom: string;
  genre: "m" | "f";
  /** Height and reach in centimetres, as announced on fight-night tale-of-the-tape graphics. */
  taille: number;
  allonge: number;
  pays: string;
  ceintures: readonly string[];
  photo: string;
}

export const fighters: Record<FighterId, Fighter> = {
  aldo: { id: "aldo", prenom: "José", nom: "Aldo", genre: "m", taille: 170, allonge: 178, pays: "Brésil", ceintures: ["Poids plumes"], photo: "/fighters/aldo.webp" },
  mcgregor: { id: "mcgregor", prenom: "Conor", nom: "McGregor", genre: "m", taille: 175, allonge: 188, pays: "Irlande", ceintures: ["Poids plumes", "Poids légers"], photo: "/fighters/mcgregor.webp" },
  khabib: { id: "khabib", prenom: "Khabib", nom: "Nurmagomedov", genre: "m", taille: 178, allonge: 178, pays: "Russie", ceintures: ["Poids légers"], photo: "/fighters/khabib.webp" },
  makhachev: { id: "makhachev", prenom: "Islam", nom: "Makhachev", genre: "m", taille: 178, allonge: 179, pays: "Russie", ceintures: ["Poids légers", "Poids mi-moyens"], photo: "/fighters/makhachev.webp" },
  volkanovski: { id: "volkanovski", prenom: "Alexander", nom: "Volkanovski", genre: "m", taille: 168, allonge: 182, pays: "Australie", ceintures: ["Poids plumes"], photo: "/fighters/volkanovski.webp" },
  holloway: { id: "holloway", prenom: "Max", nom: "Holloway", genre: "m", taille: 180, allonge: 175, pays: "États-Unis", ceintures: ["Poids plumes"], photo: "/fighters/holloway.webp" },
  poirier: { id: "poirier", prenom: "Dustin", nom: "Poirier", genre: "m", taille: 175, allonge: 183, pays: "États-Unis", ceintures: ["Poids légers, intérim"], photo: "/fighters/poirier.webp" },
  gsp: { id: "gsp", prenom: "Georges", nom: "St-Pierre", genre: "m", taille: 178, allonge: 193, pays: "Canada", ceintures: ["Poids mi-moyens", "Poids moyens"], photo: "/fighters/gsp.webp" },
  adesanya: { id: "adesanya", prenom: "Israel", nom: "Adesanya", genre: "m", taille: 193, allonge: 203, pays: "Nouvelle-Zélande", ceintures: ["Poids moyens"], photo: "/fighters/adesanya.webp" },
  jones: { id: "jones", prenom: "Jon", nom: "Jones", genre: "m", taille: 193, allonge: 215, pays: "États-Unis", ceintures: ["Poids mi-lourds", "Poids lourds"], photo: "/fighters/jones.webp" },
  nunes: { id: "nunes", prenom: "Amanda", nom: "Nunes", genre: "f", taille: 173, allonge: 175, pays: "Brésil", ceintures: ["Poids coqs, femmes", "Poids plumes, femmes"], photo: "/fighters/nunes.webp" },
};

export const roster: readonly FighterId[] = [
  "aldo",
  "mcgregor",
  "khabib",
  "makhachev",
  "volkanovski",
  "holloway",
  "poirier",
  "gsp",
  "adesanya",
  "jones",
  "nunes",
];

export const nomComplet = (f: Fighter): string => `${f.prenom} ${f.nom}`;
