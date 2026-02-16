"use client";

import React, { useState } from 'react';
import { Mail, Smartphone, MapPin, Share2, Download, MousePointer2 } from 'lucide-react';
import { jsPDF } from "jspdf";
import ContactModal from '../ui/ContactModal';

const Footer = () => {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);

    const handleDownloadResume = () => {
        const doc = new jsPDF();
        const lineHeight = 7;
        let cursorY = 20;

        // Helper for adding text
        const addText = (text: string, x: number, size: number = 10, isBold: boolean = false) => {
            doc.setFontSize(size);
            doc.setFont("helvetica", isBold ? "bold" : "normal");

            // Handle multiline
            const splitText = doc.splitTextToSize(text, 180);
            doc.text(splitText, x, cursorY);
            cursorY += (splitText.length * lineHeight);
        };

        // Header
        addText("GANAPANENI LOKESH SAI SRI", 105, 18, true);
        doc.text("GANAPANENI LOKESH SAI SRI", 105, cursorY - lineHeight, { align: "center" });
        cursorY = 30;

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        const contactInfo = "lokeshsaisriganapaneni@gmail.com | +91 92901 0001 | Hyderabad, India";
        doc.text(contactInfo, 105, cursorY, { align: "center" });
        cursorY += 15;

        // Summary
        addText("PROFESSIONAL SUMMARY", 15, 12, true);
        cursorY -= 2;
        doc.setLineWidth(0.5);
        doc.line(15, cursorY, 195, cursorY);
        cursorY += 5;
        addText("Aspiring Full Stack Developer with hands-on experience in AI-powered web applications, API integrations, and machine learning solutions. Skilled in React.js, Next.js, Node.js, Python, and MongoDB. Passionate about building scalable, user-friendly, and high-performance digital products.", 15, 10);
        cursorY += 5;

        // Skills
        addText("TECHNICAL SKILLS", 15, 12, true);
        cursorY -= 2;
        doc.line(15, cursorY, 195, cursorY);
        cursorY += 5;
        addText("• Languages: Python, JavaScript, Java, HTML5, CSS3, React.js, React Native, Node.js, Next.js", 15);
        addText("• AI & ML: TensorFlow, OpenCV, NLP, Generative AI, Model Fine-tuning", 15);
        addText("• Databases: MongoDB, MySQL", 15);
        addText("• Tools: Git, GitHub, AWS, Firebase, Figma, Tailwind CSS", 15);
        cursorY += 5;

        // Projects
        addText("KEY PROJECTS", 15, 12, true);
        cursorY -= 2;
        doc.line(15, cursorY, 195, cursorY);
        cursorY += 5;

        const projects = [
            { name: "AI Document Generator", date: "(Mar 2025 - Jun 2025)", desc: "Developed an AI-based web app for document generation using NLP; added user authentication, real-time output, and responsive UI." },
            { name: "College Rides App", date: "(Nov 2024 - Jan 2025)", desc: "Built a React Native ride-sharing app with Node.js & Firebase for real-time tracking, smooth communication, and intuitive UI/UX." },
            { name: "Temperature & Humidity Predictor", date: "(Aug 2024 - Nov 2024)", desc: "Created an ML model in Python to forecast weather metrics with an interactive dashboard for real-time insights (85% accuracy)." },
            { name: "Virtual CA & Legal Advisor", date: "(Aug 2025 - Present)", desc: "Developing an AI-powered advisor for tax and legal queries using Python, NLP, and Generative AI." },
            { name: "Event Management Website", date: "(Aug 2025 - Present)", desc: "Built a responsive business website with event listings, booking forms, and CMS integration." }
        ];

        projects.forEach(p => {
            addText(`• ${p.name} ${p.date}`, 15, 10, true);
            addText(p.desc, 15, 10);
            cursorY += 2;
        });

        // Education
        if (cursorY > 250) { doc.addPage(); cursorY = 20; }
        addText("EDUCATION", 15, 12, true);
        cursorY -= 2;
        doc.line(15, cursorY, 195, cursorY);
        cursorY += 5;
        addText("B.Tech in Computer Science and Engineering", 15, 10, true);
        addText("The YBN University | 2021 – 2025 | CGPA: 8.0/10", 15);
        cursorY += 3;
        addText("Senior Secondary (XII), CBSE – Science", 15, 10, true);
        addText("Viva The School, Guntur | 2021 | 81%", 15);

        // Achievements
        cursorY += 5;
        addText("ACHIEVEMENTS", 15, 12, true);
        cursorY -= 2;
        doc.line(15, cursorY, 195, cursorY);
        cursorY += 5;
        addText("• NCC 'B' Certificate Holder – Discipline and leadership through national cadet training.", 15);
        addText("• National-Level Table Tennis Player.", 15);
        addText("• Developed 7+ full-stack and AI-based projects.", 15);

        doc.save("Lokesh_Sai_Sri_Resume.pdf");
    };

    return (
        <footer className="bg-offblack text-stark px-6 py-24 md:px-12 relative overflow-hidden border-t-4 border-ochre">

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-end relative z-50">
                <div>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none">
                        READY TO<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cobalt to-white">DEPLOY?</span>
                    </h2>

                    <div className="space-y-4 mb-12 font-mono text-sm md:text-base">
                        <a href="mailto:lokeshsaisriganapaneni@gmail.com" className="flex items-center gap-3 hover:text-ochre transition-colors" data-cursor="hover">
                            <Mail className="w-5 h-5 text-cobalt" />
                            lokeshsaisriganapaneni@gmail.com
                        </a>
                        <div className="flex items-center gap-3">
                            <Smartphone className="w-5 h-5 text-cobalt" />
                            +91 92901 0001
                        </div>
                        <div className="flex items-center gap-3 text-stark/60">
                            <MapPin className="w-5 h-5 text-ochre" />
                            Hyderabad, India
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <a
                            href="https://www.linkedin.com/in/ganapaneni-lokeshsaisri-60b6bb30a"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-stark/60 hover:text-ochre transition-colors font-mono uppercase text-xs tracking-widest border border-stark/20 px-4 py-2 hover:border-ochre"
                            data-cursor="hover"
                        >
                            <Share2 className="w-4 h-4" /> LinkedIn
                        </a>
                        <button
                            onClick={handleDownloadResume}
                            className="flex items-center gap-2 text-stark/60 hover:text-ochre transition-colors font-mono uppercase text-xs tracking-widest border border-stark/20 px-4 py-2 hover:border-ochre"
                            data-cursor="hover"
                        >
                            <Download className="w-4 h-4" /> Download CV
                        </button>
                    </div>
                </div>

                <div className="flex flex-col items-start md:items-end w-full">
                    <div className="bg-stark/5 border border-stark/10 p-8 w-full max-w-md backdrop-blur-sm relative z-50">
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-cobalt" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-ochre" />

                        <h4 className="font-mono text-ochre mb-4 text-sm">/// TRANSMISSION_REQUEST</h4>
                        <p className="text-stark/80 mb-6 text-sm">
                            Open to full-time opportunities and freelance contracts.
                            Let's build the future of intelligent web.
                        </p>
                        <button
                            onClick={() => setIsContactModalOpen(true)}
                            className="relative z-50 w-full bg-cobalt hover:bg-white hover:text-cobalt text-white py-4 font-bold tracking-widest uppercase transition-all duration-300 flex justify-center items-center gap-2 group cursor-pointer"
                            data-cursor="hover"
                        >
                            Initiate Contact
                            <MousePointer2 className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="mt-12 w-full flex justify-between items-end border-t border-stark/10 pt-4">
                        <div className="text-[10px] text-stark/40 font-mono">
                            EDUCATION:<br />
                            B.TECH CSE (CGPA 8.0)<br />
                            YBN UNIVERSITY
                        </div>
                        <div className="font-mono text-xs text-stark/30 text-right">
                            © {new Date().getFullYear()} GANAPANENI LOKESH SAI SRI<br />
                            ALL SYSTEMS NOMINAL
                        </div>
                    </div>
                </div>
            </div>

            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
        </footer>
    );
};

export default Footer;
