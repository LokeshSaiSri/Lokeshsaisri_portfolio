"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import RegistrationMark from '../ui/RegistrationMark';

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    // Parallax Text Effects
    const textLeftX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
    const textRightX = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

    // Skill Ticker Items
    const skills = ["REACT.JS", "PYTHON", "TENSORFLOW", "NEXT.JS", "NODE.JS", "OPENCV", "MONGODB", "AWS", "IOT"];

    return (
        <section ref={containerRef} className="relative h-screen flex flex-col justify-center items-center overflow-hidden border-b border-offblack/10">
            <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-30" />

            {/* Decorative Marks */}
            <RegistrationMark className="top-8 left-8" />
            <RegistrationMark className="top-8 right-8" />
            <RegistrationMark className="bottom-24 left-8" />
            <RegistrationMark className="bottom-24 right-8" />

            <motion.div
                style={{ y, opacity, scale }}
                className="relative z-10 text-center px-4 w-full max-w-7xl"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center items-center gap-4 mb-8"
                >
                    <div className="inline-block border border-cobalt px-3 py-1 text-cobalt text-xs md:text-sm font-bold tracking-[0.2em] bg-cobalt/5 uppercase">
                        System_Initialized
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-xs font-mono text-offblack/50">
                        <MapPin className="w-3 h-3" /> HYDERABAD, INDIA
                    </div>
                </motion.div>

                <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-black tracking-tighter text-offblack mb-6 relative leading-[0.85] flex flex-col items-center">
                    <motion.span style={{ x: textLeftX }} className="relative z-10 riso-multiply mix-blend-multiply block">LOKESH</motion.span>
                    <motion.span style={{ x: textRightX }} className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-offblack to-offblack bg-cover block">SAI_SRI</motion.span>
                    <motion.span
                        className="text-ochre absolute right-[10%] top-[10%] text-xl md:text-3xl font-mono hidden lg:block tracking-widest"
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        .DEV
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-offblack/70 max-w-2xl mx-auto text-sm md:text-lg leading-relaxed font-light mb-12"
                >
                    <span className="text-cobalt font-bold">{`>>`}</span> ASPIRING FULL STACK ARCHITECT & AI ENGINEER
                    <br />
                    Building scalable, user-friendly digital products with <span className="font-medium text-offblack">React, Python, & Generative AI</span>.
                </motion.p>

                {/* Marquee Ticker */}
                <div className="w-full overflow-hidden border-y border-offblack/10 py-3 bg-white/50 backdrop-blur-sm">
                    <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                        className="flex gap-12 whitespace-nowrap"
                    >
                        {[...skills, ...skills, ...skills].map((skill, i) => (
                            <span key={i} className="text-sm font-bold tracking-widest text-offblack/40 flex items-center gap-4">
                                {skill} <span className="w-1 h-1 bg-ochre rounded-full" />
                            </span>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <motion.div
                    animate={{ height: [0, 48, 0], y: [0, 0, 48] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-px bg-ochre"
                />
                <span className="text-[10px] tracking-widest text-ochre uppercase">Scroll to Execute</span>
            </div>
        </section>
    );
};

export default Hero;
