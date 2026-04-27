import type { RoadmapFAQ, RoadmapProjectIdea } from "./types"

export const roadmapsFAQ: RoadmapFAQ[] = [
  {
    q: "What is a roadmap on CodeMentor?",
    a: "A roadmap is an opinionated, week-by-week plan for getting from zero to job-ready in a specific role. Each one is broken into sections, and each section is broken into bite-sized nodes you actually click through and learn.",
  },
  {
    q: "How long does a roadmap take?",
    a: "Most domain roadmaps are designed to take 4–6 months at a steady pace of about 8–10 hours a week. You can absolutely go faster if you have more time — and slower is fine too. Your progress is saved automatically.",
  },
  {
    q: "Do I need any background to start?",
    a: "Beginner roadmaps assume you know how to use a computer and not much else. Intermediate and advanced ones list prerequisites at the top of the page so there are no surprises.",
  },
  {
    q: "What's the difference between a roadmap and a course?",
    a: "A course is a single linear thing. A roadmap is a curated path that pulls together lessons, projects, quizzes and reading from across CodeMentor — and ends with a portfolio you can actually show recruiters.",
  },
  {
    q: "Can I customise a roadmap?",
    a: "Yes. Open any roadmap and click 'Customise this path' to add or remove nodes. You can also start from a blank slate with the custom builder if none of the defaults fit you.",
  },
  {
    q: "Are the roadmaps free?",
    a: "Every roadmap is free to follow. Some advanced project tracks and 1:1 mentor reviews live behind CodeMentor Pro, but the entire structure, all nodes, all quizzes and all projects are open.",
  },
  {
    q: "How do I know I'm done?",
    a: "Each roadmap ends with a capstone project plus a final mock interview pack. When the progress bar hits 100% and your capstone is reviewed, you're ready to start applying.",
  },
  {
    q: "Will following a roadmap get me a job?",
    a: "On its own, no. Combined with shipped projects, a clean GitHub, a polished resume and consistent practice — yes. Roadmaps remove the guesswork; you still bring the work.",
  },
]

export const roadmapProjectIdeas: RoadmapProjectIdea[] = [
  {
    title: "Personal Portfolio v2",
    blurb: "A handcrafted site that shows off three real projects, with a working contact form.",
    skills: ["HTML", "CSS", "JavaScript", "Deployment"],
    level: "Beginner",
    hours: 12,
  },
  {
    title: "Habit Tracker (Web)",
    blurb: "Daily habits, streaks, weekly stats. Use Supabase for auth and storage.",
    skills: ["React", "Supabase", "TypeScript"],
    level: "Intermediate",
    hours: 24,
  },
  {
    title: "AI Email Writer",
    blurb: "Paste context, get a polished draft. Use streaming and a server action.",
    skills: ["Next.js", "AI SDK", "TypeScript"],
    level: "Intermediate",
    hours: 18,
  },
  {
    title: "Mobile Expense App",
    blurb: "Categorise expenses, weekly budgets and a clean chart screen.",
    skills: ["React Native", "Expo", "SQLite"],
    level: "Intermediate",
    hours: 30,
  },
  {
    title: "Real-time Chat",
    blurb: "Channels, presence, reactions. Lean on Supabase Realtime.",
    skills: ["Next.js", "Supabase", "Realtime"],
    level: "Advanced",
    hours: 40,
  },
  {
    title: "Movie Recommender",
    blurb: "Train on the MovieLens dataset and build a small UI on top.",
    skills: ["Python", "Pandas", "scikit-learn", "Flask"],
    level: "Advanced",
    hours: 36,
  },
  {
    title: "Mini Compiler",
    blurb: "Tokenize, parse and evaluate a tiny expression language. Surprisingly fun.",
    skills: ["TypeScript", "Algorithms"],
    level: "Advanced",
    hours: 30,
  },
  {
    title: "Smart Home Dashboard",
    blurb: "Read sensor data over MQTT and chart it live in the browser.",
    skills: ["IoT", "Node.js", "Charts"],
    level: "Advanced",
    hours: 36,
  },
]
