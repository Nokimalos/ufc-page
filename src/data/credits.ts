export interface Credit {
  sujet: string;
  auteur: string;
  licence: string;
  source: string;
}

/** Every photo on the page comes from Wikimedia Commons; the licences require this attribution. */
export const credits: readonly Credit[] = [
  { sujet: "José Aldo", auteur: "Andrius Petrucenia, recadrage UCinternational", licence: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Jos%C3%A9_Aldo,_UFC_189_World_Tour_London.jpg" },
  { sujet: "Conor McGregor", auteur: "Andrius Petrucenia", licence: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:Conor_McGregor_2015.jpg" },
  { sujet: "Khabib Nurmagomedov", auteur: "Airotcivss", licence: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Khabib_nurmagomedov_interview_2022_ufc_hall_of_fame.jpg" },
  { sujet: "Islam Makhachev", auteur: "Новости ННТ", licence: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Islam_Makhachev_2022_UFC_belt.png" },
  { sujet: "Alexander Volkanovski", auteur: "MMAnytt", licence: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Alexander_Volkanovski_at_UFC_232.jpg" },
  { sujet: "Max Holloway", auteur: "U.S. Joint Chiefs of Staff", licence: "domaine public", source: "https://commons.wikimedia.org/wiki/File:Max_Holloway_2018_(cropped).jpg" },
  { sujet: "Dustin Poirier", auteur: "Poatanfan24", licence: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Dustin_poirier_2024.jpg" },
  { sujet: "Georges St-Pierre", auteur: "Ryan Mallard", licence: "CC BY-SA 2.0", source: "https://commons.wikimedia.org/wiki/File:GeorgeStPierre.jpg" },
  { sujet: "Israel Adesanya", auteur: "MMAnytt", licence: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Israel_Adesanya_at_UFC_230.jpg" },
  { sujet: "Jon Jones", auteur: "Vengo Films", licence: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Jon_Jones_Posing.png" },
  { sujet: "Amanda Nunes", auteur: "MMAnytt", licence: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Ceremonial_weigh_ins_-_Amanda_Nunes_vs_Julianna_Pe%C3%B1a_UFC_269_(cropped).jpg" },
];

export const CREDIT_NOTE = "Photos détourées, recadrées et passées en noir et blanc pour cette page.";
