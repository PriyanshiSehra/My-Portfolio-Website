export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  color: string;
}

export const skillCategories: SkillCategory[] = [
  { id: "languages", label: "Languages", icon: "⟨⟩", color: "#60a5fa" },
  { id: "tools", label: "Tools & Platforms", icon: "⚙", color: "#a78bfa" },
  { id: "libraries", label: "Libraries", icon: "📦", color: "#f472b6" },
  { id: "concepts", label: "Core Concepts", icon: "🧠", color: "#6ee7b7" },
];

export const skills: Skill[] = [
  { name: "C", level: 85, category: "languages" },
  { name: "C++", level: 90, category: "languages" },
  { name: "Python", level: 85, category: "languages" },
  { name: "SQL", level: 75, category: "languages" },
  { name: "JavaScript", level: 70, category: "languages" },
  { name: "HTML/CSS", level: 80, category: "languages" },

  { name: "Git & GitHub", level: 85, category: "tools" },
  { name: "VS Code", level: 90, category: "tools" },
  { name: "Jupyter Notebook", level: 80, category: "tools" },
  { name: "Google Colab", level: 75, category: "tools" },
  { name: "Streamlit", level: 70, category: "tools" },

  { name: "NumPy", level: 80, category: "libraries" },
  { name: "Pandas", level: 80, category: "libraries" },
  { name: "Scikit-learn", level: 70, category: "libraries" },
  { name: "C++ STL", level: 85, category: "libraries" },

  { name: "Data Structures & Algorithms", level: 85, category: "concepts" },
  { name: "Object-Oriented Programming", level: 80, category: "concepts" },
  { name: "Operating Systems", level: 70, category: "concepts" },
  { name: "Computer Architecture", level: 70, category: "concepts" },
  { name: "Machine Learning", level: 65, category: "concepts" },
];
