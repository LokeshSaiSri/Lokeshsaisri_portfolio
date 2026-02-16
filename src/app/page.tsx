"use client";

import React, { useState } from 'react';
import Hero from "@/components/sections/Hero";
import Skills from "@/components/sections/Skills";
import Archive from "@/components/sections/Archive";
import FeatureStory from "@/components/sections/FeatureStory";
import Services from "@/components/sections/Services";
import Footer from "@/components/sections/Footer";
import { PROJECTS } from '@/lib/data';

export default function Home() {
  const [selectedProjectId, setSelectedProjectId] = useState("PRJ_05"); // Default to Virtual CA
  const activeProject = PROJECTS.find(p => p.id === selectedProjectId) || PROJECTS[4];

  return (
    <main>
      <Hero />
      <Skills />
      <Archive activeId={selectedProjectId} onSelect={setSelectedProjectId} />
      <FeatureStory activeProject={activeProject} />
      <Services />
      <Footer />
    </main>
  );
}
