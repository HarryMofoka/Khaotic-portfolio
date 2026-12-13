import type { Project } from "../types";

export const PROJECTS: Project[] = [
    {
        title: "NextOS Desktop",
        subtitle: "Interactive Browser OS • 2026",
        category: "Web Application",
        techDetails: "React • Window Manager • Canvas",
        cardImage:
            "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop",
        modalImage:
            "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1600&auto=format&fit=crop",
        description:
            "A browser-based operating system simulation crafted in React with draggable window management, dock physics, integrated terminal commands, and persistent user preferences.\n\nDesigned to prove that web interfaces can feel as tactile and responsive as native desktop environments while maintaining strict security hygiene and responsive mobile fallbacks.",
        credits: [
            { role: "Engineering", name: "Harry Mofoka" },
            { role: "Architecture", name: "React + Vite" },
            { role: "Location", name: "De Deur, SA" },
        ],
        techSpecs: [
            "Stack: React, TypeScript, CSS Variables",
            "Architecture: Multi-window state store + z-index manager",
            "Security: Hardened XSS-safe command & DOM rendering",
        ],
        galleryImages: [
            {
                src: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=900&auto=format&fit=crop",
                caption: "Window compositor & glassmorphic dock architecture",
            },
            {
                src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=900&auto=format&fit=crop",
                caption: "Interactive terminal & sandboxed app runtime",
            },
        ],
        repoUrl: "https://github.com/HarryMofoka/NextOS",
        liveUrl: "https://github.com/HarryMofoka/NextOS",
        rotation: "-2deg",
    },
    {
        title: "CryptoWave Sandbox",
        subtitle: "Web3 Wallet & Swap UI • 2026",
        category: "FinTech / Web3",
        techDetails: "TanStack Start • React 19 • Framer Motion",
        cardImage:
            "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1200&auto=format&fit=crop",
        modalImage:
            "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1600&auto=format&fit=crop",
        description:
            "A non-custodial Web3 wallet interface featuring EIP-1193 provider detection, an offline persisted sandbox, slippage-guarded token swaps, fiat buy/sell flows, and a dynamic runtime security audit.\n\nBuilt with 100% self-hosted vector assets, accessible dialogs, and SSR HTTP security headers.",
        credits: [
            { role: "Lead Developer", name: "Harry Mofoka" },
            { role: "Framework", name: "TanStack Start" },
            { role: "Motion", name: "Framer Motion" },
        ],
        techSpecs: [
            "Stack: TanStack Start, React 19, Vite 8, Nitro",
            "Web3: EIP-1193 detection + localStorage sandbox fallback",
            "Security: Self-hosted SVGs + strict SSR security headers",
        ],
        galleryImages: [
            {
                src: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=900&auto=format&fit=crop",
                caption: "Multi-chain token swap & slippage guard engine",
            },
            {
                src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=900&auto=format&fit=crop",
                caption: "Orbital protocol showcase & runtime security modal",
            },
        ],
        repoUrl: "https://github.com/HarryMofoka/CryptoWave",
        liveUrl: "https://github.com/HarryMofoka/CryptoWave",
        rotation: "1deg",
    },
    {
        title: "Kalm-LMS Curriculum",
        subtitle: "Python Mastery Platform • 2026",
        category: "Developer Tooling",
        techDetails: "Python 3 • AST Analysis • CLI Runner",
        cardImage:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
        modalImage:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
        description:
            "A zero-dependency Python learning management system containing 132 progressive exercises, 20 real-world master projects, and 20 legacy code refactoring rescues.\n\nFeatures an isolated subprocess test runner with timeout protection, checkpoint-aware CLI guidance, and JSON progress tracking.",
        credits: [
            { role: "Author", name: "Harry Mofoka" },
            { role: "Language", name: "Python 3.9+" },
            { role: "Tests", name: "336+ Automated Checks" },
        ],
        techSpecs: [
            "Scale: 132 Activities · 20 Master Checkpoints · 20 Refactors",
            "Runner: Isolated subprocess execution + timeout guard",
            "Packaging: PEP 621 pyproject.toml + kalm-progress CLI",
        ],
        galleryImages: [
            {
                src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=900&auto=format&fit=crop",
                caption: "Automated AST structural & complexity verification",
            },
            {
                src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=900&auto=format&fit=crop",
                caption: "Checkpoint-aware terminal progress dashboard",
            },
        ],
        repoUrl: "https://github.com/HarryMofoka/Kalm-LMS",
        liveUrl: "https://github.com/HarryMofoka/Kalm-LMS",
        rotation: "-1deg",
    },
];
