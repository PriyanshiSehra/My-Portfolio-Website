export interface Interest {
  id: string;
  title: string;
  description: string;
  color: string;
}

export const interests: Interest[] = [
  {
    id: "music",
    title: "Music",
    description: "I love singing.",
    color: "#f472b6",
  },
  {
    id: "dance",
    title: "Dance",
    description: "I love dancing.",
    color: "#a78bfa",
  },
  {
    id: "reading",
    title: "Reading & Writing",
    description: "I love reading and writing.",
    color: "#60a5fa",
  },
  {
    id: "tech",
    title: "Technology",
    description: "I love technology.",
    color: "#6ee7b7",
  },
  {
    id: "growth",
    title: "Growth",
    description:
      "I'm not perfect, and I don't want to be. I just want to keep learning and improving.",
    color: "#fbbf24",
  },
];
