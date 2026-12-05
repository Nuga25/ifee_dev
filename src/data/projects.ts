// Single source of truth for projects: the featured section, the /projects/all
// grid and the chatbot's knowledge base all read from this list.

export type Project = {
  title: string;
  // Short description shown on the site
  subtitle: string;
  // Extra detail for the chatbot only; falls back to `subtitle`
  details?: string;
  thumbnail?: string;
  screenshots?: { src: string; caption?: string }[];
  stack: string;
  liveUrl?: string;
  githubUrl: string;
  isMobile?: boolean;
  // Featured projects show on the home page, the rest on /projects/all
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Interneefy",
    subtitle:
      "An internship management system designed to streamline the internship process for organizations from onboarding to evaluation.",
    details:
      "A full-stack internship management system built as her SIWES project. It streamlines the internship lifecycle for organizations, with dashboards for admins, supervisors and interns. Users can register, assign and track tasks, submit reports and monitor performance. Designed with scalability, clarity and real-world usability in mind.",
    thumbnail: "/images/interneefy-thumbnail.png",
    stack:
      "Next.js · React.js · TypeScript · Tailwind CSS · Node.js · PostgreSQL · Prisma",
    liveUrl: "https://interneefy-frontend.vercel.app/",
    githubUrl: "https://github.com/Nuga25/interneefy-frontend",
    featured: true,
  },
  {
    title: "ExamPulse",
    subtitle:
      "A mobile-based exam notification and scheduling system built with React Native and Firebase, featuring AI-powered course parsing via the Gemini API to auto-generate schedules, push notifications for exam reminders, and a Next.js admin dashboard for managing courses.",
    details:
      "A mobile-based exam notification and scheduling system built as her final year project. It uses AI-powered course parsing via the Gemini API to automatically generate exam schedules, sends push notifications and automated reminders to students, and includes a Next.js admin dashboard for managing courses and schedules.",
    screenshots: [
      { src: "/images/exampulse1.PNG", caption: "Home screen" },
      { src: "/images/exampulse2.PNG", caption: "Login screen" },
      { src: "/images/exampulse3.PNG", caption: "Exam schedule screen" },
      { src: "/images/exampulse4.PNG", caption: "Exam details screen" },
      { src: "/images/exampulse5.PNG", caption: "Notifications screen" },
      { src: "/images/exampulse6.png", caption: "Profile screen" },
    ],
    stack: "Expo · React Native · Firebase · Gemini AI · Next.js",
    githubUrl: "https://github.com/Nuga25/exampulse",
    isMobile: true,
    featured: true,
  },
  {
    title: "Wavelength Website",
    subtitle:
      "A responsive marketing site for a fictional creative/media studio — built with Next.js, TypeScript, and Tailwind CSS.",
    thumbnail: "/images/wavelength.png",
    stack: "Next.js · TypeScript · Tailwind",
    liveUrl: "https://wavelength-media-co.vercel.app/",
    githubUrl: "https://github.com/Nuga25/Wavelength-Media-Co.",
    featured: true,
  },
  {
    title: "Space Tourism Website",
    subtitle:
      "A frontend mentor challenge--responsive space tourism website that provides information about space travel and related services.",
    details:
      "A responsive multipage space-themed website built from a Frontend Mentor challenge. Includes navigation between destinations, crew members and technology pages.",
    thumbnail: "/images/space-tourism.png",
    stack: "TypeScript · React.js · Next.js · Tailwind CSS ",
    liveUrl: "https://space-tourism-website-henna.vercel.app/",
    githubUrl: "https://github.com/Nuga25/space-tourism-website",
  },
  {
    title: "Etch A Sketch",
    subtitle:
      "A web-based drawing playground based on the popular etch a sketch drawing toy invented back in days.",
    details:
      "A web-based drawing playground inspired by the classic Etch A Sketch toy, built as part of The Odin Project curriculum. Users can draw on a grid, choose different sizes and reset the canvas.",
    thumbnail: "/images/etch.png",
    stack: "HTML · CSS · JavaScript ",
    liveUrl: "https://nuga25.github.io/odin-etch-a-sketch-proj/",
    githubUrl: "https://github.com/Nuga25/odin-etch-a-sketch-proj",
  },
  {
    title: "Positivus Landing page",
    subtitle:
      "A landing page for Positivus, showcasing their products and services.",
    details:
      "A modern landing page for Positivus, showcasing their services and offerings. Designed with a clean layout, smooth flow and responsive design.",
    thumbnail: "/images/positivus.png",
    stack: "HTML · CSS · JavaScript ",
    liveUrl: "https://positivus-phi-dun.vercel.app/",
    githubUrl: "https://github.com/Nuga25/Positivus",
  },
  {
    title: "Loan Dashboard",
    subtitle:
      "A static loan dashboard application that helps users manage and track their loans effectively.",
    details:
      "A static loan dashboard application that lets users visualize loan metrics and repayment data. Includes charts, a responsive layout and clean design.",
    thumbnail: "/images/loan-dashboard.png",
    stack: "React.js · Tailwind CSS · JavaScript · Chart.js ",
    liveUrl: "https://loan-dashboard-rouge.vercel.app/",
    githubUrl: "https://github.com/Nuga25/loan-dashboard",
  },
  {
    title: "E-commerce Product Page",
    subtitle:
      "A responsive e-commerce product page that displays product details. A challenge by Frontend Mentor.",
    details:
      "A responsive e-commerce product detail page created from a Frontend Mentor challenge. Includes a product gallery, add-to-cart functionality and a clean responsive UI.",
    thumbnail: "/images/product-page.png",
    stack: "React.js · Tailwind CSS · TypeScript ",
    liveUrl: "https://e-commerce-product-page-gray-gamma.vercel.app/",
    githubUrl: "https://github.com/Nuga25/E-commerce-product-page",
  },
  {
    title: "Tic Tac Toe",
    subtitle:
      "This is a simple implementation of the classic Tic-Tac-Toe game. A project from TOP(The Odin Project).",
    details:
      "A simple, interactive implementation of the classic Tic-Tac-Toe game, built as part of The Odin Project curriculum, focusing on DOM manipulation, game logic, modular JavaScript patterns and responsive layout.",
    thumbnail: "/images/tic-tac-toe.png",
    stack: "HTML · CSS · JavaScript ",
    liveUrl: "https://nuga25.github.io/Tic-Tac-Toe/",
    githubUrl: "https://github.com/Nuga25/Tic-Tac-Toe",
  },
  {
    title: "Todo List",
    subtitle:
      "A simple and intuitive todo list application to help users manage their tasks effectively.",
    thumbnail: "/images/todo-list.png",
    stack: "HTML · CSS · JavaScript · localStorage",
    liveUrl: "https://nuga25.github.io/Todo-List/",
    githubUrl: "https://github.com/Nuga25/Todo-List",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
