"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, BrainCircuit, Smartphone } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';

interface ServiceItemProps {
    title: string;
    icon: React.ElementType;
    specs: string[];
}

const ServiceItem: React.FC<ServiceItemProps> = ({ title, icon: Icon, specs }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        data-cursor="hover"
        className="border border-offblack/10 hover:border-cobalt transition-all duration-300 p-8 flex flex-col h-full bg-white group hover:shadow-[0_10px_40px_-10px_rgba(46,91,255,0.15)] relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Icon className="w-24 h-24 rotate-12" />
        </div>

        <div className="flex justify-between items-start mb-8 relative z-10">
            <div className="p-3 bg-stark border border-offblack/10 group-hover:bg-cobalt group-hover:text-white transition-colors">
                <Icon className="w-6 h-6" />
            </div>
        </div>

        <h3 className="text-xl font-bold mb-6 font-mono uppercase relative z-10">{title}</h3>

        <div className="space-y-3 mt-auto relative z-10">
            {specs.map((spec, i) => (
                <div key={i} className="flex items-center text-sm text-offblack/70 border-b border-offblack/5 pb-2">
                    <span className="w-1.5 h-1.5 bg-ochre mr-3 rounded-full"></span>
                    {spec}
                </div>
            ))}
        </div>
    </motion.div>
);

const Services = () => {
    return (
        <section className="px-6 py-24 md:px-12 md:py-32 max-w-7xl mx-auto bg-stark relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            <SectionHeader number="04" title="Capabilities" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                <ServiceItem
                    title="Full Stack Engineering"
                    icon={Globe}
                    specs={["React.js & Next.js Architecture", "Node.js Backend Systems", "RESTful API Integration", "MongoDB/SQL Databases"]}
                />
                <ServiceItem
                    title="AI & Machine Learning"
                    icon={BrainCircuit}
                    specs={["Custom Model Fine-Tuning", "NLP & Document Analysis", "Predictive Analytics (Scikit-learn)", "Computer Vision (OpenCV)"]}
                />
                <ServiceItem
                    title="Mobile & IoT"
                    icon={Smartphone}
                    specs={["React Native Cross-Platform Apps", "Real-time Firebase Sync", "Hardware Sensor Integration", "Smart Device Dashboards"]}
                />
            </div>
        </section>
    );
};

export default Services;
