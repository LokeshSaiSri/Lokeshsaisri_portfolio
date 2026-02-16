"use client";

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, MotionValue } from 'framer-motion';
import { PROJECTS } from '@/lib/data';

const TimelineNode = ({ isActive, icon: Icon, color }: { isActive: MotionValue<boolean>, icon: React.ElementType, color: string }) => {
    const [active, setActive] = useState(false);

    useEffect(() => isActive.on("change", (v) => setActive(v)), [isActive]);

    const colorClasses = {
        cobalt: "bg-cobalt border-cobalt text-white",
        white: "bg-stark border-stark text-offblack",
        ochre: "bg-ochre border-ochre text-white"
    };

    return (
        <motion.div
            animate={{
                scale: active ? 1 : 0.8,
                opacity: active ? 1 : 0.2
            }}
            className={`absolute left-0 md:left-1/2 -translate-x-1/2 z-20 w-12 h-12 md:w-16 md:h-16 rounded-full border-4 flex items-center justify-center shadow-lg transition-colors duration-500 ${active ? colorClasses[color as keyof typeof colorClasses] : "bg-offblack border-stark/20 text-stark/20"}`}
        >
            <Icon className="w-5 h-5 md:w-8 md:h-8" />
            {active && (
                <motion.div
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: 0, scale: 2 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className={`absolute inset-0 rounded-full border-2 ${color === 'cobalt' ? 'border-cobalt' : color === 'ochre' ? 'border-ochre' : 'border-white'}`}
                />
            )}
        </motion.div>
    );
};

const TimelineContent = ({ isActive, title, desc, align }: { isActive: MotionValue<boolean>, title: string, desc: string, align: 'left' | 'right' }) => {
    const [active, setActive] = useState(false);
    useEffect(() => isActive.on("change", (v) => setActive(v)), [isActive]);

    return (
        <div className={`absolute pl-20 md:pl-0 top-1/2 -translate-y-1/2 w-[calc(100%-4rem)] md:w-[35%] ${align === 'left' ? 'md:right-1/2 md:pr-24 md:text-right' : 'md:left-1/2 md:pl-24 md:text-left'}`}>
            <AnimatePresence>
                {active && (
                    <motion.div
                        initial={{ opacity: 0, x: align === 'left' ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                        <div className="font-mono text-xs mb-1 opacity-50 uppercase tracking-widest">Processing Node</div>
                        <h3 className="text-xl md:text-3xl font-bold mb-2 uppercase">{title}</h3>
                        <p className="text-sm md:text-base opacity-70 font-light leading-relaxed">{desc}</p>

                        <div className="mt-2 flex gap-1 justify-start md:justify-end">
                            {[1, 2, 3].map(i => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 + (i * 0.1) }}
                                    className="w-1 h-1 bg-current rounded-full"
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const FeatureStory = ({ activeProject }: { activeProject: typeof PROJECTS[0] }) => {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 0.9], ["0%", "100%"]);

    // Stages activation thresholds
    const isStage1Active = useTransform(scrollYProgress, (v) => v > 0.15);
    const isStage2Active = useTransform(scrollYProgress, (v) => v > 0.45);
    const isStage3Active = useTransform(scrollYProgress, (v) => v > 0.75);

    const Stage1Icon = activeProject.details.stages[0].icon;
    const Stage2Icon = activeProject.details.stages[1].icon;
    const Stage3Icon = activeProject.details.stages[2].icon;

    return (
        <section id="feature-story" ref={targetRef} className="h-[300vh] relative bg-offblack text-stark overflow-visible">
            {/* Background noise texture */}
            <div className="absolute inset-0 opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

            <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center p-6 md:p-12">

                {/* Project Header - Fixed at top */}
                <div className="absolute top-12 left-0 w-full px-12 flex justify-between items-end border-b border-stark/10 pb-6 z-20">
                    <div>
                        <span className="text-cobalt font-bold text-xs tracking-widest block mb-2">PROJECT DECRYPTION</span>
                        <AnimatePresence mode="wait">
                            <motion.h2
                                key={activeProject.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="text-3xl md:text-5xl font-black tracking-tighter uppercase"
                            >
                                {activeProject.title}
                            </motion.h2>
                        </AnimatePresence>
                    </div>
                    <div className="hidden md:block text-right">
                        <div className="text-xs font-mono text-stark/50">STATUS</div>
                        <div className="text-ochre font-bold tracking-widest">{activeProject.details.status}</div>
                    </div>
                </div>

                {/* The Pipeline Visual */}
                <div className="relative w-full max-w-5xl h-[60vh] flex items-center justify-center">

                    {/* Central Line Background */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-stark/10 md:-translate-x-1/2 rounded-full" />

                    {/* Active Line Fill */}
                    <motion.div
                        style={{ height: lineHeight }}
                        className="absolute left-8 md:left-1/2 top-0 w-1 bg-gradient-to-b from-cobalt via-cobalt to-ochre md:-translate-x-1/2 rounded-full shadow-[0_0_20px_rgba(46,91,255,0.6)] z-10 origin-top"
                    />

                    {/* STAGE 1 */}
                    <div className="absolute top-[15%] left-8 md:left-1/2 w-full md:-translate-x-1/2 flex items-center md:justify-center z-30">
                        <TimelineNode isActive={isStage1Active} icon={Stage1Icon} color="cobalt" />
                        <TimelineContent
                            isActive={isStage1Active}
                            title={activeProject.details.stages[0].title}
                            desc={activeProject.details.stages[0].desc}
                            align="right"
                        />
                    </div>

                    {/* STAGE 2 */}
                    <div className="absolute top-[50%] left-8 md:left-1/2 w-full md:-translate-x-1/2 flex items-center md:justify-center z-30">
                        <TimelineNode isActive={isStage2Active} icon={Stage2Icon} color="white" />
                        <TimelineContent
                            isActive={isStage2Active}
                            title={activeProject.details.stages[1].title}
                            desc={activeProject.details.stages[1].desc}
                            align="left"
                        />
                    </div>

                    {/* STAGE 3 */}
                    <div className="absolute top-[85%] left-8 md:left-1/2 w-full md:-translate-x-1/2 flex items-center md:justify-center z-30">
                        <TimelineNode isActive={isStage3Active} icon={Stage3Icon} color="ochre" />
                        <TimelineContent
                            isActive={isStage3Active}
                            title={activeProject.details.stages[2].title}
                            desc={activeProject.details.stages[2].desc}
                            align="right"
                        />
                    </div>

                </div>

            </div>
        </section>
    );
};

export default FeatureStory;
