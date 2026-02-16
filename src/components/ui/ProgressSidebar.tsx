"use client";

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ProgressSidebar = () => {
    const { scrollYProgress } = useScroll();
    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div className="fixed right-0 top-0 w-12 md:w-16 h-screen z-50 hidden lg:flex flex-col items-center justify-center pointer-events-none">
            <div className="h-1/2 w-px bg-offblack/10 relative">
                <motion.div
                    style={{ scaleY, originY: 0 }}
                    className="absolute top-0 left-0 w-full bg-cobalt origin-top"
                />
            </div>
            <div className="mt-4 font-mono text-[10px] -rotate-90 text-offblack/40 tracking-widest whitespace-nowrap">
                SCROLL_Y
            </div>
        </div>
    );
};

export default ProgressSidebar;
