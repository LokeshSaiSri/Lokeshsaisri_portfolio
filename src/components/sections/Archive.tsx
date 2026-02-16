"use client";

import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import BlueprintLine from '../ui/BlueprintLine';
import ProjectCard from '../ui/ProjectCard';
import { PROJECTS } from '@/lib/data';

const Archive = ({ activeId, onSelect }: { activeId: string, onSelect: (id: string) => void }) => {
    return (
        <section className="relative px-6 py-24 md:px-12 md:py-32 max-w-7xl mx-auto">
            <BlueprintLine direction="vertical" className="left-6 md:left-12 top-0" />
            <BlueprintLine direction="vertical" className="right-6 md:right-12 top-0" />

            <SectionHeader number="02" title="The Archive" />

            <div className="relative z-10">
                {PROJECTS.map((project, idx) => (
                    <ProjectCard
                        key={project.id}
                        index={project.id}
                        date={project.date}
                        title={project.title}
                        desc={project.desc}
                        tech={project.tech}
                        alignment={project.alignment as 'left' | 'right'}
                        isActive={activeId === project.id}
                        onClick={() => onSelect(project.id)}
                    />
                ))}
            </div>
        </section>
    );
};

export default Archive;
