export interface SkillItem {
  name: string;
  level?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export const skillsData: SkillCategory[] = [
  {
    category: "Programming Languages",
    description:
      "Core languages for algorithmic problem solving, software engineering, and mobile development.",
    skills: [
      { name: "C", level: "HackerRank Gold Badge", highlight: true },
      { name: "C++", level: "HackerRank Gold Badge", highlight: true },
      { name: "Python", level: "Intermediate", highlight: true },
      { name: "Dart", level: "Basic", highlight: true },
    ],
  },
  {
    category: "Mobile & Backend Development",
    description:
      "Cross-platform mobile applications and scalable cloud/backend infrastructure.",
    skills: [
      { name: "Flutter", level: "Basic", highlight: true },
      { name: "Firebase", level: "Auth, Firestore, FCM, Storage", highlight: true },
      { name: "Node.js", level: "Full-Stack Web", highlight: true },
      { name: "Express", level: "RESTful APIs", highlight: true },
      { name: "MongoDB", level: "MERN Stack", highlight: true },
    ],
  },
  {
    category: "Web Technologies",
    description:
      "Frontend engineering, responsive design, and component-based user interfaces.",
    skills: [
      { name: "HTML", level: "Semantic Markup", highlight: true },
      { name: "CSS", level: "Responsive Design", highlight: true },
      { name: "JavaScript", level: "Core Web Language", highlight: true },
      { name: "React", level: "Component UI (MERN)", highlight: true },
    ],
  },
  {
    category: "Developer Tools & Advanced Tech",
    description:
      "Development environments, version control systems, and emerging technologies.",
    skills: [
      { name: "Git & GitHub", level: "Version Control", highlight: true },
      { name: "VS Code", level: "Primary IDE", highlight: true },
      { name: "Android Studio", level: "Basic", highlight: false },
      { name: "Hadoop", level: "Basic (Big Data)", highlight: false },
      { name: "Prompt Engineering", level: "Generative AI", highlight: true },
    ],
  },
];
