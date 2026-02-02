import React from "react";
import Hero from "@/components/HeroWindow";
import Skills from "@/components/SkillsWindow";
import ProjectsWindow from "@/components/ProjectsWindow";
import ContactWindow from "@/components/ContactWindow";

export default function Home() {
  return (
    <div className="min-h-screen w-full max-w-4xl mx-auto px-4 py-8 font-mono text-[#ebdbb2]">
      <Hero />
      <Skills />
      <ProjectsWindow />
      <ContactWindow />
    </div>
  )
}
