import type { FighterId } from "./fighters";

export interface Fight {
  id: string;
  evenement: string;
  date: string;
  dateIso: string;
  lieu: string;
  titre: string;
  /** The champion takes the red corner in a title fight. */
  rouge: FighterId;
  bleu: FighterId;
  vainqueur: FighterId;
  methode: string;
  round: number;
  temps: string;
}

export const fights: readonly Fight[] = [
  {
    id: "ufc-194",
    evenement: "UFC 194",
    date: "12 décembre 2015",
    dateIso: "2015-12-12",
    lieu: "MGM Grand Garden Arena, Las Vegas",
    titre: "Titre des poids plumes",
    rouge: "aldo",
    bleu: "mcgregor",
    vainqueur: "mcgregor",
    methode: "KO",
    round: 1,
    temps: "0:13",
  },
  {
    id: "ufc-229",
    evenement: "UFC 229",
    date: "6 octobre 2018",
    dateIso: "2018-10-06",
    lieu: "T-Mobile Arena, Las Vegas",
    titre: "Titre des poids légers",
    rouge: "khabib",
    bleu: "mcgregor",
    vainqueur: "khabib",
    methode: "soumission",
    round: 4,
    temps: "3:03",
  },
  {
    id: "ufc-294",
    evenement: "UFC 294",
    date: "21 octobre 2023",
    dateIso: "2023-10-21",
    lieu: "Etihad Arena, Abou Dabi",
    titre: "Titre des poids légers",
    rouge: "makhachev",
    bleu: "volkanovski",
    vainqueur: "makhachev",
    methode: "KO",
    round: 1,
    temps: "3:06",
  },
];
