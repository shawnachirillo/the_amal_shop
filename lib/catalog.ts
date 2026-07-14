export type CatalogItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "thing" | "service";
  emoji: string;
  paper: "pink" | "yellow" | "blue" | "green" | "purple";
};

export const catalog: CatalogItem[] = [
  {
    id: "friendship-bracelet",
    name: "Friendship Bracelet",
    description: "A cheerful, one-of-a-kind bracelet handmade by Amal.",
    price: 8,
    category: "thing",
    emoji: "🌈",
    paper: "pink"
  },
  {
    id: "tiny-painting",
    name: "Tiny Painting",
    description: "A small original painting on sturdy art paper.",
    price: 12,
    category: "thing",
    emoji: "🎨",
    paper: "yellow"
  },
  {
    id: "surprise-card",
    name: "Surprise Card",
    description: "A bright handmade card for birthdays, thank-yous, or just because.",
    price: 6,
    category: "thing",
    emoji: "💌",
    paper: "blue"
  },
  {
    id: "custom-drawing",
    name: "Custom Drawing",
    description: "Tell Amal your favorite animal or idea and she will draw it her way.",
    price: 15,
    category: "service",
    emoji: "🖍️",
    paper: "green"
  },
  {
    id: "party-helper",
    name: "Little Party Helper",
    description: "A playful grown-up-supervised helper package for family celebrations.",
    price: 20,
    category: "service",
    emoji: "🎉",
    paper: "purple"
  }
];
