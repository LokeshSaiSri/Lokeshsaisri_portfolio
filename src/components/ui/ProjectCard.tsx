"use client";

import React, { useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Code, Activity, ArrowDown } from 'lucide-react';

interface ProjectCardProps {
    title: string;
    desc: string;
    tech: string[];
    index: string;
    date: string;
    alignment: 'left' | 'right';
    isActive: boolean;
    onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    desc,
    tech,
    index,
    date,
    alignment,
    isActive,
    onClick
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-100px" });

    const handleScrollToDeepDive = (e: React.MouseEvent) => {
        e.stopPropagation();
        const element = document.getElementById('feature-story');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div ref={ref} className={`relative flex ${alignment === 'left' ? 'justify-start' : 'justify-end'} mb-32 md:mb-48`}>
            {/* Connecting Line Animation */}
            <svg className={`absolute top-1/2 ${alignment === 'left' ? 'left-1/2 -translate-x-1/2' : 'right-1/2 translate-x-1/2'} w-full md:w-1/2 h-px overflow-visible hidden md:block pointer-events-none`}>
                <motion.line
                    x1={alignment === 'left' ? "100%" : "0%"}
                    y1="0"
                    x2={alignment === 'left' ? "0%" : "100%"}
                    y2="0"
                    stroke="#B38B67"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />
            </svg>

            <motion.div
                onClick={onClick}
                initial={{ opacity: 0, x: alignment === 'left' ? -50 : 50 }}
                animate={isInView ? { opacity: isActive ? 1 : 0.6, x: 0 } : { opacity: 0, x: alignment === 'left' ? -50 : 50 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                data-cursor="hover"
                className={`w-full md:w-2/3 lg:w-1/2 bg-white border p-6 md:p-10 relative cursor-pointer transition-all duration-300
          ${isActive
                        ? 'border-cobalt shadow-[12px_12px_0px_rgba(46,91,255,0.2)]'
                        : 'border-offblack shadow-[8px_8px_0px_rgba(179,139,103,0.1)] hover:shadow-[12px_12px_0px_rgba(179,139,103,0.4)] hover:border-ochre'}
        `}
            >
                <div className={`absolute -top-3 -left-3 text-white text-xs font-bold px-2 py-1 transition-colors ${isActive ? 'bg-cobalt' : 'bg-ochre'}`}>
                    {index}
                </div>
                <div className="absolute top-6 right-6 text-xs font-mono text-offblack/40 border border-offblack/10 px-2 py-1">
                    {date}
                </div>

                <div className="flex flex-wrap gap-2 mb-6 mt-4">
                    {tech.map((t, i) => (
                        <span key={i} className="text-[10px] uppercase border border-offblack/20 px-2 py-0.5 text-offblack/60 bg-stark">
                            {t}
                        </span>
                    ))}
                </div>

                <h3 className={`text-2xl md:text-3xl font-bold mb-4 transition-colors ${isActive ? 'text-cobalt' : 'group-hover:text-cobalt'}`}>
                    {title}
                </h3>
                <p className="text-offblack/70 leading-relaxed font-light text-sm md:text-base border-l border-offblack/10 pl-4">
                    {desc}
                </p>

                <div className="mt-6 flex flex-col gap-2">
                    <div className="flex items-center text-xs font-bold tracking-widest uppercase text-offblack/40 gap-2">
                        {isActive ? (
                            <span className="text-cobalt flex items-center gap-1">
                                <Activity className="w-3 h-3" />
                                Target Locked
                            </span>
                        ) : (
                            <span className="group-hover:text-ochre transition-colors duration-300">Initialize Sequence</span>
                        )}
                        <div className={`h-px flex-grow transition-colors duration-500 ${isActive ? 'bg-cobalt' : 'bg-offblack/20'}`}></div>
                    </div>

                    <AnimatePresence>
                        {isActive && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: 'auto' }}
                                exit={{ opacity: 0, y: -10, height: 0 }}
                                className="text-cobalt"
                            >
                                <div
                                    className="bg-cobalt/5 border-l-2 border-cobalt p-3 mt-2 flex items-center justify-between group hover:bg-cobalt/10 transition-colors"
                                    onClick={handleScrollToDeepDive}
                                    data-cursor="hover"
                                >
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-bold tracking-widest">DATA DECRYPTED</span>
                                        <span className="text-xs font-mono">View Deep Dive Analysis Below</span>
                                    </div>
                                    <ArrowDown className="w-4 h-4 animate-bounce" />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Technical Deco */}
                <div className="absolute bottom-2 right-2 opacity-10">
                    <Code className="w-12 h-12" />
                </div>
            </motion.div>
        </div>
    );
};

export default ProjectCard;
