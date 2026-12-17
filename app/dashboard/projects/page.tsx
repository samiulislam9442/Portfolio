'use client'
import ProjectsManager from '@/components/dashboard/pages/projects/project'
import { ProjectType } from '@/types/projects';
import { createClient } from '@/utils/supabase/client';
import React, { useEffect, useState } from 'react'

export default function PROJECTS() {

    const [projects, setProjects] = useState<ProjectType[]>([]);

    const db = createClient();


    const handleDeleteProject = async (id: number) => {

        const isConfirm = confirm("Are you sure you want to remove it ?");
        if (!isConfirm) return;

        const { error } = await db.from('projects')
            .delete()
            .eq('id', String(id))
            .select()
            .maybeSingle()
            ;

        if (error) {
            throw new Error(error.message)
        }

        setProjects((prev) => prev.filter(item => Number(item.id) != id))



    };


    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch("/api/projects");
                const resData = await res.json();

                if (Array.isArray(resData.data)) {
                    const formattedProjects = resData.data.map((project: ProjectType) => {
                        const { features, technologies, ...rest } = project;

                        // যদি string হয় তবেই JSON.parse করবে, নাহলে যা আছে তাই রাখবে
                        const featuresMain = typeof features === "string" ? JSON.parse(features) : (features || []);
                        const technologiesMain = typeof technologies === "string" ? JSON.parse(technologies) : (technologies || []);

                        return {
                            ...rest,
                            features: featuresMain,
                            technologies: technologiesMain,
                        };
                    });
                    setProjects(formattedProjects); // আপনার স্টেটে সেট করুন
                }
            } catch (error) {
                console.error("Error parsing projects:", error);
            }
        };

        getData();
    }, []);


    return (
        <main className="min-h-screen bg-background px-4 py-10">
            <ProjectsManager handleDeleteProject={handleDeleteProject} projects={projects ?? []} />
        </main>
    )
}
