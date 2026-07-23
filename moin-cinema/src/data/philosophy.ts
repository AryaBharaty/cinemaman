export interface PhilosophyQuote {
  id: string;
  quote: string;
  context?: string;
}

export const philosophyQuotes: PhilosophyQuote[] = [
  {
    id: "p1",
    quote: "Cinema is not about capturing reality, but about revealing the emotional truth hidden within it.",
    context: "On the art of directing"
  },
  {
    id: "p2",
    quote: "A script is merely a blueprint; the true architecture of a film is built in the silence between the dialogue.",
    context: "On screenwriting"
  },
  {
    id: "p3",
    quote: "We don't watch films to escape our lives. We watch them to find the courage to live them.",
    context: "On the purpose of storytelling"
  },
  {
    id: "p4",
    quote: "Every frame is a choice. Every shadow is a secret. Every cut is a heartbeat.",
    context: "On visual language"
  },
  {
    id: "p5",
    quote: "The most profound special effect in cinema is a human face in the moment of realization.",
    context: "On working with actors"
  }
];
