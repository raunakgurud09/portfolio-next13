export const projects = [
  {
    _id: 1,
    date: "Dec 2023 - ongoing",
    name: "Realtime.io",
    live_website: "https://realtimeio.vercel.app",
    github: "https://github.com/raunakgurud09/realtime",
    brief:
      "Real-time chat scaled with WebSocket, Redis pub/sub, and Kafka. Goes beyond the basic — implements horizontal scaling across multiple Node servers via Redis, with Kafka handling the event stream.",
    skills: ["TypeScript", "Socket.IO", "Redis", "Kafka", "React"],
  },
  {
    _id: 2,
    date: "Jan 2024",
    name: "Scale",
    github: "https://github.com/raunakgurud09/scale",
    brief:
      "API throughput experiment — BullMQ workers and Redis queues in a TypeScript monorepo. Built to understand job queue patterns and backpressure under load.",
    skills: ["TypeScript", "BullMQ", "Redis", "Node.js"],
  },
  {
    _id: 3,
    date: "Dec 2024",
    name: "goup",
    github: "https://github.com/raunakgurud09/goup",
    brief:
      "Go CLI that generates likely email permutations for a person at a company, validates them (format, MX, SMTP), and exports to CSV or JSON. Built with Bubble Tea and Lip Gloss.",
    skills: ["Go", "Bubble Tea", "CLI", "SMTP"],
  },
  {
    _id: 4,
    date: "Dec 2024",
    name: "Hackernews clone",
    live_website: "https://hackersnew.vercel.app",
    github: "https://github.com/raunakgurud09/hackernews",
    brief:
      "HN clone built with Next.js 15 — nested comment threads, lazy loading, live on Vercel. A weekend project to get hands-on with the new Next.js caching model.",
    skills: ["Next.js 15", "TypeScript", "Tailwind"],
  },
  {
    _id: 5,
    date: "Jan 2024",
    name: "Hashnode Publish",
    github: "https://github.com/raunakgurud09/hashnode-publish",
    brief:
      "GitHub Action that auto-publishes Markdown files to Hashnode on push. Zero config beyond an API key — this portfolio's own blog posts are shipped with it.",
    skills: ["TypeScript", "GitHub Actions", "Hashnode API"],
  },
];
