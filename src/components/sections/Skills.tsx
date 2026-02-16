import React from 'react';
import { Terminal } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import SkillChip from '../ui/SkillChip';

const Skills = () => {
    return (
        <section className="relative px-6 py-24 md:px-12 max-w-7xl mx-auto border-b border-offblack/10 bg-white">
            <SectionHeader number="01" title="Neural Kernel" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-cobalt" />
                        Professional Summary
                    </h3>
                    <p className="text-offblack/70 leading-relaxed mb-6 text-sm md:text-base">
                        Aspiring Full Stack Developer with hands-on experience in AI-powered web applications, API integrations, and machine learning solutions.
                        Skilled in building scalable, user-friendly, and high-performance digital products.
                    </p>
                    <p className="text-offblack/70 leading-relaxed text-sm md:text-base">
                        Seeking to contribute to innovative projects while continuously learning from industry experts.
                    </p>

                    <div className="mt-8 p-6 bg-stark border-l-4 border-ochre relative overflow-hidden group">
                        <div className="absolute inset-0 bg-ochre/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                        <h4 className="font-bold text-sm mb-2 uppercase tracking-wider text-offblack/50 relative z-10">Core Focus</h4>
                        <p className="font-mono text-lg text-offblack relative z-10">
                            Web Development + Generative AI
                        </p>
                    </div>
                </div>

                <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-ochre mb-4 border-b border-ochre/20 pb-2">Languages & Frameworks</h4>
                        <div className="flex flex-wrap gap-2">
                            {["Python", "JavaScript", "Java", "React.js", "Next.js", "Node.js", "React Native", "HTML5/CSS3"].map((s, i) => (
                                <SkillChip key={s} label={s} index={i} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-ochre mb-4 border-b border-ochre/20 pb-2">AI & Intelligence</h4>
                        <div className="flex flex-wrap gap-2">
                            {["TensorFlow", "OpenCV", "NLP", "Generative AI", "Fine-tuning", "Scikit-learn"].map((s, i) => (
                                <SkillChip key={s} label={s} index={i + 8} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-ochre mb-4 border-b border-ochre/20 pb-2">Infrastructure</h4>
                        <div className="flex flex-wrap gap-2">
                            {["MongoDB", "MySQL", "AWS Basics", "Firebase", "RESTful APIs", "Git/GitHub"].map((s, i) => (
                                <SkillChip key={s} label={s} index={i + 14} />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-ochre mb-4 border-b border-ochre/20 pb-2">Design & Hardware</h4>
                        <div className="flex flex-wrap gap-2">
                            {["Figma", "Tailwind CSS", "IoT", "Arduino", "Video Editing"].map((s, i) => (
                                <SkillChip key={s} label={s} index={i + 20} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
