export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Elena Rostova",
    role: "Cinematographer",
    quote: "Working with Dr. Moinuddin is a masterclass in visual storytelling. He sees light and shadow not just as elements of exposure, but as the very emotional fabric of the scene."
  },
  {
    id: "t2",
    name: "James Sterling",
    role: "Lead Actor, 'The Last Sermon'",
    quote: "He has an extraordinary ability to strip away an actor's defenses. He didn't just direct my performance; he guided me to find a truth I didn't know I had in me."
  },
  {
    id: "t3",
    name: "Sarah Chen",
    role: "Producer",
    quote: "Moinuddin possesses that rare combination of soaring artistic vision and grounded, meticulous execution. He respects the budget while never compromising the cinematic soul of the project."
  },
  {
    id: "t4",
    name: "David Aris",
    role: "Film Critic",
    quote: "A distinct, uncompromising voice in modern cinema. His films linger in the mind long after the credits roll, like a half-remembered dream that refuses to fade."
  },
  {
    id: "t5",
    name: "Marcus Thorne",
    role: "Composer",
    quote: "His understanding of rhythm—not just in dialogue, but in silence—makes scoring his films an absolute joy. He leaves space for the music to speak."
  }
];
