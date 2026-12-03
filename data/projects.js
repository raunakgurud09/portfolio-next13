export const projects = [
  {
    _id: 6,
    date: "Dec 2026",
    name: "Pixel World",
    live_website: "https://raunakgurud09.github.io/pixel-world/",
    github: "https://github.com/raunakgurud09/pixel-world",
    brief:
      "An endless, procedurally generated 3D world in the browser. Chunk meshes are built in Web Workers, with custom GLSL shaders for sky, water and particles, and a Bayer-dithered low-res render pass for the pixel look.",
    skills: ["three.js", "GLSL", "Web Workers"],
  },
  {
    _id: 1,
    date: "Dec 2023 - ongoing",
    name: "Realtime.io",
    live_website: "https://realtimeio.vercel.app",
    github: "https://github.com/raunakgurud09/realtime",
    brief:
      "Real-time chat and video calls. Messages are saved over REST and pushed through Socket.IO rooms, calls connect peer to peer over WebRTC, and a Redis pub/sub branch lets more than one server share events.",
    skills: ["TypeScript", "Socket.IO", "WebRTC", "Redis", "React"],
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
