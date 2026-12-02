// ============================================================
// SOB PLACEHOLDER INFO EKHANE — ei file-ta edit korlei pura site update hobe.
// ============================================================

export const profile = {
  name: "Moriam Chowdhury",
  designation: "Full-Stack Developer",
  tagline:
    "I build full-stack web apps with Next.js and TypeScript: authentication, databases, payments and clean interfaces. CSE student at IIUC, Bangladesh.",

  photo: "/images/photo.jpg",
  resume: "/resume .pdf",

  email: "moriamchowdhury01@gmail.com",
  phone: "+880 1XXX-XXXXXX",
  whatsapp: "8801XXXXXXXXX",

  location: "Chattogram, Bangladesh",

  socials: {
    github: "https://github.com/MoriamChowdhury",
  },
};

export const about = {
  paragraphs: [
    "Hi, I'm Moriam Chowdhury, a Computer Science and Engineering student from Bangladesh. I'm passionate about web development, problem solving, and building useful digital experiences.",

    "I build clean, responsive, and user-friendly web applications with HTML, CSS, JavaScript, TypeScript, React, and Next.js, backed by MongoDB, Firebase, and JWT authentication. I sharpen my programming and problem-solving skills through C and C++.",

    "My work includes full-stack projects like PizzaHub, Benevia, and BazarDor, plus Moonix, a lunar mission simulation experience developed for the NASA Space Apps Challenge. I believe in continuous learning, consistency, teamwork, and turning ideas into practical projects.",
  ],

  interests: [
    "Web Development",
    "Problem Solving",
    "Competitive Programming",
    "Space Exploration",
    "Learning New Technologies",
  ],
};

export const skills = [
  {
    category: "Frontend Development",
    items: [
      { name: "HTML5 & CSS3", level: 75 },
      { name: "JavaScript (ES6+)", level: 45 },
      { name: "React", level: 40 },
      { name: "Next.js", level: 30 },
      { name: "Tailwind CSS", level: 50 },
      { name: "TypeScript", level: 25 },
    ],
  },
  {
    category: "Programming & Problem Solving",
    items: [
      { name: "C", level: 70 },
      { name: "C++", level: 75 },
      { name: "Data Structures & Algorithms", level: 65 },
      { name: "Competitive Programming", level: 65 },
    ],
  },
  {
    category: "Backend & Database",
    items: [
      { name: "Node.js", level: 20 },
      { name: "MongoDB", level: 20 },
      { name: "Firebase", level: 20 },
      { name: "JWT Authentication", level: 20 },
      { name: "SQL / Oracle SQL", level: 40 },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git & GitHub", level: 65 },
      { name: "VS Code", level: 80 },
      { name: "Vite", level: 40 },
    ],
  },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "International Islamic University Chittagong (IIUC)",
    period: "Admission Year – Present",
    detail:
      "Currently pursuing a degree in Computer Science and Engineering, with an interest in web development, programming, and problem solving.",
  },
];

// Experience na thakle ei array khali ([]) rakho — section auto lukiye jabe.
// export const experience = [
//   {
//     role: "Frontend Developer Intern",
//     company: "Your Company Name",
//     period: "Jun 2026 – Aug 2026",
//     points: [
//       "React ar Tailwind CSS diye reusable UI component toiri korechi.",
//       "Design team-er Figma file theke responsive page implement korechi.",
//       "Code review-te participate kore best practice shikhechi.",
//     ],
//   },
// ];

export type Project = {
  id: string;
  name: string;
  image: string;
  short: string;
  description: string;
  stack: string[];
  live: string;
  github: string;
  challenges: string[];
  future: string[];
};

export const projects: Project[] = [
  {
    id: "pizzahub",
    name: "PizzaHub",
    image: "/images/pizzahub.png",
    short: "A role-based pizza ordering platform for customers, vendors and admins.",
    description:
      "PizzaHub is a full-stack pizza ordering platform with separate role-based access and dashboards for customers, vendors and admins. It features authentication, database integration and Stripe subscription payments.",
    stack: ["Next.js", "TypeScript", "Better Auth", "MongoDB", "Stripe", "Tailwind CSS"],
    live: "https://pizzahub-client-theta.vercel.app",
    github: "https://github.com/MoriamChowdhury/pizzahub-client",
    challenges: [
      "Designing role-based access so customers, vendors and admins each reach only their own dashboards.",
      "Integrating Stripe subscription payments.",
      "Setting up the authentication flow for login and registration correctly.",
    ],
    future: [
      "Adding live order tracking.",
      "Introducing reviews and ratings for pizzas.",
      "Adding analytics for vendors and admins.",
    ],
  },
  {
    id: "benevia",
    name: "Benevia",
    image: "/images/benevia.png",
    short: "A community platform to create, join and track local social service events.",
    description:
      "Benevia lets people create, join and track local social service events such as tree plantation drives and cleanups. It uses JWT-based authentication with an Express backend and a MongoDB database.",
    stack: ["Next.js", "TypeScript", "Express", "MongoDB", "JWT"],
    live: "https://benevia-client.vercel.app",
    github: "https://github.com/MoriamChowdhury/benevia-client",
    challenges: [
      "Securing protected routes and API requests with JWT authentication.",
      "Modelling events, participants and their status in MongoDB.",
      "Connecting the Next.js client to a separate Express API.",
    ],
    future: [
      "Adding event reminders by email or notification.",
      "Showing volunteer profiles and impact history.",
      "Adding photo galleries for completed events.",
    ],
  },
  {
    id: "bazardor",
    name: "BazarDor (বাজার দর)",
    image: "/images/project-1.png",
    short: "A price-tracking web app for monitoring market prices.",
    description:
      "BazarDor is a price-tracking website where users can view and compare product prices across different markets and save data by creating an account. It is a full-stack application featuring authentication, database integration, and a responsive user interface.",
    stack: ["Next.js", "Tailwind CSS", "MongoDB", "Better Auth"],
    live: "https://bajar-dor-beryl.vercel.app",
    github: "https://github.com/MoriamChowdhury/bajar-dor",
    challenges: [
      "Setting up the authentication flow for login and registration correctly.",
      "Implementing a pixel-perfect, responsive Figma design.",
      "Designing MongoDB data models and maintaining efficient data fetching performance.",
    ],
    future: [
      "Adding price history charts and trend analysis.",
      "Introducing price-drop alerts through email or notifications.",
      "Supporting both Bengali and English languages.",
    ],
  },
];