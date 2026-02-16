"use client";

import React from 'react';
import { motion } from 'framer-motion';

const SkillChip: React.FC<{ label: string; index: number }> = ({ label, index }) => (
    <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        data-cursor="hover"
        className="inline-block border border-offblack/20 px-3 py-1 text-xs md:text-sm text-offblack/80 font-mono hover:bg-cobalt hover:text-white hover:border-cobalt transition-colors duration-300 cursor-default bg-white"
    >
        {label}
    </motion.span>
);

export default SkillChip;
