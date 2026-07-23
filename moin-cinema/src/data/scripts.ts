export interface Script {
  id: string;
  title: string;
  genre: string;
  logline: string;
  synopsis: string;
  status: 'Completed' | 'In Development' | 'Optioned';
  pages?: number;
  image: string;
}

export const scripts: Script[] = [
  {
    id: "driver",
    title: "Driver",
    genre: "Action / Thriller",
    logline: "An IT professional framed for an international bank heist must outsmart a fugitive tycoon with the help of a retired spy and a mysterious woman who call him their 'Driver'.",
    synopsis: "John, an IT professional, helps his professor build a system to track black money but gets framed and imprisoned. Escaping with a fellow inmate named Reddy, he discovers Reddy is a dangerous tycoon planning a global disaster. John must use his hacking skills to stop a nuclear threat, eventually learning that the professor and the woman he loves are actually a retired James Bond-like duo working against Reddy.",
    status: "In Development",
    image: "/images/films/film-poster-dark.jpg"
  }
];
