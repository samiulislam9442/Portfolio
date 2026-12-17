/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import type { IconType } from "react-icons";

type DynamicIconProps = {
    name: string;
    size?: number;
    className?: string;
};

export default function DynamicIcon({
    name,
    size = 24,
    className,
}: DynamicIconProps) {
    const [Icon, setIcon] = useState<IconType | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function loadIcon() {
            try {
                const prefix = name.slice(0, 2).toLowerCase();

                const iconPackages: Record<
                    string,
                    () => Promise<Record<string, unknown>>
                > = {
                    fa: () => import("react-icons/fa"),
                    si: () => import("react-icons/si"),
                    md: () => import("react-icons/md"),
                    io: () => import("react-icons/io5"),
                    lu: () => import("react-icons/lu"),
                    tb: () => import("react-icons/tb"),
                    ri: () => import("react-icons/ri"),
                    fi: () => import("react-icons/fi"),
                    ai: () => import("react-icons/ai"),
                    bs: () => import("react-icons/bs"),
                    bi: () => import("react-icons/bi"),
                    ci: () => import("react-icons/ci"),
                    cg: () => import("react-icons/cg"),
                    di: () => import("react-icons/di"),
                    fc: () => import("react-icons/fc"),
                    gi: () => import("react-icons/gi"),
                    go: () => import("react-icons/go"),
                    gr: () => import("react-icons/gr"),
                    hi: () => import("react-icons/hi"),
                    im: () => import("react-icons/im"),
                    lia: () => import("react-icons/lia"),
                    pi: () => import("react-icons/pi"),
                    rx: () => import("react-icons/rx"),
                    vsc: () => import("react-icons/vsc"),
                    wi: () => import("react-icons/wi"),
                };

                const loadPackage = iconPackages[prefix];

                if (!loadPackage) {
                    setIcon(null);
                    return;
                }

                const icons = await loadPackage();
                const SelectedIcon = icons[name] as IconType | undefined;

                if (isMounted) {
                    setIcon(() => SelectedIcon ?? null);
                }
            } catch {
                if (isMounted) setIcon(null);
            }
        }

        setIcon(null);
        loadIcon();

        return () => {
            isMounted = false;
        };
    }, [name]);

    if (!Icon) return null;

    return <Icon size={size} className={className} />;
}