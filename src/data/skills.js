// Central source of truth for the Skills page.
// icon values map to lucide-react component names, resolved in SkillCard.jsx
export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML", icon: "FileCode" },
      { name: "CSS", icon: "Palette" },
      { name: "JavaScript", icon: "Braces" },
      { name: "React.js", icon: "Atom" },
      { name: "Responsive Design", icon: "Smartphone" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "Server" },
      { name: "Express.js", icon: "Route" },
      { name: "MongoDB", icon: "Database" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Services",
    skills: [
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "Github" },
      { name: "Firebase", icon: "Flame" },
      { name: "Vercel", icon: "Triangle" },
      { name: "Render", icon: "Cloud" },
    ],
  },
  {
    id: "other",
    title: "Other",
    skills: [
      { name: "REST APIs", icon: "Webhook" },
      { name: "Firebase Authentication", icon: "ShieldCheck" },
      { name: "Firestore", icon: "Database" },
      { name: "Razorpay Test Integration", icon: "CreditCard" },
    ],
  },
];

// Flat, condensed list used for the Home page skills preview.
export const featuredSkillNames = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Firebase",
];
