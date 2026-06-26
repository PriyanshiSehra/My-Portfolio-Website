export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tech: string[];
  date: string;
  featured: boolean;
  image: string;
  github?: string;
  demo?: string;
  highlights: string[];
}

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI & Machine Learning" },
  { id: "web", label: "Full-Stack Applications" },
  { id: "research", label: "Research & Experiments" },
  { id: "open-source", label: "Open Source" },
  { id: "creative", label: "Creative Projects" },
  { id: "security", label: "Forensics & Security" },
] as const;

export const projects: Project[] = [
  {
    slug: "movie-recommendation-system",
    title: "Movie Recommendation System",
    description:
      "Content-based movie recommendation engine analyzing 2,000+ records to generate accurate top-matching recommendations.",
    longDescription:
      "Built a content-based recommendation engine using Python that analyzes movie metadata — genres, cast, keywords, and overview — to compute similarity scores and suggest top-matching films. The system was deployed as a functional web application and validated across 100+ test scenarios for accuracy.",
    category: "ai-ml",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"],
    date: "2025-11",
    featured: true,
    image: "/images/placeholders/project-ai.svg",
    github: "https://github.com/PriyanshiSehra/MovieRecommender",
    highlights: [
      "Analysed 2,000+ movie records",
      "Content-based filtering with cosine similarity",
      "Deployed as a functional web application",
      "Validated on 100+ test scenarios",
    ],
  },
  {
    slug: "weather-application",
    title: "Weather Application",
    description:
      "Real-time weather data application with responsive UI, fetching live data with sub-2-second response times.",
    longDescription:
      "Developed a real-time weather application integrating the WeatherAPI to fetch current conditions, temperature, and forecasts. The system was optimised for cross-browser performance and validated across 50+ location-based queries for accuracy.",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript", "WeatherAPI"],
    date: "2025-11",
    featured: true,
    image: "/images/placeholders/project-web.svg",
    github: "https://github.com/PriyanshiSehra/weather-app",
    highlights: [
      "Real-time API integration with <2s response",
      "Tested across 50+ location-based queries",
      "Cross-browser responsive UI",
      "Optimised data rendering performance",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}
