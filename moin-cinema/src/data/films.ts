export interface Film {
  id: string;
  title: string;
  year: string;
  role: string;
  genre: string;
  status: 'Completed' | 'In Production' | 'Pre-Production' | 'In Development';
  logline: string;
  synopsis: string;
  image: string;
  awards?: string[];
  festivals?: string[];
}

export const films: Film[] = [
  {
    id: "disha-encounter",
    title: "Disha Encounter",
    year: "2020",
    role: "Actor",
    genre: "Crime / Drama",
    status: "Completed",
    logline: "A dramatized retelling of the infamous Disha encounter case, bringing the harrowing events and the ensuing pursuit of justice to the screen.",
    synopsis: "Based on true events, the film delves into the shocking incident that gripped the nation. It explores the investigation, the public outcry, and the dramatic conclusion of the encounter, featuring a compelling performance by Dr. Moinuddin Mohammed in a pivotal role.",
    image: "/images/gallery/MRV_7359.JPG"
  }
];
