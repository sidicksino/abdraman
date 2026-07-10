"use client";

import React from "react";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechEcosystem from "@/components/sections/TechEcosystem";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Philosophy from "@/components/sections/Philosophy";
import Contact from "@/components/sections/Contact";
import CustomCursor from "@/components/effects/CustomCursor";

export default function Home() {
  return (
    <>
      {/* Desktop trailing custom cursor pointer */}
      <CustomCursor />

      {/* Global Header Nav panel */}
      <Navigation />

      {/* Page Body content structure */}
      <main className="flex-1 w-full bg-void">
        
        {/* Section 01: Hero landing */}
        <Hero />

        {/* Section 02: About Story Timeline */}
        <About />

        {/* Section 03: Tech Ecosystem visual layers */}
        <TechEcosystem />

        {/* Section 04: Selected Projects Showcase */}
        <Projects />

        {/* Section 05: Experience & Education Timeline */}
        <Experience />

        {/* Section 06: Core Engineering Philosophy */}
        <Philosophy />

        {/* Section 07: Footer Contact form */}
        <Contact />

      </main>

      {/* Global Footer element */}
      <Footer />
    </>
  );
}
