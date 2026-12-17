
"use client";

import { useEffect, useState } from "react";

export const useActiveSection = (sectionIds: string[]) => {
    const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

    // Stable dependency
    const sectionKey = sectionIds.join(",");

    useEffect(() => {
        const ids = sectionKey.split(",").filter(Boolean);

        const updateActiveSection = () => {
            const detectionPoint = window.innerHeight * 0.35;

            let currentSection = ids[0] ?? "";

            // If user reaches the bottom of the page
            const isAtBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;

            if (isAtBottom) {
                setActiveId(ids[ids.length - 1] ?? "");
                return;
            }

            for (const id of ids) {
                const element = document.getElementById(id);

                if (!element) continue;

                const rect = element.getBoundingClientRect();

                if (rect.top <= detectionPoint) {
                    currentSection = id;
                } else {
                    break;
                }
            }

            setActiveId(currentSection);
        };

        // Initial detection
        updateActiveSection();

        // Listen to scroll
        window.addEventListener("scroll", updateActiveSection, {
            passive: true,
        });

        // Handle resize
        window.addEventListener("resize", updateActiveSection);

        return () => {
            window.removeEventListener("scroll", updateActiveSection);
            window.removeEventListener("resize", updateActiveSection);
        };
    }, [sectionKey]);

    return { activeId };
};
