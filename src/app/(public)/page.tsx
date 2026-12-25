"use client";

import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Specialties from "@/components/sections/specialties";
import Technologies from "@/components/sections/technologies";
import ProjectsSection from "@/components/sections/projects";
import Cta from "@/components/sections/cta";
import Process from "@/components/sections/process";
import TechnicalDifferentials from "@/components/sections/differentials";
import Contact from "@/components/sections/contact";

export default function Page() {
  return (
    <main className="flex-grow">
      <Hero />
      <About />
      <Specialties />
      <Technologies />
      <ProjectsSection />
      <Cta />
      <Process />
      <TechnicalDifferentials />
      <Contact />
    </main>
  );
}
