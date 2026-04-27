import type { Roadmap } from "./types"

/**
 * Career-domain roadmaps. Each one is a real path you'd walk from absolute
 * beginner to job-ready, written in a "real developer explaining it" tone.
 */
export const domainRoadmaps: Roadmap[] = [
  /* ============================================================
     Frontend Developer
     ============================================================ */
  {
    slug: "frontend",
    title: "Frontend Developer",
    tagline: "Build the part of the product people actually see and click.",
    description:
      "Frontend is where design meets engineering. You'll learn how browsers turn HTML, CSS and JavaScript into living interfaces, then layer on a modern framework, accessibility, performance and the tooling teams really use.",
    accent: "from-cyan-500 to-blue-600",
    icon: "FE",
    hours: 220,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        summary: "Get the holy trinity solid before anything else.",
        nodes: [
          { id: "html", title: "HTML & semantics", note: "The structure of a page. Get headings, lists, forms and landmarks right and accessibility is half-done.", level: "Beginner", href: "/learn/html" },
          { id: "css", title: "CSS basics", note: "Box model, the cascade, units, pseudo-classes. The bedrock of every visual change you'll make.", level: "Beginner", href: "/learn/css" },
          { id: "layout", title: "Flexbox & Grid", note: "Two layout systems that solved 90% of CSS pain. Learn flex first, grid second.", level: "Beginner", href: "/learn/css" },
          { id: "js", title: "JavaScript fundamentals", note: "Variables, types, conditions, functions, arrays, objects. Don't skip ahead — this is your foundation.", level: "Beginner", href: "/learn/javascript" },
          { id: "dom", title: "DOM manipulation", note: "How JS reads and changes the page. Selecting, listening to events, updating content.", level: "Beginner", href: "/learn/javascript/intermediate" },
        ],
      },
      {
        kind: "Core Skills",
        summary: "Stuff every junior frontend dev is expected to know.",
        nodes: [
          { id: "responsive", title: "Responsive design", note: "Media queries, mobile-first thinking, fluid typography. If your site breaks on a phone, you're not done.", level: "Beginner" },
          { id: "git", title: "Git & GitHub", note: "Track every change, collaborate without overwriting each other, deploy with confidence.", level: "Beginner", href: "/learn/git" },
          { id: "browser-tools", title: "Browser DevTools", note: "Inspect, debug, profile. Spend an hour exploring them — it pays back forever.", level: "Beginner" },
          { id: "fetch", title: "Fetch & APIs", note: "Talk to a backend over HTTP. Understand promises, async/await and how to handle errors gracefully.", level: "Intermediate", href: "/learn/javascript/advanced" },
          { id: "forms", title: "Forms & validation", note: "Real-world UIs are mostly forms. Learn controlled inputs, native validation and submission flows.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        summary: "Pick a framework, learn state, and start shipping real apps.",
        nodes: [
          { id: "react", title: "React (or Vue / Svelte)", note: "Component-based UI is the industry default. React has the biggest job market right now.", level: "Intermediate", href: "/learn/react" },
          { id: "ts", title: "TypeScript", note: "JS with types. Catches bugs before users do, and most modern codebases are written in it.", level: "Intermediate", href: "/learn/typescript" },
          { id: "state", title: "State management", note: "Local state with hooks, then Zustand / Redux / Context for app-wide state when you need it.", level: "Intermediate" },
          { id: "router", title: "Routing", note: "How URLs map to screens. React Router or Next.js's file-based router.", level: "Intermediate" },
          { id: "tailwind", title: "Tailwind / CSS-in-JS", note: "Utility classes feel weird for an hour, then save you years. Learn at least one styling system well.", level: "Intermediate", href: "/learn/tailwindcss" },
        ],
      },
      {
        kind: "Advanced Topics",
        summary: "What separates juniors from mid-level engineers.",
        nodes: [
          { id: "perf", title: "Performance", note: "Lazy loading, code splitting, image optimization, Core Web Vitals. Fast sites convert better, full stop.", level: "Advanced" },
          { id: "ssr", title: "SSR & static rendering", note: "Render on the server (Next.js) or at build time. Better SEO, faster first paint.", level: "Advanced", href: "/learn/nextjs" },
          { id: "a11y", title: "Accessibility (a11y)", note: "Keyboard navigation, ARIA, color contrast, screen readers. Not optional in 2026.", level: "Advanced" },
          { id: "testing", title: "Testing", note: "Unit (Vitest/Jest), component (Testing Library), e2e (Playwright). Trust your refactors.", level: "Advanced" },
          { id: "patterns", title: "Architecture & patterns", note: "When to extract a component, when to colocate, how to keep a codebase from becoming spaghetti.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        summary: "Don't just learn — ship. Hiring managers read your portfolio in 90 seconds.",
        nodes: [
          { id: "p-portfolio", title: "Portfolio site", note: "Your own site, designed by you, deployed by you. The single most useful thing you'll build.", level: "Beginner" },
          { id: "p-todo", title: "Todo app with persistence", note: "Add, edit, delete, filter — saved to localStorage or a backend. Classic for a reason.", level: "Beginner" },
          { id: "p-dashboard", title: "Dashboard with charts", note: "Pull data from an API, render charts, add filters. Real-world product work.", level: "Intermediate" },
          { id: "p-ecommerce", title: "Mini e-commerce flow", note: "Product list, cart, checkout. Hits routing, state, forms, and accessibility all at once.", level: "Advanced" },
          { id: "p-clone", title: "Clone of a product you love", note: "Pick something popular and rebuild the UI. Forces you to make real product decisions.", level: "Intermediate" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        summary: "The day-to-day toolbox.",
        nodes: [
          { id: "vite", title: "Vite or Next.js", note: "Modern build tools. Vite for SPAs, Next.js for full-stack React.", level: "Intermediate" },
          { id: "pkg", title: "npm / pnpm / yarn", note: "Package managers. Pick one and learn its lockfile, scripts and workspaces.", level: "Beginner" },
          { id: "lint", title: "ESLint & Prettier", note: "Catch bad patterns automatically and stop debating tabs vs spaces in PRs.", level: "Intermediate" },
          { id: "deploy", title: "Vercel / Netlify", note: "Deploy a frontend in literally 60 seconds. Both have generous free tiers.", level: "Beginner" },
          { id: "design-tools", title: "Figma basics", note: "You don't need to design — but you need to read a Figma file without panicking.", level: "Beginner" },
        ],
      },
      {
        kind: "Career Preparation",
        summary: "How to actually get hired.",
        nodes: [
          { id: "resume", title: "Resume & GitHub", note: "Pin your best 4 repos. Write READMEs that explain why a project exists, not just how to run it.", level: "Beginner" },
          { id: "interview-js", title: "JS interview prep", note: "Closures, this, event loop, prototypes. Top 30 questions cover 90% of what's asked.", level: "Intermediate" },
          { id: "system-design", title: "Frontend system design", note: "Design Twitter's feed. Design a chat UI. Practise out loud, not in your head.", level: "Advanced" },
          { id: "soft", title: "Communication", note: "Standups, PR reviews, writing tickets. Engineers who write well move up faster.", level: "Intermediate" },
        ],
      },
    ],
  },

  /* ============================================================
     Backend Developer
     ============================================================ */
  {
    slug: "backend",
    title: "Backend Developer",
    tagline: "Build the engines, APIs and data layers that power every product.",
    description:
      "Backend is everything users don't see: APIs, business logic, databases, queues, auth. You'll learn to design systems that stay correct under load — and make sense to the next engineer who reads them.",
    accent: "from-emerald-500 to-teal-600",
    icon: "BE",
    hours: 240,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        summary: "Pick a language, then nail the basics of how the web actually works.",
        nodes: [
          { id: "lang", title: "Pick a language", note: "Python, Node.js, Go or Java are all great first choices. Don't agonize — they all teach the same ideas.", level: "Beginner", href: "/learn/python" },
          { id: "syntax", title: "Syntax & control flow", note: "Variables, types, conditionals, loops, functions. The atoms of every program you'll write.", level: "Beginner" },
          { id: "data-structures", title: "Lists, maps, sets", note: "When to use which, and why dictionaries are O(1) on average. You'll use these every single day.", level: "Beginner" },
          { id: "http", title: "How HTTP works", note: "Methods, status codes, headers, cookies. The protocol behind every API you'll ever build.", level: "Beginner" },
          { id: "json", title: "JSON & serialization", note: "How structured data moves across the wire. Almost every API speaks it.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "rest", title: "REST APIs", note: "Resources, verbs, status codes. Build a CRUD API with a real framework before chasing GraphQL.", level: "Intermediate" },
          { id: "framework", title: "Backend framework", note: "Express (Node), FastAPI (Python), Spring Boot (Java). Routing, middleware, error handling.", level: "Intermediate", href: "/learn/express" },
          { id: "sql-basics", title: "SQL basics", note: "SELECT, JOIN, GROUP BY. Even NoSQL teams expect you to know SQL.", level: "Beginner", href: "/learn/sql" },
          { id: "orm", title: "ORM or query builder", note: "Prisma, SQLAlchemy, JPA — your safety net against SQL injection and typos.", level: "Intermediate" },
          { id: "auth", title: "Auth & sessions", note: "Hashing passwords (bcrypt), session cookies vs JWTs, OAuth flows.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "validation", title: "Input validation", note: "Never trust the client. Use a schema validator (Zod, Pydantic) for every endpoint.", level: "Intermediate" },
          { id: "errors", title: "Errors & logging", note: "Structured errors, request IDs, correlation logs. Future-you will thank present-you.", level: "Intermediate" },
          { id: "testing", title: "Testing", note: "Unit tests for logic, integration tests against a real DB, contract tests at the boundary.", level: "Intermediate" },
          { id: "indexes", title: "Database indexing", note: "Without an index, queries do full table scans. Read EXPLAIN — it's the most useful command in databases.", level: "Intermediate" },
          { id: "caching", title: "Caching", note: "In-memory, Redis, HTTP caching. Knowing what to cache is harder than knowing how.", level: "Intermediate", href: "/learn/redis" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "scaling", title: "Scaling & load", note: "Vertical vs horizontal, stateless services, sticky sessions, read replicas.", level: "Advanced" },
          { id: "queues", title: "Background jobs & queues", note: "Move slow work out of the request path with BullMQ, Celery or SQS.", level: "Advanced" },
          { id: "streaming", title: "Streaming & websockets", note: "Real-time updates, server-sent events, websockets for chat-like UIs.", level: "Advanced" },
          { id: "distributed", title: "Distributed systems basics", note: "CAP theorem, idempotency, eventual consistency. Even monoliths benefit from this thinking.", level: "Advanced" },
          { id: "security", title: "Security best practices", note: "OWASP Top 10. CSRF, XSS, SSRF, rate limiting, secrets management. Read each one once a year.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-blog-api", title: "Blog API with auth", note: "Posts, comments, users, JWT auth. Hits 80% of what real backends do.", level: "Beginner" },
          { id: "p-shortener", title: "URL shortener", note: "Redirects, analytics, rate limiting. Small surface, lots of decisions.", level: "Intermediate" },
          { id: "p-realtime", title: "Real-time chat", note: "Websockets, presence, message history. Painful in the best way.", level: "Advanced" },
          { id: "p-jobs", title: "Job queue worker", note: "API enqueues work, worker processes it, status endpoint reports progress.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "docker", title: "Docker", note: "Same environment in dev, CI and prod. Foundational devops skill.", level: "Intermediate", href: "/learn/docker" },
          { id: "ci", title: "CI/CD", note: "GitHub Actions, GitLab CI. Run tests on every PR. Auto-deploy on merge.", level: "Intermediate" },
          { id: "monitoring", title: "Logs, metrics, traces", note: "You can't fix what you can't see. Wire up Sentry, OpenTelemetry, or whatever your team uses.", level: "Intermediate" },
          { id: "iac", title: "Infrastructure as code", note: "Terraform or Pulumi. Click-ops doesn't scale past one engineer.", level: "Advanced" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "interview-algo", title: "Algorithms & data structures", note: "Most backend interviews lean on these. Two pointers, hash maps, BFS/DFS — practice 80–100 problems.", level: "Intermediate" },
          { id: "interview-design", title: "System design", note: "Design a URL shortener, a feed, a rate limiter. Out loud. With a whiteboard.", level: "Advanced" },
          { id: "open-source", title: "Open source", note: "One small contribution to a project you actually use is worth a hundred fake portfolio repos.", level: "Intermediate" },
        ],
      },
    ],
  },

  /* ============================================================
     Full Stack Developer
     ============================================================ */
  {
    slug: "fullstack",
    title: "Full Stack Developer",
    tagline: "Ship a complete product — from button click to database row — by yourself.",
    description:
      "Full-stack engineers carry an idea end-to-end. You'll combine the frontend mindset with backend rigor, and learn the connective tissue: auth, deployments, observability and the dozen tiny decisions that turn code into a product.",
    accent: "from-violet-500 to-fuchsia-600",
    icon: "FS",
    hours: 320,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "html-css", title: "HTML, CSS, JavaScript", note: "If you can read these three, every framework on top makes sense.", level: "Beginner" },
          { id: "git", title: "Git workflow", note: "Branches, PRs, rebase vs merge. Even solo, it'll save your work.", level: "Beginner" },
          { id: "shell", title: "Terminal basics", note: "Navigate, install, run scripts, ssh. Stop fearing the black window.", level: "Beginner" },
          { id: "http", title: "Web fundamentals", note: "How a request becomes a response: DNS, TCP, HTTP, cookies, CORS.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "react", title: "React + Next.js", note: "The default full-stack JS combo. Server components let you render on the server like it's 2010 again.", level: "Intermediate", href: "/learn/nextjs" },
          { id: "ts", title: "TypeScript", note: "Same language across client and server, types catch bugs at the boundary.", level: "Intermediate", href: "/learn/typescript" },
          { id: "db", title: "PostgreSQL", note: "The default modern relational database. JSON columns, full-text search, extensions.", level: "Intermediate", href: "/learn/postgresql" },
          { id: "auth", title: "Authentication", note: "Supabase, NextAuth or Clerk. Don't roll your own auth as a beginner.", level: "Intermediate" },
          { id: "api-design", title: "API design", note: "REST, server actions, tRPC. Pick the simplest thing for the job.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "validation", title: "End-to-end validation", note: "Zod schema once, used on client form and server endpoint. One source of truth.", level: "Intermediate" },
          { id: "state-server", title: "Client/server state", note: "React Query / SWR for server state. Local state stays in components.", level: "Intermediate" },
          { id: "uploads", title: "File uploads & storage", note: "Vercel Blob, S3, Supabase Storage. Know how a signed URL works.", level: "Intermediate" },
          { id: "email", title: "Transactional email", note: "Resend, SendGrid. Welcome emails, password resets, receipts.", level: "Intermediate" },
          { id: "billing", title: "Payments (Stripe)", note: "Checkout sessions, webhooks, subscriptions. Test with their test cards.", level: "Intermediate" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "perf", title: "Web performance", note: "Streaming, Suspense, image optimization, edge runtime. Make pages feel instant.", level: "Advanced" },
          { id: "obs", title: "Logs, errors, analytics", note: "Sentry for errors, PostHog or Vercel Analytics for product metrics.", level: "Advanced" },
          { id: "ci", title: "CI/CD pipelines", note: "Lint, type-check, test, deploy preview, deploy prod. All on every PR.", level: "Advanced" },
          { id: "scaling", title: "Scaling reads", note: "Caching, ISR, edge data, read replicas. Most products break on reads first.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-saas", title: "Mini SaaS", note: "Auth, paywall, dashboard, cancellation. Ship one and you've seen the whole loop.", level: "Advanced" },
          { id: "p-marketplace", title: "Two-sided marketplace MVP", note: "Listings, search, messaging, reviews. Hard, but resume gold.", level: "Advanced" },
          { id: "p-clone-feed", title: "Twitter clone", note: "Auth, follow graph, timeline, image upload. Classic full-stack stretch project.", level: "Intermediate" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "vercel", title: "Vercel / Netlify / Fly.io", note: "Pick a host, learn its quirks. Vercel for Next.js is hard to beat.", level: "Intermediate" },
          { id: "supabase", title: "Supabase", note: "Postgres, auth, storage, edge functions. Solo-founder superpower.", level: "Intermediate", href: "/learn/supabase" },
          { id: "shadcn", title: "shadcn/ui + Tailwind", note: "Production-ready components you actually own. Read the source.", level: "Intermediate" },
          { id: "monorepo", title: "Monorepos (Turborepo)", note: "Share types, components, configs across apps. Teams of 2+ benefit immediately.", level: "Advanced" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "ship-3", title: "Ship 3 polished projects", note: "Beats 30 unfinished tutorials. Hiring managers can tell the difference instantly.", level: "Intermediate" },
          { id: "write", title: "Write what you learn", note: "Even a short README is a portfolio piece. A blog post is a 10x portfolio piece.", level: "Intermediate" },
          { id: "interview", title: "Mock interviews", note: "Practice talking through code. Communication wins offers more than IQ does.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     DevOps Engineer
     ============================================================ */
  {
    slug: "devops",
    title: "DevOps Engineer",
    tagline: "Make shipping safe, fast and boring.",
    description:
      "DevOps is the discipline of paving the road between code and production. You'll learn Linux, networking, containers, CI/CD and the cloud — and how to design systems that don't wake people up at 3 AM.",
    accent: "from-orange-500 to-rose-500",
    icon: "DO",
    hours: 280,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "linux", title: "Linux & Bash", note: "Files, permissions, processes, pipes, ssh. The OS your servers actually run.", level: "Beginner", href: "/learn/linux" },
          { id: "net", title: "Networking basics", note: "IP, DNS, TCP, HTTP. You don't need to be a CCNA — just stop being scared of them.", level: "Beginner" },
          { id: "git", title: "Git deeply", note: "Rebase, cherry-pick, bisect. DevOps work touches lots of repos in awkward ways.", level: "Beginner" },
          { id: "scripting", title: "Scripting (Bash, Python)", note: "If you do something twice, script it. If you script it twice, modularize it.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "docker", title: "Docker", note: "Same image runs on your laptop, CI and prod. Foundational devops skill.", level: "Intermediate", href: "/learn/docker" },
          { id: "compose", title: "Docker Compose", note: "Multi-container local setups: web + db + cache. Painless dev environments.", level: "Intermediate" },
          { id: "ci", title: "CI/CD pipelines", note: "GitHub Actions, GitLab CI, CircleCI. Build → test → deploy on every commit.", level: "Intermediate" },
          { id: "cloud", title: "Pick a cloud", note: "AWS, GCP, Azure or Cloudflare. The patterns transfer; pick what your future employers use.", level: "Intermediate" },
          { id: "iac", title: "Terraform", note: "Describe infra in code, review changes in PRs. The default way to manage cloud.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "k8s", title: "Kubernetes basics", note: "Pods, services, deployments, ingress. Don't worship it — but be fluent.", level: "Advanced", href: "/learn/kubernetes" },
          { id: "secrets", title: "Secrets management", note: "Vault, AWS Secrets Manager, Doppler. Stop committing keys, please.", level: "Intermediate" },
          { id: "monitoring", title: "Monitoring & alerts", note: "Prometheus, Grafana, Datadog. SLIs, SLOs, alerting on symptoms not causes.", level: "Intermediate" },
          { id: "logs", title: "Centralized logging", note: "Loki, ELK, CloudWatch. One place to grep when things break.", level: "Intermediate" },
          { id: "incidents", title: "Incident response", note: "Run a postmortem. Blameless. Action items with owners and deadlines.", level: "Intermediate" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "sre", title: "SRE practices", note: "Error budgets, toil reduction, capacity planning. Google's SRE books are free and worth reading.", level: "Advanced" },
          { id: "security", title: "DevSecOps", note: "Image scanning, dependency scanning, IAM least-privilege. Bake it into CI.", level: "Advanced" },
          { id: "cost", title: "Cloud cost optimization", note: "Right-sizing, reserved instances, lifecycle policies. CFOs love a DevOps with this skill.", level: "Advanced" },
          { id: "chaos", title: "Chaos engineering", note: "Break things on purpose so they don't surprise you. Start small — kill one pod.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-pipeline", title: "Full CI/CD for an app", note: "PR checks, preview env, prod deploy, rollback button. End-to-end.", level: "Intermediate" },
          { id: "p-iac", title: "Infra as code starter", note: "Terraform module that spins up VPC + DB + cluster. Reusable, reviewable.", level: "Intermediate" },
          { id: "p-observability", title: "Full observability stack", note: "Prometheus + Grafana + Loki on a sample app. Dashboards, alerts, runbooks.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "k8s-tools", title: "kubectl, helm, k9s", note: "The pocketknives of K8s ops. Helm packages services, k9s makes you fast.", level: "Intermediate" },
          { id: "argo", title: "ArgoCD / Flux", note: "GitOps: your cluster mirrors a Git repo. Auditable, reversible, sane.", level: "Advanced" },
          { id: "tf-modules", title: "Terraform modules", note: "DRY infra. Stop copy-pasting VPCs across stacks.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "homelab", title: "Build a homelab", note: "A Raspberry Pi cluster, a self-hosted Plex, anything. Real ops scars beat any cert.", level: "Intermediate" },
          { id: "certs", title: "Optional certs", note: "AWS SAA, CKA, Terraform Associate. Useful for gatekeepers; not for skill.", level: "Intermediate" },
          { id: "interview", title: "Scenario interviews", note: "\"Walk me through deploying a new service.\" Practice these out loud, end-to-end.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     AI Engineer
     ============================================================ */
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    tagline: "Build products on top of LLMs, embeddings and ML systems.",
    description:
      "AI engineering is software engineering with a model in the loop. You'll learn the tools, the prompting craft, retrieval, evals and the reliability patterns that turn a clever demo into a real product.",
    accent: "from-fuchsia-500 to-pink-600",
    icon: "AI",
    hours: 220,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "python", title: "Python", note: "The default language of ML. Lists, dicts, file I/O, virtualenvs.", level: "Beginner", href: "/learn/python" },
          { id: "math", title: "Light math intuition", note: "Vectors, dot products, probability. You don't need a PhD — but \"vibes only\" hits a wall fast.", level: "Beginner" },
          { id: "apis", title: "HTTP & APIs", note: "Most AI engineering is calling APIs from your code. Get fluent in requests + JSON.", level: "Beginner" },
          { id: "git", title: "Git & GitHub", note: "Version control your prompts, evals and config — they're code now.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "llm", title: "Calling LLMs", note: "Chat, completions, structured outputs. OpenAI, Anthropic, Vercel AI Gateway, OpenRouter.", level: "Intermediate" },
          { id: "prompting", title: "Prompt engineering", note: "System prompts, few-shot examples, chain-of-thought. Treat prompts like code: review and version them.", level: "Intermediate" },
          { id: "structured", title: "Structured outputs", note: "JSON schema, Zod, Pydantic. Stop parsing free text — make the model give you typed objects.", level: "Intermediate" },
          { id: "embeddings", title: "Embeddings", note: "Turn text into vectors, do semantic search. The single most useful AI primitive after chat.", level: "Intermediate" },
          { id: "ai-sdk", title: "Vercel AI SDK", note: "Streaming UIs, tools, agents — the easiest way to build chat-style features.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "rag", title: "Retrieval-augmented generation", note: "Index your data, retrieve relevant chunks, stuff them into the prompt. The default pattern for \"chat with your docs\".", level: "Intermediate" },
          { id: "vectors", title: "Vector databases", note: "pgvector, Pinecone, Upstash Vector. Pick one and learn how recall@k changes with index params.", level: "Intermediate" },
          { id: "tools", title: "Tool use / function calling", note: "Let the model call APIs (search, send email, query DB). The leap from chatbot to agent.", level: "Intermediate" },
          { id: "agents", title: "Agents & loops", note: "Plan → act → observe → repeat. Powerful, brittle. Add timeouts and step caps from day one.", level: "Advanced" },
          { id: "evals", title: "Evals", note: "Without evals, every change is a vibe. With evals, you ship faster and break less.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "fine-tune", title: "Fine-tuning & LoRA", note: "When prompting hits limits, train a small adapter. Cheaper and faster than people think.", level: "Advanced" },
          { id: "small", title: "Small models on-device", note: "Llama, Phi, Mistral. Privacy, latency, cost — all big wins where it works.", level: "Advanced" },
          { id: "guardrails", title: "Safety & guardrails", note: "Prompt injection, output moderation, PII redaction. Necessary in regulated domains.", level: "Advanced" },
          { id: "cost", title: "Latency & cost", note: "Cache aggressively, use smaller models for routing, batch where you can.", level: "Advanced" },
          { id: "obs", title: "AI observability", note: "Trace every call. Log prompts, outputs, tokens, latency. Without this you're flying blind.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-chat-docs", title: "Chat with your docs", note: "Embed a doc set, RAG with citations, streaming UI. Industry favourite first project.", level: "Intermediate" },
          { id: "p-classifier", title: "Email / ticket classifier", note: "Few-shot prompt → structured output → action. Real ROI in any company with support tickets.", level: "Intermediate" },
          { id: "p-agent", title: "Mini research agent", note: "Multi-step planner that calls a search API and writes a brief. Brittle is part of the lesson.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "frameworks", title: "AI SDK / LangChain / LlamaIndex", note: "AI SDK for product UI, LangChain/LlamaIndex for heavier orchestration. Pick what you need.", level: "Intermediate" },
          { id: "vector-tooling", title: "Vector tooling", note: "pgvector + Drizzle is the boring, productive default for most teams.", level: "Intermediate" },
          { id: "tracing", title: "LangSmith / Helicone / Braintrust", note: "Trace + eval platforms. Pick one early, your future self will thank you.", level: "Advanced" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "portfolio-ai", title: "Two AI projects in your portfolio", note: "One with RAG, one with tools/agents. Shows range without repeating yourself.", level: "Intermediate" },
          { id: "blog", title: "Write up an eval", note: "Pick a task, build a small eval set, compare two prompts/models. That post will get you interviews.", level: "Intermediate" },
          { id: "interview-ai", title: "AI engineering interviews", note: "Expect questions on RAG, tool use, latency, cost. Plus regular CS interviews.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     Data Scientist
     ============================================================ */
  {
    slug: "data-scientist",
    title: "Data Scientist",
    tagline: "Turn raw data into questions, answers and decisions.",
    description:
      "Data science is part statistics, part programming, part product sense. You'll learn to ask good questions, write the SQL and Python to answer them, and tell the story so the rest of the company actually acts on it.",
    accent: "from-blue-500 to-indigo-600",
    icon: "DS",
    hours: 280,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "stats", title: "Statistics intuition", note: "Mean, variance, distributions, correlation, sampling. The grammar of data work.", level: "Beginner" },
          { id: "python", title: "Python", note: "Lists, dicts, functions. Then pandas. The combo that gets you 80% of the way.", level: "Beginner", href: "/learn/python" },
          { id: "sql", title: "SQL", note: "SELECT, JOIN, GROUP BY, window functions. You'll use SQL more than any other tool.", level: "Beginner", href: "/learn/sql" },
          { id: "spreadsheets", title: "Spreadsheets", note: "Yes really. Many stakeholders live in Excel — meet them where they are.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "pandas", title: "Pandas", note: "Filter, merge, group, pivot. Day-one tool of every data role.", level: "Intermediate", href: "/learn/pandas" },
          { id: "viz", title: "Visualization", note: "matplotlib, seaborn, Plotly. The right chart kills a 30-minute meeting.", level: "Intermediate" },
          { id: "eda", title: "Exploratory data analysis", note: "Distributions, missingness, outliers. EDA before any modelling, every time.", level: "Intermediate" },
          { id: "stats-tests", title: "Hypothesis testing", note: "t-tests, chi-square, p-values. Read the assumptions before running the test.", level: "Intermediate" },
          { id: "experiments", title: "A/B testing", note: "Sample size, power, guardrail metrics. The actual job at most product companies.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "ml-basics", title: "ML fundamentals", note: "Train/test split, overfitting, cross-validation, baselines.", level: "Intermediate" },
          { id: "models", title: "Classical models", note: "Linear/logistic regression, trees, random forests, gradient boosting. Reach for the simplest first.", level: "Intermediate", href: "/learn/scikit-learn" },
          { id: "feature", title: "Feature engineering", note: "Often more important than model choice. Domain knowledge is gold here.", level: "Intermediate" },
          { id: "metrics", title: "Right metric, right job", note: "Accuracy lies on imbalanced data. Learn precision, recall, F1, AUC, lift.", level: "Intermediate" },
          { id: "cleaning", title: "Data cleaning at scale", note: "Dates, time zones, encoding, duplicates. 60% of the job. Get good and fast at it.", level: "Intermediate" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "dl", title: "Deep learning intro", note: "PyTorch, basic NN training. Don't skip the linear-model ladder underneath.", level: "Advanced", href: "/learn/pytorch" },
          { id: "causal", title: "Causal inference", note: "Confounders, propensity scores, diff-in-diff. Move from \"correlated\" to \"caused\".", level: "Advanced" },
          { id: "time", title: "Time series", note: "Seasonality, trend, ARIMA, Prophet. Often more useful than fancy DL for tabular forecasts.", level: "Advanced" },
          { id: "comm", title: "Communicating results", note: "Slides, memos, dashboards. The work that doesn't change a decision didn't happen.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-eda", title: "Public dataset deep-dive", note: "Pick a Kaggle dataset, write a notebook with a clear thesis, publish it.", level: "Beginner" },
          { id: "p-ab", title: "Simulated A/B test", note: "Generate data with a known effect, recover it. Builds rock-solid stats intuition.", level: "Intermediate" },
          { id: "p-pred", title: "End-to-end prediction project", note: "Define problem → clean data → baseline → model → evaluate → write up.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "notebooks", title: "Jupyter / VS Code notebooks", note: "Where most exploration lives. Learn keyboard shortcuts, you'll save hours.", level: "Beginner" },
          { id: "warehouse", title: "Data warehouse SQL", note: "BigQuery, Snowflake, Redshift dialects all matter in industry.", level: "Intermediate" },
          { id: "dbt", title: "dbt", note: "SQL transformations as code, with tests. Bridge from analyst to analytics engineer.", level: "Intermediate" },
          { id: "git-ds", title: "Git for notebooks", note: "Use jupytext or paired .py files — diffing notebooks is otherwise miserable.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "case", title: "Case-study interviews", note: "\"How would you measure success of feature X?\" Practise framing → metrics → caveats.", level: "Intermediate" },
          { id: "sql-interview", title: "SQL interviews", note: "Window functions, joins, dedup. Daily standard at most data roles.", level: "Intermediate" },
          { id: "writing", title: "Write one good blog post", note: "On a project you cared about. It will outperform 10 generic resumes.", level: "Intermediate" },
        ],
      },
    ],
  },

  /* ============================================================
     Cyber Security
     ============================================================ */
  {
    slug: "cybersecurity",
    title: "Cyber Security",
    tagline: "Break things ethically, then build them right.",
    description:
      "Security is its own craft and its own mindset. You'll learn the layers attackers actually exploit, the defenses that work, and the discipline of writing software that stays secure as it changes.",
    accent: "from-rose-500 to-red-600",
    icon: "Sec",
    hours: 260,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "linux", title: "Linux & networking", note: "Files, permissions, ports, packets. You can't defend what you don't understand.", level: "Beginner" },
          { id: "scripting", title: "Scripting (Python, Bash)", note: "Most security work is writing small, sharp tools. Get comfortable shipping 50-line scripts.", level: "Beginner" },
          { id: "crypto-basics", title: "Cryptography basics", note: "Hashes, symmetric vs asymmetric, TLS handshake. Don't roll your own crypto.", level: "Beginner" },
          { id: "web-fundamentals", title: "How the web works", note: "HTTP, cookies, sessions, CORS, same-origin. The attack surface of every web app.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "owasp", title: "OWASP Top 10", note: "Injection, broken auth, XSS, SSRF... Read it once, then read it again next year.", level: "Intermediate" },
          { id: "tools", title: "Burp Suite & nmap", note: "Burp for HTTP, nmap for networks. The two tools every pentester actually opens daily.", level: "Intermediate" },
          { id: "ctf", title: "CTFs (Hack The Box, TryHackMe)", note: "Hands-on challenges teach more than any course. Start with \"easy\" and don't peek at writeups.", level: "Intermediate" },
          { id: "auth", title: "Auth & sessions", note: "Hashing, JWT pitfalls, OAuth flows, MFA. Most breaches start at the login.", level: "Intermediate" },
          { id: "appsec", title: "Application security", note: "Read code with malice. Find the spot the dev forgot to sanitise input.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "cloud-sec", title: "Cloud security", note: "IAM, S3 misconfigs, instance metadata. Where most modern breaches actually happen.", level: "Advanced" },
          { id: "container-sec", title: "Container & K8s security", note: "Image scanning, RBAC, network policies, pod security standards.", level: "Advanced" },
          { id: "blue-team", title: "Blue-team basics", note: "Logs, SIEM, EDR, detection engineering. Defenders need offensive instincts too.", level: "Intermediate" },
          { id: "forensics", title: "Forensics & IR", note: "Memory dumps, disk images, timeline analysis. The art of \"what happened here?\".", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "exploit", title: "Exploit development", note: "Stack/heap overflows, ROP, mitigations. Niche, deep, hugely respected.", level: "Advanced" },
          { id: "reversing", title: "Reverse engineering", note: "Ghidra, IDA. Read what binaries do without source. Malware, firmware, embedded.", level: "Advanced" },
          { id: "redteam", title: "Red team operations", note: "Initial access, lateral movement, persistence. Done legally, with rules of engagement.", level: "Advanced" },
          { id: "policy", title: "Compliance & policy", note: "SOC 2, ISO 27001, GDPR. Boring on the surface, very employable.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-vuln-app", title: "Build a vulnerable app", note: "Then exploit your own bugs. Best way to internalise the OWASP list.", level: "Intermediate" },
          { id: "p-writeup", title: "CTF write-ups", note: "Solve a box, write up your approach. Public proof of how you think.", level: "Intermediate" },
          { id: "p-bug-bounty", title: "First bug bounty", note: "Pick a small program, report a small bug. The mindset shift is the prize.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "kali", title: "Kali / Parrot OS", note: "A whole distro of security tools. Learn the 10 you'll actually use.", level: "Intermediate" },
          { id: "scanners", title: "Scanners", note: "Nessus, Trivy, Semgrep, Snyk. Know what each is good for, and what they miss.", level: "Intermediate" },
          { id: "vault", title: "Secrets management", note: "HashiCorp Vault, AWS Secrets Manager. Stop hardcoding, start rotating.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "certs", title: "Useful certs", note: "Security+, OSCP, eJPT. OSCP is the one that actually proves hands-on skill.", level: "Intermediate" },
          { id: "presence", title: "Public presence", note: "GitHub with tools, blog with writeups. Recruiters search by what you publish.", level: "Intermediate" },
          { id: "soft", title: "Translating to non-tech", note: "Half the job is explaining risk to a CFO. Practise it now.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     Mobile Development (Android / iOS)
     ============================================================ */
  {
    slug: "mobile",
    title: "Mobile Developer (Android / iOS)",
    tagline: "Ship apps to phones — native or cross-platform.",
    description:
      "Mobile is its own world: small screens, intermittent networks, app-store gates and platform-specific UX. You'll pick a stack (native or cross-platform), learn its idioms, and ship something to a real device.",
    accent: "from-purple-500 to-pink-500",
    icon: "Mb",
    hours: 240,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "lang", title: "Pick a stack", note: "Kotlin (Android), Swift (iOS), Flutter or React Native (cross-platform). Each is a real choice.", level: "Beginner" },
          { id: "ide", title: "Android Studio / Xcode", note: "The official IDEs are heavy but powerful. Learn the simulator and emulator first.", level: "Beginner" },
          { id: "ui-basics", title: "Layouts & basic UI", note: "Stacks, lists, navigation. Mobile UI shares deep ideas with web — and many sharp differences.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "native", title: "Native UI toolkit", note: "Jetpack Compose (Android), SwiftUI (iOS). Modern, declarative, quickly the new normal.", level: "Intermediate" },
          { id: "navigation", title: "Navigation & routing", note: "Stacks, tabs, deep links. Get this right and the app feels good.", level: "Intermediate" },
          { id: "state", title: "State management", note: "MVVM, Redux-style stores, ViewModels. Mobile apps live and die by state.", level: "Intermediate" },
          { id: "persistence", title: "Local storage", note: "Room, SQLite, Core Data. Your app needs to work without a network sometimes.", level: "Intermediate", href: "/learn/sqlite" },
          { id: "network", title: "Networking & APIs", note: "Retrofit, URLSession, fetch. Plus retries, caching, offline.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "auth", title: "Auth & secure storage", note: "Keychain / Keystore, biometrics, OAuth. Mobile auth has to be both seamless and rock-solid.", level: "Intermediate" },
          { id: "push", title: "Push notifications", note: "FCM, APNs. Permissions, payloads, deep links into the app.", level: "Intermediate" },
          { id: "perf", title: "Performance & battery", note: "Profile cold start, scroll jank, background work. Users notice.", level: "Advanced" },
          { id: "anim", title: "Animations & motion", note: "The difference between okay apps and apps people screenshot.", level: "Intermediate" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "background", title: "Background tasks", note: "WorkManager, BackgroundTasks. Energy-aware, OS-respecting work.", level: "Advanced" },
          { id: "offline", title: "Offline-first design", note: "Local-first store, sync on reconnect. Hard to do well — a real superpower.", level: "Advanced" },
          { id: "platform-features", title: "Platform features", note: "Widgets, app shortcuts, share sheets, intents. Make the OS work for you.", level: "Advanced" },
          { id: "ci-mobile", title: "CI/CD for mobile", note: "Fastlane, EAS, GitHub Actions for builds and store submissions.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-todo-mobile", title: "Notes / todo app", note: "Local DB, navigation, light/dark mode. The mobile \"hello world\".", level: "Beginner" },
          { id: "p-feed", title: "API-driven feed app", note: "Pagination, pull-to-refresh, image caching. Hits 80% of real production code.", level: "Intermediate" },
          { id: "p-launch", title: "Ship to store", note: "Privacy policy, store listing, screenshots, review process. The non-coding half of mobile.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "design", title: "Material 3 / Apple HIG", note: "Read the official design guidelines. They're shorter than you think.", level: "Beginner" },
          { id: "testing", title: "Testing on devices", note: "Real-device testing reveals 80% of the bugs simulators hide.", level: "Intermediate" },
          { id: "crash", title: "Crash reporting", note: "Crashlytics, Sentry. Without it you're guessing what users hit.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "store", title: "Published app", note: "Even a small free app on a store proves you survived submission. That alone hires you.", level: "Intermediate" },
          { id: "video", title: "Demo video", note: "30 seconds, screen recorded, on your portfolio. Worth ten screenshots.", level: "Beginner" },
        ],
      },
    ],
  },

  /* ============================================================
     Game Development
     ============================================================ */
  {
    slug: "gamedev",
    title: "Game Developer",
    tagline: "Make things people lose hours to.",
    description:
      "Games sit at the intersection of code, art and feel. You'll pick an engine, learn the loop (input → simulate → render), and ship something playable. Polish and scope are the secret skills.",
    accent: "from-yellow-500 to-orange-600",
    icon: "Gm",
    hours: 300,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "engine", title: "Pick an engine", note: "Unity (C#), Godot (GDScript), Unreal (C++/Blueprints). Pick by tutorials you enjoy, not benchmarks.", level: "Beginner", href: "/learn/unity" },
          { id: "code", title: "Programming basics", note: "Variables, loops, functions, OOP. Game code is just code with extra context.", level: "Beginner" },
          { id: "math", title: "Game math", note: "Vectors, dot/cross products, basic linear algebra. Pays off forever.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "loop", title: "The game loop", note: "Input → update → render. The heartbeat of every game you'll ever make.", level: "Intermediate" },
          { id: "physics", title: "Physics & collisions", note: "Rigidbodies, colliders, raycasts. The first thing that makes a scene feel alive.", level: "Intermediate" },
          { id: "ui", title: "UI & menus", note: "Main menu, pause, settings. Boring to build, mandatory to ship.", level: "Intermediate" },
          { id: "audio", title: "Sound design basics", note: "SFX and music turn an okay game into a memorable one.", level: "Intermediate" },
          { id: "save", title: "Save/load", note: "JSON, binary, cloud saves. Don't lose your player's progress.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "anim", title: "Animation", note: "State machines, blend trees, IK basics. The 30% that makes characters feel real.", level: "Intermediate" },
          { id: "ai", title: "Game AI", note: "FSMs, behaviour trees, pathfinding (A*). \"AI\" in games means heuristics, mostly.", level: "Advanced" },
          { id: "tools", title: "Editor tooling", note: "Custom inspectors, level editors. Write the tool that saves you 100 hours.", level: "Advanced" },
          { id: "perf", title: "Profiling & perf", note: "Frame budget, draw calls, GC. Console targets are unforgiving.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "shaders", title: "Shaders", note: "HLSL/GLSL, post-processing, custom materials. Where art and code merge.", level: "Advanced" },
          { id: "net", title: "Networking & multiplayer", note: "Lockstep, client prediction, server reconciliation. Hard. Worth it.", level: "Advanced" },
          { id: "polish", title: "Game feel & juice", note: "Screen shake, hitstop, particles. 90% of why a game feels great.", level: "Advanced" },
          { id: "scope", title: "Scoping & scoping", note: "Yes, twice. The #1 reason indie games never ship.", level: "Intermediate" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-pong", title: "Pong / Breakout clone", note: "Tiny scope, full loop. Ship in a weekend.", level: "Beginner" },
          { id: "p-platformer", title: "2D platformer", note: "Movement, collisions, levels, enemies. The gym of game programming.", level: "Intermediate" },
          { id: "p-jam", title: "Game jam entry", note: "48-hour constraints teach scope better than any course.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "art", title: "Art pipeline basics", note: "Aseprite, Blender, Krita. You don't need to be an artist; you need to handle assets.", level: "Beginner" },
          { id: "vc", title: "Version control for games", note: "Git LFS or Plastic. Binary assets break vanilla Git fast.", level: "Intermediate" },
          { id: "stores", title: "itch.io / Steam", note: "Publishing platforms. itch is forgiving; Steam is a real business.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "demo", title: "Playable demo", note: "WebGL build embedded in your portfolio. People will spend longer there than reading any resume.", level: "Intermediate" },
          { id: "specialise", title: "Pick a specialty", note: "Gameplay, tools, graphics, AI, multiplayer. \"Generalist\" hires happen later.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     Blockchain Developer
     ============================================================ */
  {
    slug: "blockchain",
    title: "Blockchain Developer",
    tagline: "Build smart contracts, dApps and on-chain protocols.",
    description:
      "Blockchain mixes distributed systems, cryptography and financial primitives. You'll learn how chains actually work, how to write safe Solidity, and how to plug a frontend into wallets and contracts.",
    accent: "from-indigo-500 to-violet-600",
    icon: "Bc",
    hours: 220,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "what", title: "Crypto fundamentals", note: "Hashes, signatures, public-key crypto. The stuff every chain stands on.", level: "Beginner" },
          { id: "blockchain", title: "How a blockchain works", note: "Blocks, miners/validators, consensus, gas. Read this before writing a single line.", level: "Beginner" },
          { id: "wallets", title: "Wallets & keys", note: "Seed phrases, custodial vs non-custodial. Your users will lose keys — design for it.", level: "Beginner" },
          { id: "js-ts", title: "JavaScript/TypeScript", note: "Most dApp frontends and tooling are JS/TS-first.", level: "Beginner", href: "/learn/typescript" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "solidity", title: "Solidity basics", note: "Contracts, state, functions, events, modifiers. The Ethereum contract language.", level: "Intermediate" },
          { id: "evm", title: "EVM mental model", note: "Storage vs memory, gas costs, ABI encoding. The grit underneath nice code.", level: "Intermediate" },
          { id: "hardhat", title: "Hardhat / Foundry", note: "Compile, test, deploy. Foundry is fast and Rust-flavoured; Hardhat is JS-friendly.", level: "Intermediate" },
          { id: "testing", title: "Contract testing", note: "Unit tests + property-based fuzzing. Bugs in deployed contracts are forever.", level: "Intermediate" },
          { id: "ethers", title: "ethers.js / viem", note: "Talk to chains from your frontend. viem is the modern, typed default.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "patterns", title: "Common patterns", note: "ERC-20, ERC-721, ERC-1155. Use OpenZeppelin — don't reinvent token standards.", level: "Intermediate" },
          { id: "security", title: "Smart-contract security", note: "Re-entrancy, oracle manipulation, access control. Read past hacks.", level: "Advanced" },
          { id: "front", title: "Frontend integration", note: "Wallet connect, network switching, sign-in-with-Ethereum. UX is half the battle.", level: "Intermediate" },
          { id: "indexing", title: "Indexing & subgraphs", note: "The Graph, Dune. Querying chain data at speed.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "l2", title: "L2s & rollups", note: "Optimistic vs ZK, bridges, sequencers. Where most new product activity actually is.", level: "Advanced" },
          { id: "zk", title: "Zero-knowledge basics", note: "What ZK proves and at what cost. circom/Noir for the brave.", level: "Advanced" },
          { id: "defi", title: "DeFi primitives", note: "AMMs, lending, oracles, MEV. The vocabulary of on-chain finance.", level: "Advanced" },
          { id: "audit", title: "Audit mindset", note: "Read contracts adversarially. Even if you never audit professionally, the skill is gold.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-token", title: "Custom ERC-20 token", note: "Deploy on a testnet, integrate with a frontend. Hello-world of contracts.", level: "Beginner" },
          { id: "p-nft", title: "NFT mint with allowlist", note: "Merkle proofs, signatures, gas-efficient minting.", level: "Intermediate" },
          { id: "p-defi", title: "Mini DeFi protocol", note: "Staking + rewards or a tiny AMM. Hits patterns, security and UX at once.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "openzeppelin", title: "OpenZeppelin", note: "Battle-tested contracts and utilities. The standard library of EVM.", level: "Intermediate" },
          { id: "wagmi", title: "wagmi + viem", note: "React hooks for wallets and contracts. The cleanest stack on the frontend right now.", level: "Intermediate" },
          { id: "tenderly", title: "Tenderly / Etherscan", note: "Trace and debug transactions. Your post-mortem toolkit.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "open", title: "Public contracts on testnet", note: "Verified on Etherscan, source on GitHub. Recruiters love verifiable work.", level: "Intermediate" },
          { id: "writeup", title: "One security write-up", note: "Reproduce a famous exploit on a testnet. Cements the security mindset.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     UI/UX Designer
     ============================================================ */
  {
    slug: "ui-ux",
    title: "UI/UX Designer",
    tagline: "Design what people use — and design why they like it.",
    description:
      "UI is what they see, UX is how it feels. You'll learn the research, hierarchy, typography and motion that turn pixels into product, and how to hand off so engineers can ship pixel-perfect.",
    accent: "from-pink-500 to-rose-500",
    icon: "UX",
    hours: 200,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "principles", title: "Design principles", note: "Hierarchy, contrast, alignment, repetition, balance. The grammar of every good interface.", level: "Beginner" },
          { id: "typography", title: "Typography", note: "Type scale, line height, weight, pairing. Half the visual quality of any UI.", level: "Beginner" },
          { id: "color", title: "Color & contrast", note: "Tokens, semantic palettes, WCAG contrast. Accessibility starts here.", level: "Beginner" },
          { id: "spacing", title: "Spacing & rhythm", note: "Use a scale (4 / 8 / 16). Stop eyeballing pixels.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "figma", title: "Figma fluency", note: "Auto-layout, components, variants, styles. The single most leverage-y tool to learn.", level: "Intermediate" },
          { id: "wireframe", title: "Wireframing", note: "Low-fi sketches before pixel-perfect. Get to the right idea before pretty.", level: "Beginner" },
          { id: "research", title: "User research basics", note: "Interviews, surveys, usability tests. Five users find 80% of issues — really.", level: "Intermediate" },
          { id: "ia", title: "Information architecture", note: "Sitemaps, navigation, taxonomies. Where most products quietly succeed or fail.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "design-systems", title: "Design systems", note: "Tokens, components, docs. Stops every team from re-inventing the dropdown.", level: "Advanced" },
          { id: "interaction", title: "Interaction & motion", note: "Microinteractions, transitions, easing curves. Tiny details, huge impact.", level: "Intermediate" },
          { id: "prototyping", title: "Prototyping", note: "Figma prototypes for flows; ProtoPie/Framer for fancy interactions.", level: "Intermediate" },
          { id: "writing", title: "UX writing", note: "Microcopy is design. Buttons, errors, empty states deserve a writer's eye.", level: "Intermediate" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "a11y", title: "Accessibility", note: "Beyond color contrast: keyboard, ARIA, focus states. Designers own this too.", level: "Advanced" },
          { id: "data-viz", title: "Data visualization", note: "Choosing the right chart, designing dense dashboards without overwhelm.", level: "Advanced" },
          { id: "research-deep", title: "Mixed-methods research", note: "Combine analytics, surveys and interviews. The most senior designers triangulate.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-redesign", title: "Redesign a real product", note: "Pick something you use daily. Critique it, redesign with reasoning.", level: "Beginner" },
          { id: "p-system", title: "Tiny design system", note: "12 components, tokens, docs. The strongest piece on a junior portfolio.", level: "Intermediate" },
          { id: "p-case", title: "Two case studies", note: "Problem → research → exploration → solution → handoff. Beats a dribbble dump.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "figma-plugins", title: "Figma plugins", note: "Iconify, Tokens Studio, Variables. Speed multipliers.", level: "Intermediate" },
          { id: "handoff", title: "Engineer handoff", note: "Specs, prototypes, tokens, naming. A designer who hands off well is irreplaceable.", level: "Intermediate" },
          { id: "code-lite", title: "Light code literacy", note: "Read HTML/CSS, run a Storybook, file a PR for a token. Career-multiplier.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "portfolio", title: "Portfolio with case studies", note: "Three deep cases > thirty mockups. Tell the story of each decision.", level: "Intermediate" },
          { id: "critique", title: "Give and take critique", note: "Senior designers think out loud about their choices. Practise it.", level: "Intermediate" },
        ],
      },
    ],
  },

  /* ============================================================
     Software Architect
     ============================================================ */
  {
    slug: "software-architect",
    title: "Software Architect",
    tagline: "Decide the shape of systems before they're written.",
    description:
      "Architects make the high-leverage decisions: boundaries, contracts, technologies, trade-offs. You'll learn to write fewer lines of code that earn more — and to get teams aligned around them.",
    accent: "from-zinc-500 to-zinc-700",
    icon: "Ar",
    hours: 320,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "code", title: "Strong coding background", note: "There's no architect path that skips 5+ years of building. Earn the ladder.", level: "Advanced" },
          { id: "ds-algo", title: "Algorithms & data structures", note: "Not for whiteboard tricks — for picking the right one for the job in design reviews.", level: "Intermediate" },
          { id: "os-net", title: "OS & networking", note: "Files, processes, packets. The substrate every system runs on.", level: "Intermediate" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "patterns", title: "Design patterns", note: "Strategy, factory, observer, repository. Vocabulary that lets teams agree quickly.", level: "Intermediate" },
          { id: "clean-code", title: "Clean code & SOLID", note: "Read 'Clean Code' once. Skim 'A Philosophy of Software Design'. Ignore zealots.", level: "Intermediate" },
          { id: "ddd", title: "Domain-driven design", note: "Bounded contexts, ubiquitous language, aggregates. The vocabulary of complex systems.", level: "Advanced" },
          { id: "api-design", title: "API design", note: "REST, GraphQL, gRPC, events. Choose by coupling, evolution and team boundaries.", level: "Advanced" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "distributed", title: "Distributed systems", note: "Idempotency, eventual consistency, CAP, Saga, outbox. The core mental model of any modern stack.", level: "Advanced" },
          { id: "data", title: "Data architecture", note: "OLTP vs OLAP, replication, partitioning, CDC. Where most performance issues actually live.", level: "Advanced" },
          { id: "security-arch", title: "Security architecture", note: "AuthN/AuthZ, secrets, network boundaries, threat modelling.", level: "Advanced" },
          { id: "perf", title: "Performance & scale", note: "Latency budgets, capacity, queueing theory basics. Numbers, not vibes.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "event", title: "Event-driven architectures", note: "Pub/sub, streams, schemas, contracts. Powerful and easy to get wrong.", level: "Advanced" },
          { id: "trade-offs", title: "Trade-off thinking", note: "Every decision costs something. Architecture is making those trade-offs explicit.", level: "Advanced" },
          { id: "platform", title: "Platform engineering", note: "Internal developer platforms, paved roads. Multipliers for everyone else.", level: "Advanced" },
          { id: "legacy", title: "Modernization", note: "Strangler fig, branch-by-abstraction, incremental migrations. Most real architecture work.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-rfc", title: "Write an RFC", note: "Pick a real change at work, write a 2-page proposal. Get it reviewed.", level: "Advanced" },
          { id: "p-c4", title: "Diagram an existing system", note: "C4 model. Forces clarity. Teams discover their own architecture this way.", level: "Advanced" },
          { id: "p-postmortem", title: "Lead a post-mortem", note: "Architecture is shaped by past incidents. Read every one your team has had.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "diagrams", title: "Diagrams", note: "Excalidraw, Whimsical, draw.io. The architect's whiteboard.", level: "Intermediate" },
          { id: "rfcs", title: "RFC / ADR templates", note: "Architecture Decision Records — short, dated, immutable. The team's institutional memory.", level: "Advanced" },
          { id: "obs", title: "Observability stack", note: "You can't architect what you can't measure.", level: "Advanced" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "communication", title: "Writing & speaking", note: "Architects influence by clarity, not authority. Get good in Docs, Slack and rooms.", level: "Advanced" },
          { id: "mentor", title: "Mentor someone", note: "Fastest way to expose gaps in your own thinking.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     Data Engineer
     ============================================================ */
  {
    slug: "data-engineer",
    title: "Data Engineer",
    tagline: "Build the pipes that move and shape every byte your company runs on.",
    description:
      "Data engineers turn raw events and tables into trustworthy, queryable datasets. You'll learn SQL deeply, master a warehouse, and build pipelines that are correct, observable and on-time.",
    accent: "from-teal-500 to-emerald-600",
    icon: "DE",
    hours: 280,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "sql-deep", title: "SQL deeply", note: "Window functions, CTEs, EXPLAIN. SQL is your daily driver — get fast.", level: "Intermediate", href: "/learn/sql" },
          { id: "py", title: "Python for data", note: "Scripts, pandas, requests. The glue between systems.", level: "Beginner", href: "/learn/python" },
          { id: "modeling", title: "Data modelling basics", note: "Star, snowflake, OBT. Pick the right shape for the right read pattern.", level: "Intermediate" },
          { id: "linux-cron", title: "Linux & cron", note: "Files, pipes, scheduled jobs. Every pipeline lands on a server somewhere.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "warehouse", title: "Warehouse (Snowflake / BigQuery)", note: "Different dialects, same ideas. Pick one to specialise in early.", level: "Intermediate" },
          { id: "etl", title: "ETL/ELT", note: "Extract → Load → Transform. ELT-in-warehouse is the modern default.", level: "Intermediate" },
          { id: "dbt", title: "dbt", note: "SQL models, tests, docs, incremental builds. The default transformation layer.", level: "Intermediate" },
          { id: "airflow", title: "Orchestration", note: "Airflow, Prefect, Dagster. DAGs, retries, backfills, observability.", level: "Intermediate" },
          { id: "git-data", title: "Git for data teams", note: "PRs on SQL models. Reviews catch wrong joins before dashboards lie.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "stream", title: "Streaming basics", note: "Kafka, Kinesis, exactly-once, watermarking. When batch isn't enough.", level: "Advanced" },
          { id: "spark", title: "Distributed processing", note: "Spark / Trino. For when one warehouse can't keep up — or as a feature platform.", level: "Advanced" },
          { id: "schemas", title: "Schemas & contracts", note: "Avro, Protobuf, JSON Schema. Without contracts, every upstream change is an outage.", level: "Advanced" },
          { id: "lake", title: "Lakehouse formats", note: "Iceberg, Delta. Separate storage from compute, query at scale.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "quality", title: "Data quality & testing", note: "Great Expectations, dbt tests. \"Trust\" is the data team's product.", level: "Advanced" },
          { id: "lineage", title: "Lineage & cataloguing", note: "OpenLineage, dbt docs, Atlan. Where did this number come from?", level: "Advanced" },
          { id: "perf-data", title: "Query performance", note: "Partitioning, clustering, materialisation. Cost matters at warehouse scale.", level: "Advanced" },
          { id: "platform", title: "Self-serve platform", note: "Make analysts unstoppable. Templates, sandboxes, paved roads.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-mart", title: "End-to-end data mart", note: "Source → staging → marts → dashboards. The whole pipeline, on one project.", level: "Intermediate" },
          { id: "p-cdc", title: "CDC pipeline", note: "Capture changes from a Postgres into a warehouse. Adventures in idempotency.", level: "Advanced" },
          { id: "p-ml-features", title: "Feature pipeline", note: "Build a feature store table. Train and serve from the same definition.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "ci-data", title: "CI for data", note: "dbt build + lint on PRs. Auto-deploy on merge. Stops most prod bugs.", level: "Intermediate" },
          { id: "viz", title: "BI tools", note: "Looker, Metabase, Mode. You may not own them, but you'll spend hours debugging them.", level: "Intermediate" },
          { id: "metadata", title: "Metadata stack", note: "OpenMetadata, DataHub. Increasingly the centre of mature data platforms.", level: "Advanced" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "sql-interview", title: "Hard SQL interviews", note: "Window functions, dedup, sessionisation. Practice 50+ problems.", level: "Intermediate" },
          { id: "design-data", title: "Pipeline design questions", note: "\"Design ETL for a 10M row source.\" Walk through trade-offs out loud.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     MLOps Engineer
     ============================================================ */
  {
    slug: "mlops",
    title: "MLOps Engineer",
    tagline: "Keep models alive, accurate and accountable in production.",
    description:
      "MLOps is DevOps with extra problems: data drift, model rot and an audit trail you can defend. You'll learn the ML lifecycle, the platform tooling around it, and how to keep models honest after deploy.",
    accent: "from-amber-500 to-orange-600",
    icon: "MO",
    hours: 260,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "ml-basics", title: "ML basics", note: "Train/test, overfitting, baselines. You can't operate what you don't understand.", level: "Intermediate" },
          { id: "py-ml", title: "Python + scikit-learn", note: "End-to-end small models. Build the muscle before scaling it.", level: "Intermediate", href: "/learn/scikit-learn" },
          { id: "linux", title: "Linux + Docker", note: "Reproducible environments — the core MLOps reflex.", level: "Intermediate", href: "/learn/docker" },
          { id: "git", title: "Git + DVC", note: "Version code and data together. \"Works on my notebook\" is not enough.", level: "Intermediate" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "registry", title: "Model registry", note: "MLflow, Weights & Biases. Provenance, stage, signature, environment.", level: "Intermediate" },
          { id: "training", title: "Training pipelines", note: "Reproducible training jobs with config + data version. No more notebook chaos.", level: "Intermediate" },
          { id: "serving", title: "Model serving", note: "Batch, real-time, embedded. Pick by latency and concurrency targets.", level: "Intermediate" },
          { id: "ci-ml", title: "CI/CD for ML", note: "Train on PR, evaluate vs prod model, deploy on green.", level: "Advanced" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "feature", title: "Feature stores", note: "Feast or in-house. Train and serve from the same definition.", level: "Advanced" },
          { id: "drift", title: "Drift & monitoring", note: "Data drift, concept drift, prediction drift. You need all three.", level: "Advanced" },
          { id: "shadow", title: "Shadow & canary deploys", note: "Run new models silent against prod traffic before promoting.", level: "Advanced" },
          { id: "ab", title: "Online experimentation", note: "A/B test models, not just frontends. Guardrail metrics matter even more.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "gpu", title: "GPU infra", note: "CUDA, NCCL, multi-node training. Niche, well-paid, intense.", level: "Advanced" },
          { id: "rag-platform", title: "Production RAG / LLM", note: "Vector DBs, eval suites, prompt versioning. The new MLOps frontier.", level: "Advanced" },
          { id: "compliance", title: "Audit & compliance", note: "Model cards, data lineage, explainability. Required in regulated industries.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-end-to-end", title: "End-to-end MLOps", note: "Train → register → serve → monitor → retrain. The whole loop on a small dataset.", level: "Advanced" },
          { id: "p-rag-eval", title: "RAG with evals + dashboards", note: "Build the boring parts that make AI products real.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "mlflow", title: "MLflow / W&B", note: "Tracking, registry, deployment. Pick one and learn it deeply.", level: "Intermediate" },
          { id: "kubeflow", title: "Kubeflow / SageMaker / Vertex", note: "Cloud ML platforms. Pick one your target employers use.", level: "Advanced" },
          { id: "monitoring", title: "Monitoring", note: "Evidently, WhyLabs, Arize. Drift, performance, fairness in one pane.", level: "Advanced" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "scenario", title: "Scenario interviews", note: "\"How would you ship this model with rollback?\" Practise out loud.", level: "Advanced" },
          { id: "writing", title: "One in-depth blog post", note: "On a real MLOps decision you made or watched. The signal is rare and loud.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ============================================================
     Product Manager (Tech)
     ============================================================ */
  {
    slug: "product-manager",
    title: "Product Manager (Tech)",
    tagline: "Decide what to build, why, and what \"good\" looks like.",
    description:
      "PMs aren't just feature factories. You'll learn to ask better questions, write specs that align teams, run experiments that change minds, and keep customers in the room.",
    accent: "from-sky-500 to-cyan-500",
    icon: "PM",
    hours: 220,
    kind: "domain",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "tech-literacy", title: "Tech literacy", note: "Read code, sketch architectures, ask sharp questions. You don't need to ship code, but engineers should respect your taste.", level: "Beginner" },
          { id: "users", title: "User research basics", note: "Interviews, surveys, usability tests. Five interviews give you 80% of the truth.", level: "Beginner" },
          { id: "metrics", title: "Product metrics", note: "Activation, retention, engagement, NPS. Pick the metric that maps to value.", level: "Beginner" },
          { id: "prioritization", title: "Prioritisation", note: "RICE, ICE, just-do-it. Frameworks save arguments, not thought.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "specs", title: "Writing specs", note: "PRDs, one-pagers, briefs. Write for the team that has to build it.", level: "Intermediate" },
          { id: "stakeholders", title: "Stakeholder management", note: "Engineering, design, sales, exec. Different rooms, different lenses, same product.", level: "Intermediate" },
          { id: "discovery", title: "Continuous discovery", note: "Talk to users every week. Stop deciding from a vacuum.", level: "Intermediate" },
          { id: "delivery", title: "Agile / scrum / shape-up", note: "Pick what works. The names matter less than the loop.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "data", title: "Data + SQL", note: "PMs who can pull their own data ship faster. Window functions and joins.", level: "Intermediate", href: "/learn/sql" },
          { id: "ab", title: "Experimentation", note: "Hypothesis → metric → guardrails → decision. Treat this like science, not theatre.", level: "Intermediate" },
          { id: "design-sense", title: "Design sense", note: "Not Figma mastery — the taste to spot bad UX before customers do.", level: "Intermediate" },
          { id: "story", title: "Storytelling", note: "Memos, decks, demos. Half the job is making people care.", level: "Intermediate" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "strategy", title: "Strategy", note: "Where does this product win? What does it not do? Strategy is choices, not slogans.", level: "Advanced" },
          { id: "pricing", title: "Pricing & packaging", note: "Free, paid, tiers, usage-based. Pricing changes the product more than features do.", level: "Advanced" },
          { id: "platform", title: "Platforming", note: "APIs, integrations, ecosystem. When your product becomes infrastructure, the rules change.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-prd", title: "Write a real PRD", note: "Pick a problem in a product you use. Solve it on paper, end-to-end.", level: "Beginner" },
          { id: "p-launch", title: "Plan and run a launch", note: "Even a fake one. Goals, audience, channels, success metrics.", level: "Intermediate" },
          { id: "p-retro", title: "Run a structured retro", note: "Then write the change you'll make. Retros without action items don't count.", level: "Intermediate" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "tools-pm", title: "Linear / Jira / Notion", note: "Specs, tickets, docs. Pick what your team uses, then push it to its edges.", level: "Intermediate" },
          { id: "analytics", title: "Analytics tools", note: "Mixpanel, Amplitude, PostHog. Build dashboards your team checks daily.", level: "Intermediate" },
          { id: "research-tools", title: "Research tools", note: "Maze, Dovetail, Loom. Reduce friction to talking to users.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "case-pm", title: "Case interviews", note: "\"How would you design X for Y?\" Frame, prioritise, decide. Out loud.", level: "Advanced" },
          { id: "estimation", title: "Estimation interviews", note: "\"How many photos uploaded per day?\" Reasoning matters more than precision.", level: "Intermediate" },
          { id: "story-pm", title: "Tell your product story", note: "What did you ship, why, with whom, what worked. Memorise three of these cold.", level: "Intermediate" },
        ],
      },
    ],
  },
]
