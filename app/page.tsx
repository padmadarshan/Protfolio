import { Navbar } from "@/components/navigation/Navbar";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { SignalPath } from "@/components/animations/SignalPath";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { SectionConnector } from "@/components/animations/SectionConnector";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Certificates } from "@/components/sections/Certificates";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Hobbies } from "@/components/sections/Hobbies";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-ivory">
      <ScrollProgress />
      <CustomCursor />
      <SignalPath />
      <Navbar />

      {/* Exactly seven main content sections linked by Architecture Signal Transitions */}
      <About />
      <SectionConnector variant="about-education" />
      <Education />
      <SectionConnector variant="education-certificates" />
      <Certificates />
      <SectionConnector variant="certificates-projects" />
      <Projects />
      <SectionConnector variant="projects-skills" />
      <Skills />
      <SectionConnector variant="skills-hobbies" />
      <Hobbies />
      <SectionConnector variant="hobbies-contact" />
      <Contact />
    </main>
  );
}
