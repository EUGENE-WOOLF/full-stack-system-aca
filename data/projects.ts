import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "proj-cipher",
    title: "Cipher",
    codename: "CIPHER",
    description:
      "Build a full-stack encrypted messaging application with end-to-end encryption, real-time WebSocket communication, and a minimal terminal-inspired UI.",
    difficulty: "intermediate",
    techStack: ["TypeScript", "Next.js", "WebSockets", "Crypto API", "PostgreSQL"],
    dueWeek: 5,
    objectives: [
      "Implement end-to-end encryption using Web Crypto API",
      "Build real-time messaging with WebSocket connections",
      "Design a responsive, dark-themed chat interface",
      "Handle user authentication and key exchange",
      "Deploy to production with CI/CD pipeline",
    ],
  },
  {
    id: "proj-arena",
    title: "2D Battle Arena",
    codename: "ARENA",
    description:
      "Create a multiplayer 2D battle arena game with real-time physics, player matchmaking, and a leaderboard system. Canvas-based rendering with server-authoritative game state.",
    difficulty: "advanced",
    techStack: ["TypeScript", "Canvas API", "Node.js", "Socket.IO", "Redis"],
    dueWeek: 9,
    objectives: [
      "Build a performant 2D rendering engine with HTML Canvas",
      "Implement server-authoritative game state with client prediction",
      "Design a matchmaking system with ELO-based rankings",
      "Handle real-time multiplayer synchronization",
      "Create a persistent leaderboard with Redis",
      "Optimize for 60fps with efficient collision detection",
    ],
  },
];
