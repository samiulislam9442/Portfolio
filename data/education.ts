export type TopicStatus = "completed" | "learning" | "upcoming";

export type TopicGroup = {
    title: string;
    topics: { name: string; status: TopicStatus }[];
};

export type EducationItem = {
    id: number;
    title: string;
    sort_order?: string | number;
    period: string;
    status: "Ongoing" | "Completed";
    icon: string;
    points: string[];
    topic_groups?: TopicGroup[];
    created_at?: string;
};
