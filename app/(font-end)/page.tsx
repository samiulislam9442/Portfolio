import AboutSection from "@/components/font-end/pages/about-section";
import ContactSection from "@/components/font-end/pages/contact-section";
import EducationSection from "@/components/font-end/pages/education-section";
import Footer from "@/components/layout/font-end/footer";
import HeroSection from "@/components/font-end/pages/hero";
import Navbar from "@/components/layout/font-end/navbar";
import ProjectsSection from "@/components/font-end/pages/projects-section";
import SkillsSection from "@/components/font-end/pages/skills-section";
import { getPortfolioData } from "@/lib/portfolio-data";

export default async function Home() {
    const { personal: info, categories, skills, projects, education } = await getPortfolioData();

    const personalInfo = {
        profileImage: info.profileImage,
        greeting: info.greeting,
        title: info.title,
        description: info.description,
        currentlyLearning: info.currentlyLearning,
        focus: info.focus,
        lightProfileImage: info.lightProfileImage,
    };

    const socialLinks = info.socialLinks;
    const aboutStory = Array.isArray(info.aboutStory)
        ? info.aboutStory.map((item: { paragraph?: string }) => item.paragraph).filter(Boolean)
        : [];
    const quickInfo = info.quickInfo;
    const careerVision = {
        role: info.careerRole,
        description: info.careerDescription,
    };
    const learningPhilosophy = info.learningPhilosophy;
    const contactInfo = {
        email: info.email,
        phoneDisplay: info.phoneDisplay,
        phoneLink: info.phoneLink,
        whatsappLink: info.whatsappLink
            ? `${info.whatsappLink}?text=${encodeURIComponent(info.whatsappMessage || "")}`
            : "",
    };

    const personSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Samiul Islam",
        url: "https://portfolio-sigma-dun-f7kpokp1ad.vercel.app/",
        jobTitle: info.title || "Student and Aspiring Full-Stack Web Developer",
        description: info.description,
        knowsAbout: skills.map((skill) => skill.name),
        sameAs: Array.isArray(socialLinks)
            ? socialLinks
                .map((social: { href?: string }) => social.href)
                .filter((href: string | undefined): href is string => Boolean(href && /^https?:\/\//.test(href)))
            : [],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
                }}
            />
            <Navbar />
            <main className="flex-1">
                <HeroSection personalInfo={personalInfo} socialLinks={socialLinks} />
                <AboutSection
                    learningPhilosophy={learningPhilosophy}
                    aboutStory={aboutStory}
                    quickInfo={quickInfo}
                    careerVision={careerVision}
                />
                <SkillsSection categories={categories} skills={skills} />
                <ProjectsSection projects={projects} />
                <EducationSection educationItems={education} />
                <ContactSection contactInfo={contactInfo} />
            </main>
            <Footer socialLinks={socialLinks} />
        </>
    );
}
