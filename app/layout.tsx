
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "react-toastify";

import { ThemeProvider } from "@/components/providers/theme-provider";

import "./globals.css";

export const dynamic = "force-dynamic";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const SITE_URL =
  "https://portfolio-sigma-dun-f7kpokp1ad.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "Samiul Islam | Full-Stack Web Developer",
    template: "%s | Samiul Islam",
  },

  description:
    "Samiul Islam is a student and aspiring full-stack web developer from Bangladesh. Explore his portfolio, web development projects, skills, and experience with React, Next.js, TypeScript, and modern web technologies.",

  applicationName: "Samiul Islam Portfolio",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Samiul Islam Portfolio",
    title:
      "Samiul Islam | Student & Aspiring Full-Stack Web Developer",
    description:
      "Explore Samiul Islam's portfolio, web development projects, skills, and learning journey.",
  },

  twitter: {
    card: "summary",
    title: "Samiul Islam | Web Developer",
    description:
      "Student and aspiring full-stack web developer from Bangladesh.",
  },

  verification: {
    google: "YSR6rIZFBgIBfrZQlIIrLf_Air2MnWxTAK45Lb-Yyz0",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};


const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",

  name: "Samiul Islam",

  url: "https://portfolio-sigma-dun-f7kpokp1ad.vercel.app/",

  jobTitle: "Student and Aspiring Full-Stack Web Developer",

  description:
    "Samiul Islam is a student and aspiring full-stack web developer from Bangladesh, interested in React, Next.js, TypeScript, and modern web development.",

  knowsAbout: [
    "Web Development",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "express.js"
  ],

  sameAs: [
    "https://github.com/samiulislam9442",
  ],
};




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        cz-shortcut-listen="true"
        className={`${geist.variable} ${geistMono.variable} flex min-h-screen flex-col`}
      >
        <ThemeProvider>
          {children}
          <ToastContainer />


          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(personSchema).replace(
                /</g,
                "\\u003c"
              ),
            }}
          />


        </ThemeProvider>
      </body>
    </html>
  );
}









