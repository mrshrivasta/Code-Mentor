import type { Roadmap } from "./types"

/**
 * Skill-based deep-dives: pick one technology and follow it from "hello world"
 * to senior-level fluency.
 */
export const skillRoadmaps: Roadmap[] = [
  /* ---------- SQL ---------- */
  {
    slug: "sql",
    title: "SQL Roadmap",
    tagline: "From SELECT * to query plans you can read in your sleep.",
    description:
      "SQL is the lingua franca of data. This path takes you from your first SELECT to writing window functions, reading EXPLAIN output and modelling data that future-you will thank present-you for.",
    accent: "from-sky-600 to-blue-700",
    icon: "SQL",
    hours: 80,
    kind: "skill",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "select", title: "SELECT, WHERE, ORDER BY, LIMIT", note: "The four verbs you'll type a thousand times. Learn them inside out.", level: "Beginner", href: "/learn/sql" },
          { id: "types", title: "Data types", note: "Numbers, strings, dates, booleans, JSON. Each has gotchas worth knowing early.", level: "Beginner" },
          { id: "null", title: "NULL handling", note: "NULL isn't equal to anything — including itself. Use IS NULL, COALESCE.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "joins", title: "JOINs (inner, left, right, full)", note: "The heart of relational thinking. Draw them as overlapping circles until they click.", level: "Intermediate" },
          { id: "agg", title: "GROUP BY & aggregates", note: "COUNT, SUM, AVG, MIN, MAX. Combine with HAVING for filtered groups.", level: "Intermediate" },
          { id: "subqueries", title: "Subqueries & CTEs", note: "WITH clauses make complex queries readable. Use them.", level: "Intermediate" },
          { id: "set", title: "UNION, INTERSECT, EXCEPT", note: "Set operations on result sets. Cleaner than chained ORs.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "windows", title: "Window functions", note: "ROW_NUMBER, RANK, LAG, LEAD, running totals. The leap from analyst to senior analyst.", level: "Intermediate" },
          { id: "indexing", title: "Indexes & EXPLAIN", note: "B-tree, hash, partial. Read the plan — don't guess at performance.", level: "Intermediate" },
          { id: "transactions", title: "Transactions & isolation", note: "BEGIN, COMMIT, ROLLBACK. Read committed vs serializable. The boring stuff that prevents data corruption.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "modeling", title: "Schema design", note: "Normalisation up to 3NF, then denormalise on purpose. Star vs snowflake for analytics.", level: "Advanced" },
          { id: "json", title: "JSON in SQL", note: "Postgres JSONB and friends. When NoSQL is just SQL with extra steps.", level: "Advanced" },
          { id: "perf", title: "Query performance tuning", note: "Indexes, partitions, materialised views. EXPLAIN ANALYZE is your microscope.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-analytics", title: "Build an analytics schema", note: "Source events → fact + dim tables → dashboards. Use real public data.", level: "Intermediate" },
          { id: "p-leetcode", title: "Solve 50 SQL problems", note: "Window functions, dedup, sessionisation. Standard interview gym.", level: "Intermediate" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "dialects", title: "Dialect quirks", note: "Postgres, MySQL, BigQuery, Snowflake, Redshift. Same ideas, different syntax for dates.", level: "Intermediate" },
          { id: "tools-sql", title: "DBeaver / DataGrip / TablePlus", note: "A good GUI is a productivity multiplier — but never your only tool.", level: "Beginner" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "interviews-sql", title: "SQL interviews", note: "Write queries on a whiteboard or in a Google Doc. Practice without autocomplete.", level: "Intermediate" },
        ],
      },
    ],
  },

  /* ---------- React ---------- */
  {
    slug: "react",
    title: "React Roadmap",
    tagline: "From your first component to confidently shipping production apps.",
    description:
      "React is the most-used UI library on the planet. This path takes you from JSX basics through hooks, performance, server components and the patterns that distinguish junior code from senior.",
    accent: "from-cyan-500 to-blue-600",
    icon: "Re",
    hours: 120,
    kind: "skill",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "jsx", title: "JSX & components", note: "Components are just functions returning UI. Capitalise their names. Pass data as props.", level: "Beginner", href: "/learn/react" },
          { id: "props", title: "Props & state", note: "Props flow down, state is local. Lift state up when two siblings need it.", level: "Beginner" },
          { id: "events", title: "Events & forms", note: "onClick, onChange, controlled inputs. Read the synthetic event docs once.", level: "Beginner" },
          { id: "lists", title: "Lists & keys", note: "Map data to JSX, give each item a stable key. Most beginner bugs live here.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "useState", title: "useState", note: "Set state from events. Don't mutate — create new objects.", level: "Beginner" },
          { id: "useEffect", title: "useEffect", note: "Side effects: fetching, subscriptions, timers. Read the dependency array carefully.", level: "Intermediate" },
          { id: "context", title: "useContext", note: "Avoid prop-drilling. But not a state manager.", level: "Intermediate" },
          { id: "ref", title: "useRef", note: "DOM access and mutable values that don't trigger re-renders.", level: "Intermediate" },
          { id: "custom", title: "Custom hooks", note: "Your own reusable behaviour. The point at which React clicks for most people.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "data", title: "Data fetching (SWR / React Query)", note: "Don't fetch in useEffect. Use a library that handles caching, revalidation, errors.", level: "Intermediate" },
          { id: "form-libs", title: "React Hook Form + Zod", note: "Forms with validation, no boilerplate, type-safe.", level: "Intermediate" },
          { id: "router", title: "Routing", note: "React Router or Next.js. URL is your most stable state.", level: "Intermediate" },
          { id: "ts-react", title: "TypeScript with React", note: "Props, refs, generics, event types. The combo every team uses now.", level: "Intermediate", href: "/learn/typescript" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "perf-react", title: "Performance", note: "memo, useMemo, useCallback — only when you've measured. React DevTools profiler.", level: "Advanced" },
          { id: "suspense", title: "Suspense & streaming", note: "Loading states, transitions, server components. The new mental model.", level: "Advanced" },
          { id: "rsc", title: "React Server Components", note: "Render on the server, ship less JS. The default in Next.js App Router.", level: "Advanced", href: "/learn/nextjs" },
          { id: "patterns-react", title: "Composition patterns", note: "Compound components, render props, slots. Tools for great APIs.", level: "Advanced" },
          { id: "testing-react", title: "Testing", note: "React Testing Library — test what users see, not implementation details.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-counter", title: "Counter with quirks", note: "Sounds dumb. Add features: keyboard shortcuts, undo, persistence. Many bugs to learn from.", level: "Beginner" },
          { id: "p-tasks", title: "Task manager", note: "Hits CRUD, forms, filtering, persistence, optimistic UI.", level: "Intermediate" },
          { id: "p-dashboard", title: "Real dashboard", note: "Auth, data fetching, charts, routes. Production-shaped.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "vite", title: "Vite", note: "Fast dev server, sane defaults. Best starter for React SPAs.", level: "Beginner" },
          { id: "next", title: "Next.js", note: "Routing, SSR, RSC, edge runtime. The full-stack React framework.", level: "Intermediate", href: "/learn/nextjs" },
          { id: "shadcn", title: "shadcn/ui", note: "Copy-paste components you own. Read every one — fast learning resource.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "interview-react", title: "React interviews", note: "useEffect dependencies, key prop, render cycles, controlled vs uncontrolled.", level: "Intermediate" },
        ],
      },
    ],
  },

  /* ---------- Python ---------- */
  {
    slug: "python",
    title: "Python Roadmap",
    tagline: "From print(\"hello\") to writing the kind of Python senior devs review with a smile.",
    description:
      "Python is the most-loved general-purpose language for a reason. This path covers the core, the idioms, the standard library tricks and the ecosystem branches (web, data, scripting).",
    accent: "from-yellow-500 to-blue-600",
    icon: "Py",
    hours: 100,
    kind: "skill",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "syntax-py", title: "Syntax & control flow", note: "if, for, while, functions. The first 4 hours of every Python course.", level: "Beginner", href: "/learn/python" },
          { id: "data-py", title: "Lists, dicts, tuples, sets", note: "Pick the right collection. Most performance issues start here.", level: "Beginner" },
          { id: "strings", title: "Strings & formatting", note: "f-strings, slicing, regex basics. Still relevant in 2026.", level: "Beginner" },
          { id: "io", title: "Files & I/O", note: "with open(...) as f: ... You'll write this 1,000 times.", level: "Beginner" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "functions", title: "Functions deeply", note: "Args, kwargs, default args, *args/**kwargs, scoping. Master before classes.", level: "Intermediate" },
          { id: "comprehensions", title: "Comprehensions", note: "List, dict, set, generator. Pythonic — but don't nest 3 deep.", level: "Intermediate" },
          { id: "errors", title: "Exceptions", note: "try/except/else/finally. Catch specific, never bare except.", level: "Intermediate" },
          { id: "modules", title: "Modules & packages", note: "import, __init__.py, virtualenvs. The bedrock of every real Python project.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "oop", title: "OOP & dataclasses", note: "Classes, inheritance, dataclasses. Use sparingly; functions go far.", level: "Intermediate" },
          { id: "iterators", title: "Iterators & generators", note: "yield is a superpower for memory-efficient data processing.", level: "Intermediate" },
          { id: "decorators", title: "Decorators", note: "Functions that wrap functions. @app.get, @cache, @login_required.", level: "Advanced" },
          { id: "typing", title: "Type hints", note: "mypy/pyright catch a class of bugs. Add hints to public functions first.", level: "Intermediate" },
          { id: "async", title: "asyncio", note: "async/await for I/O-bound code. Fast HTTP servers, scrapers, etc.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "stdlib", title: "Stdlib gems", note: "collections, itertools, functools, contextlib, pathlib. Read these once.", level: "Intermediate" },
          { id: "perf-py", title: "Performance & profiling", note: "cProfile, py-spy, NumPy. Most bottlenecks aren't where you guess.", level: "Advanced" },
          { id: "test-py", title: "Testing with pytest", note: "fixtures, parametrize, monkeypatch. The cleanest test framework in any language.", level: "Intermediate" },
          { id: "packaging", title: "Packaging & uv/poetry", note: "Reproducible installs, lockfiles, publishing.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-cli", title: "CLI tool", note: "argparse or typer. Solve a problem you actually have.", level: "Beginner" },
          { id: "p-scraper", title: "Web scraper + DB", note: "requests + BeautifulSoup + SQLite. Hits the practical 80%.", level: "Intermediate" },
          { id: "p-api-py", title: "FastAPI service", note: "Real backend with auth, validation, deploy. Resume-shaped.", level: "Advanced", href: "/learn/fastapi" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "uv", title: "uv / pip / poetry", note: "uv is fast, modern, and what new projects should pick.", level: "Intermediate" },
          { id: "ruff", title: "ruff (linter + formatter)", note: "Replaces flake8/black/isort. Fast and easy to adopt.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "interview-py", title: "Python interviews", note: "Mutable defaults, decorators, GIL, generators. The greatest hits.", level: "Intermediate" },
        ],
      },
    ],
  },

  /* ---------- System Design ---------- */
  {
    slug: "system-design",
    title: "System Design Roadmap",
    tagline: "Make confident decisions about distributed systems — and explain them.",
    description:
      "System design is half technical, half communication. You'll learn the building blocks (databases, queues, caches, networks) and the trade-offs that come up in every real-world architecture review.",
    accent: "from-zinc-500 to-zinc-700",
    icon: "SD",
    hours: 140,
    kind: "skill",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "perf-num", title: "Latency numbers", note: "L1 cache: 1ns. SSD random read: 100µs. Cross-DC: 50ms+. Internalise these.", level: "Intermediate" },
          { id: "back-of-env", title: "Back-of-envelope estimation", note: "QPS, storage growth, bandwidth. Designs without numbers are vibes.", level: "Intermediate" },
          { id: "http-deep", title: "HTTP, DNS, TCP", note: "Networking basics. \"Why is it slow?\" usually starts here.", level: "Intermediate" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "db-pick", title: "Choosing a database", note: "Relational vs document vs wide-column vs key-value. Pick the right read/write pattern.", level: "Intermediate" },
          { id: "caching", title: "Caching tiers", note: "Browser, CDN, app-level, distributed. Each invalidation is a foot-gun.", level: "Intermediate" },
          { id: "queues", title: "Queues & async", note: "Decouple slow work from fast paths. SQS, Kafka, BullMQ. Idempotency or sadness.", level: "Intermediate" },
          { id: "load", title: "Load balancing", note: "L4 vs L7, sticky sessions, health checks. The invisible glue of every web stack.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "sharding", title: "Sharding & partitioning", note: "Horizontal scale at the cost of cross-shard ops. Pick a key carefully.", level: "Advanced" },
          { id: "replication", title: "Replication & consistency", note: "Sync vs async, leader-follower, multi-master. Read the failure modes carefully.", level: "Advanced" },
          { id: "consensus", title: "Consensus (Raft, Paxos lite)", note: "How distributed systems agree. Don't implement — but understand.", level: "Advanced" },
          { id: "rate", title: "Rate limiting", note: "Token bucket, sliding window, leaky bucket. Per-user and global.", level: "Advanced" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "cap", title: "CAP & PACELC", note: "Trade-offs aren't theoretical. Knowing them shapes a hundred decisions.", level: "Advanced" },
          { id: "event-arch", title: "Event-driven architectures", note: "Outbox, CQRS, event sourcing. Powerful — and easy to overuse.", level: "Advanced" },
          { id: "global", title: "Multi-region", note: "Active-active, active-passive, geo-DNS. Latency and disaster recovery.", level: "Advanced" },
          { id: "obs-sd", title: "Observability", note: "Logs, metrics, traces, SLOs. You can't design what you can't see.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-tinyurl", title: "Design TinyURL", note: "Classic interview prompt. Walk through requirements, capacity, schema, failover.", level: "Intermediate" },
          { id: "p-feed", title: "Design a Twitter feed", note: "Fan-out vs fan-in, ranking, caching. A wonderful trade-off generator.", level: "Advanced" },
          { id: "p-rate-limiter", title: "Design a rate limiter", note: "Algorithms, accuracy, scale, distributed coordination.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "sketch", title: "Diagram tools", note: "Excalidraw, draw.io, Whimsical. Sketch fast, iterate faster.", level: "Beginner" },
          { id: "ddia", title: "Designing Data-Intensive Apps", note: "Read the book. It's worth a year of conferences.", level: "Advanced" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "interview-sd", title: "System design interviews", note: "Practise out loud. Cover requirements, capacity, schema, scale, failure modes.", level: "Advanced" },
        ],
      },
    ],
  },

  /* ---------- API Design ---------- */
  {
    slug: "api-design",
    title: "API Design Roadmap",
    tagline: "Design APIs other engineers love using — and hate breaking.",
    description:
      "Bad APIs slow every team that touches them. This path covers the principles, the styles (REST/GraphQL/gRPC), and the unglamorous discipline of versioning, contracts and docs.",
    accent: "from-emerald-500 to-cyan-600",
    icon: "API",
    hours: 70,
    kind: "skill",
    sections: [
      {
        kind: "Fundamentals",
        nodes: [
          { id: "http-api", title: "HTTP semantics", note: "Methods, status codes, idempotency, safety. The grammar of REST.", level: "Intermediate" },
          { id: "json-api", title: "JSON & data shapes", note: "Flat vs nested, IDs vs URIs, snake vs camel. Pick a convention and document it.", level: "Beginner" },
          { id: "errors-api", title: "Errors", note: "Standard shape (RFC 7807 problem+json), useful messages, machine-readable codes.", level: "Intermediate" },
        ],
      },
      {
        kind: "Core Skills",
        nodes: [
          { id: "rest-design", title: "RESTful design", note: "Resources, plural names, nested routes — within reason. Don't dogmatise.", level: "Intermediate" },
          { id: "auth-api", title: "Auth & authz", note: "API keys, OAuth, scopes, JWTs. Defaults that should be hard to misuse.", level: "Intermediate" },
          { id: "pagination", title: "Pagination & filtering", note: "Cursor over offset for big lists. Standardise filter syntax across endpoints.", level: "Intermediate" },
          { id: "versioning", title: "Versioning", note: "URL, header, evolution. Add fields freely; remove them never.", level: "Intermediate" },
        ],
      },
      {
        kind: "Intermediate Skills",
        nodes: [
          { id: "graphql", title: "GraphQL when it fits", note: "Federations, schemas, persisted queries. Great for clients with varied needs.", level: "Advanced", href: "/learn/graphql" },
          { id: "grpc", title: "gRPC for service-to-service", note: "Protobuf, streaming, strict types. Internal RPC done well.", level: "Advanced" },
          { id: "openapi", title: "OpenAPI / contracts", note: "Spec-first design, generated clients/servers, runnable docs.", level: "Intermediate" },
        ],
      },
      {
        kind: "Advanced Topics",
        nodes: [
          { id: "rate-api", title: "Rate limiting & quotas", note: "Per-key, per-IP, fair queueing. Document the limits and headers.", level: "Advanced" },
          { id: "events-api", title: "Webhooks & events", note: "Signed payloads, retries, idempotency keys. Customers will thank you.", level: "Advanced" },
          { id: "perf-api", title: "Performance", note: "Compression, partial responses, caching headers, batching.", level: "Advanced" },
        ],
      },
      {
        kind: "Real-world Projects",
        nodes: [
          { id: "p-public", title: "Design a public API", note: "Even for an imaginary product. Spec, examples, errors, auth, rate limits.", level: "Intermediate" },
          { id: "p-versioning", title: "Migrate a v1 to v2", note: "Plan deprecation, dual-run, customer comms. The actual work of API evolution.", level: "Advanced" },
        ],
      },
      {
        kind: "Tools & Ecosystem",
        nodes: [
          { id: "tools-api", title: "Postman / Hoppscotch / Bruno", note: "Day-to-day clients. Save collections, share with your team.", level: "Beginner" },
          { id: "docs-api", title: "Stripe-quality docs", note: "Read theirs. Reference + concepts + recipes. Aspirational standard.", level: "Intermediate" },
        ],
      },
      {
        kind: "Career Preparation",
        nodes: [
          { id: "review-api", title: "API design reviews", note: "Practise giving and receiving them. Where senior engineers actually shape teams.", level: "Advanced" },
        ],
      },
    ],
  },
]
