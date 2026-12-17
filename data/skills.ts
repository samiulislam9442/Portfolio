

export type Skill = {
    id: string;
    name: string;
    type: string;
    description: string;
    category: string;
    icon: string;
    learning?: boolean; // true হলে কার্ডে "Learning" ব্যাজ দেখাবে
};

export const skillCategories: { id: number; name: string; label: string }[] = [
    {
        id: 1,
        name: "all",
        label: "All Skills",
    },
    {
        id: 2,
        name: "frontend",
        label: "Frontend",
    },
    {
        id: 3,
        name: "backend",
        label: "Backend",
    },
    {
        id: 4,
        name: "database",
        label: "Database",
    },
    {
        id: 5,
        name: "tools",
        label: "Tools",
    },
];



// 🔧 তুমি যা শিখবে, এখানে নতুন object যোগ করবে
export const skills: Skill[] = [
    {
        id: "html",
        name: "HTML5",
        type: "Markup Language",
        description: "The foundation of every page I build, with semantic and accessible structure.",
        category: "frontend",
        icon: "FaHtml5",
    },
    {
        id: "css",
        name: "CSS3",
        type: "Styling",
        description: "Creating layouts and responsive designs with Flexbox and Grid.",
        category: "frontend",
        icon: 'FaCss3Alt',
    },
    {
        id: "javascript",
        name: "JavaScript",
        type: "Programming Language",
        description: "Adding logic and interactivity to web pages and applications.",
        category: "frontend",
        icon: "FaJs",
    },
    {
        id: "typescript",
        name: "TypeScript",
        type: "Typed JavaScript",
        description: "Writing safer and more readable code with types in my projects.",
        category: "frontend",
        icon: 'SiTypescript',
    },
    {
        id: "react",
        name: "React",
        type: "UI Library",
        description: "Building reusable components and interactive user interfaces.",
        category: "frontend",
        icon: 'FaReact',
    },
    {
        id: "nextjs",
        name: "Next.js",
        type: "React Framework",
        description: "Building full-stack applications with the App Router, my current main focus.",
        category: "frontend",
        icon: 'SiNextdotjs',
        learning: true,
    },
    {
        id: "tailwind",
        name: "Tailwind CSS",
        type: "CSS Framework",
        description: "Styling quickly and consistently with utility classes.",
        category: "frontend",
        icon: 'SiTailwindcss',
    },
    {
        id: "supabase",
        name: "Supabase",
        type: "Backend as a Service",
        description: "Database and authentication for my full-stack e-commerce project.",
        category: "database",
        icon: 'SiSupabase',
    },
    {
        id: "git",
        name: "Git & GitHub",
        type: "Version Control",
        description: "Tracking code changes and keeping my projects on GitHub.",
        category: "tools",
        icon: 'FaGitAlt',
    },
];