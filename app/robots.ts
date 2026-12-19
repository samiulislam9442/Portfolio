
import type { MetadataRoute } from "next";

const SITE_URL =
    "https://portfolio-sigma-dun-f7kpokp1ad.vercel.app";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/dashboard",
                "/api/",
            ],
        },

        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
