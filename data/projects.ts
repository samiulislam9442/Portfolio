export type ProjectStatus = "Completed" | "In Progress" | "Planned";

export type Project = {
    id: string;
    title: string;
    description: string;
    image?: string; // screenshot না থাকলে খালি রাখো
    technologies: string[];
    features: string[];
    status: ProjectStatus;
    liveUrl?: string; // আসল লিংক থাকলেই দেবে
    githubUrl?: string;
};

// 🔧 তোমার কাজ: প্রতিটা প্রজেক্টের আসল status, ছবি আর লিংক বসাবে
export const projects: Project[] = [
    {
        id: "one",
        title: "Full-Stack E-commerce",
        description:
            "A full-stack online store built during my web development course, with product management, a shopping cart, and user authentication.",
        image: "/e-com.jpg",
        liveUrl: "/api",
        githubUrl: "/test",
        technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
        features: [
            "Product listing and details",
            "Shopping cart",
            "User authentication",
            "Admin product management",
        ],
        status: "In Progress",
    },
    {
        id: "two",
        title: "LifeFlow",
        image: "/life.jpg",
        description:
            "A personal daily routine and productivity app to manage tasks, write reflections, and track progress.",
        technologies: ["Next.js", "Supabase", "PostgreSQL"],
        features: [
            "Daily routine management",
            "Task tracking",
            "Reflection management",
            "Progress tracking",
        ],
        status: "In Progress",
    },
    {
        id: "three",
        title: "Restaurant Order Tracking",
        image: "/res.jpg",
        description:
            "A restaurant website with an interface for tracking and managing food orders.",
        technologies: ["HTML", "CSS", "JavaScript"],
        features: ["Order tracking", "Order status", "Order management interface"],
        status: "In Progress",
    }
];