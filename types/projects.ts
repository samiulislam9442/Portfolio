export type ProjectType = {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    features: string[];
    status: "Completed" | "In Progress";
    liveUrl?: string | null;
    githubUrl?: string | null;
    created_at: string;
    updated_at: string;
}