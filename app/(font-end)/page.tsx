// import Navbar from "./nav";
import AboutSection from "@/components/font-end/pages/about-section";
import ContactSection from "@/components/font-end/pages/contact-section";
import EducationSection from "@/components/font-end/pages/education-section";
import Footer from "@/components/layout/font-end/footer";
import HeroSection from "@/components/font-end/pages/hero";
import Navbar from "@/components/layout/font-end/navbar";
import ProjectsSection from "@/components/font-end/pages/projects-section";
import SkillsSection from "@/components/font-end/pages/skills-section";

export default async function Home() {


  const res = await fetch('https://portfolio-sigma-dun-f7kpokp1ad.vercel.app/api/personal');

  const resData = await res.json();

  const info = resData.info[0];

  const personalInfo = {
    profileImage: info.profileImage,
    greeting: info.greeting,
    title: info.title,
    description: info.description,
    currentlyLearning: info.currentlyLearning,
    focus: info.focus,
    lightProfileImage: info.lightProfileImage,
  }

  const socialLinks = info.socialLinks;

  const aboutStory = info.aboutStory.map((item: { paragraph: string }) => item.paragraph);

  const quickInfo = info.quickInfo;

  const careerVision = {
    role: info.careerRole,
    description: info.careerDescription,
  }

  const learningPhilosophy = info.learningPhilosophy;

  const contactInfo = {
    email: info.email,
    phoneDisplay: info.phoneDisplay,
    phoneLink: info.phoneLink,
    whatsappLink: `${info.whatsappLink}?text=${encodeURIComponent(info.whatsappMessage)}`,
  };

  return (

    <>

      <Navbar />

      <main className="flex-1">
        <HeroSection personalInfo={personalInfo} socialLinks={socialLinks} />

        <AboutSection learningPhilosophy={learningPhilosophy} aboutStory={aboutStory} quickInfo={quickInfo} careerVision={careerVision} />

        <SkillsSection />

        <ProjectsSection />

        <EducationSection />

        <ContactSection contactInfo={contactInfo} />

      </main>

      <Footer socialLinks={socialLinks} />

    </>

  )
}
