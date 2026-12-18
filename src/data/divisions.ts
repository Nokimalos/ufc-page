import type { FighterId } from "./fighters";

export interface Champion {
  nom: string;
  photo?: FighterId;
  note?: string;
}

export interface Division {
  id: string;
  genre: "h" | "f";
  nom: string;
  /** Upper limit in pounds; the lower limit is the previous division’s plus one. */
  limite: number;
  plancher?: number;
  champions: readonly Champion[];
}

export const divisions: readonly Division[] = [
  { id: "f-115", genre: "f", nom: "Pailles", limite: 115, champions: [{ nom: "Zhang Weili" }, { nom: "Joanna Jędrzejczyk" }] },
  { id: "f-125", genre: "f", nom: "Mouches", limite: 125, plancher: 116, champions: [{ nom: "Valentina Shevchenko" }] },
  { id: "f-135", genre: "f", nom: "Coqs", limite: 135, plancher: 126, champions: [{ nom: "Amanda Nunes", photo: "nunes" }, { nom: "Ronda Rousey" }] },
  { id: "h-125", genre: "h", nom: "Mouches", limite: 125, champions: [{ nom: "Demetrious Johnson" }] },
  { id: "h-135", genre: "h", nom: "Coqs", limite: 135, plancher: 126, champions: [{ nom: "Dominick Cruz" }, { nom: "Sean O’Malley" }] },
  {
    id: "h-145", genre: "h", nom: "Plumes", limite: 145, plancher: 136,
    champions: [{ nom: "José Aldo", photo: "aldo" }, { nom: "Conor McGregor", photo: "mcgregor" }, { nom: "Max Holloway", photo: "holloway" }, { nom: "Alexander Volkanovski", photo: "volkanovski" }, { nom: "Ilia Topuria" }],
  },
  {
    id: "h-155", genre: "h", nom: "Légers", limite: 155, plancher: 146,
    champions: [{ nom: "Khabib Nurmagomedov", photo: "khabib" }, { nom: "Conor McGregor", photo: "mcgregor" }, { nom: "Islam Makhachev", photo: "makhachev" }, { nom: "Ilia Topuria" }, { nom: "Dustin Poirier", photo: "poirier", note: "intérim" }],
  },
  { id: "h-170", genre: "h", nom: "Mi-moyens", limite: 170, plancher: 156, champions: [{ nom: "Georges St-Pierre", photo: "gsp" }, { nom: "Kamaru Usman" }, { nom: "Islam Makhachev", photo: "makhachev" }] },
  { id: "h-185", genre: "h", nom: "Moyens", limite: 185, plancher: 171, champions: [{ nom: "Anderson Silva" }, { nom: "Georges St-Pierre", photo: "gsp" }, { nom: "Israel Adesanya", photo: "adesanya" }] },
  { id: "h-205", genre: "h", nom: "Mi-lourds", limite: 205, plancher: 186, champions: [{ nom: "Jon Jones", photo: "jones" }, { nom: "Alex Pereira" }] },
  { id: "h-265", genre: "h", nom: "Lourds", limite: 265, plancher: 206, champions: [{ nom: "Cain Velasquez" }, { nom: "Jon Jones", photo: "jones" }, { nom: "Francis Ngannou" }] },
];

export const kilos = (livres: number): string =>
  (Math.round(livres * 0.45359237 * 10) / 10).toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** The scale runs from 110 to 270 lb. */
export const SCALE_MIN = 110;
export const SCALE_MAX = 270;
export const positionSurBalance = (livres: number): number => ((livres - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
