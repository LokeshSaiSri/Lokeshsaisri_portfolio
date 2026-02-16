import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence, MotionValue } from 'framer-motion';
import { jsPDF } from "jspdf";
import { 
  Terminal, 
  Cpu, 
  Code, 
  BrainCircuit, 
  ArrowRight, 
  ArrowDown,
  Database, 
  Layers, 
  Box,
  Share2,
  FileCode,
  MousePointer2,
  Download,
  MapPin,
  Mail,
  Smartphone,
  Globe,
  Wifi,
  FileText,
  FileCheck,
  GitMerge,
  LayoutDashboard,
  Radio,
  Thermometer,
  Activity,
  Zap
} from 'lucide-react';

// --- Shared Components ---

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check for interactive elements
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.closest('[data-cursor="hover"]') ||
        window.getComputedStyle(target).cursor === 'pointer';
        
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block mix-blend-difference"
      style={{
        x: mousePosition.x,
        y: mousePosition.y,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div 
        className="rounded-full border border-white"
        animate={{
             width: isHovering ? 48 : 10,
             height: isHovering ? 48 : 10,
             backgroundColor: isHovering ? "rgba(255, 255, 255, 0)" : "rgba(255, 255, 255, 1)",
             borderWidth: isHovering ? "1px" : "0px",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </motion.div>
  );
};

const BlueprintLine = ({ direction = "horizontal", className = "" }: { direction?: "horizontal" | "vertical", className?: string }) => {
  return (
    <div className={`absolute bg-cobalt/20 ${direction === "horizontal" ? "h-px w-full" : "w-px h-full"} ${className}`} />
  );
};

const RegistrationMark = ({ className }: { className?: string }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" className={`absolute text-cobalt/40 ${className}`}>
    <path d="M0 10H20M10 0V20" stroke="currentColor" strokeWidth="1" />
    <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1" fill="none" />
  </svg>
);

const SectionHeader = ({ number, title }: { number: string, title: string }) => (
  <div className="flex items-center gap-4 mb-12 relative z-10">
    <span className="text-ochre font-bold text-lg tracking-widest">[{number}]</span>
    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase break-words">{title}</h2>
    <div className="h-px bg-offblack flex-grow ml-4 opacity-20"></div>
  </div>
);

// --- Data ---

const PROJECTS = [
  {
    id: "PRJ_01",
    title: "AI Document Generator",
    date: "Mar 2025 – Jun 2025",
    desc: "Developed an AI-based web app for document generation using NLP. Implemented user authentication, real-time output streaming, and responsive UI.",
    tech: ['React.js', 'NLP', 'Tailwind', 'Authentication'],
    alignment: 'left',
    details: {
        status: "COMPLETED",
        stages: [
            { title: "User Input", desc: "Raw Data/Prompt Injection", icon: FileText },
            { title: "NLP Engine", desc: "Context Extraction & Formatting", icon: Cpu },
            { title: "Generated Doc", desc: "Downloadable PDF/Word Output", icon: FileCheck }
        ]
    }
  },
  {
    id: "PRJ_02",
    title: "College Rides App",
    date: "Nov 2024 – Jan 2025",
    desc: "Built a React Native ride-sharing app with Node.js & Firebase. Features include real-time tracking, smooth communication, and intuitive UI/UX.",
    tech: ['React Native', 'Node.js', 'Firebase', 'Real-time'],
    alignment: 'right',
    details: {
        status: "COMPLETED",
        stages: [
            { title: "Ride Request", desc: "Geolocation & Destination Set", icon: MapPin },
            { title: "Route Algo", desc: "Clustering & Driver Matching", icon: GitMerge },
            { title: "Connection", desc: "Real-time Chat & Tracking", icon: Smartphone }
        ]
    }
  },
   {
    id: "PRJ_03",
    title: "Temp & Humidity Predictor",
    date: "Aug 2024 – Nov 2024",
    desc: "Created an ML model in Python to forecast weather metrics with 85% accuracy. Includes an interactive dashboard for real-time insights.",
    tech: ['Python', 'Scikit-learn', 'ML', 'Dashboard'],
    alignment: 'left',
    details: {
        status: "COMPLETED",
        stages: [
            { title: "Data Stream", desc: "Sensor/API Input Ingestion", icon: Wifi },
            { title: "Regression", desc: "Scikit-learn Model Inference", icon: BrainCircuit },
            { title: "Forecast", desc: "Visual Dashboard Rendering", icon: LayoutDashboard }
        ]
    }
  },
  {
    id: "PRJ_04",
    title: "Safety Mining Helmet (IoT)",
    date: "Jun 2023 – Oct 2023",
    desc: "Developed a smart helmet with IoT sensors for gas detection, temperature monitoring, and live location tracking for industrial safety.",
    tech: ['IoT', 'C++', 'Arduino', 'Sensors'],
    alignment: 'right',
    details: {
        status: "COMPLETED",
        stages: [
            { title: "Sensing", desc: "Gas & Temp Threshold Check", icon: Thermometer },
            { title: "Edge Logic", desc: "Arduino Micro-controller Process", icon: Cpu },
            { title: "Alert System", desc: "Live Location & Alarm Trigger", icon: Radio }
        ]
    }
  },
  {
    id: "PRJ_05",
    title: "Virtual CA & Legal Advisor",
    date: "Aug 2025 – Present",
    desc: "Developing an AI-powered advisor for tax and legal queries using Python, NLP, and Generative AI for automated analysis and recommendations.",
    tech: ['Python', 'GenAI', 'NLP', 'React'],
    alignment: 'left',
    details: {
        status: "IN DEVELOPMENT",
        stages: [
            { title: "Legal Query", desc: "Complex Scenario Input", icon: Database },
            { title: "NLP Analysis", desc: "Precedent Search & Decomp", icon: BrainCircuit },
            { title: "Advisory", desc: "Cited Legal Recommendation", icon: FileCode }
        ]
    }
  }
];

// --- Sections ---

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
          <motion.span style={{ x: textRightX }} className="text-stroke-cobalt relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-offblack to-offblack bg-cover block">SAI_SRI</motion.span>
          <motion.span 
            className="text-ochre absolute right-[10%] top-[10%] text-xl md:text-3xl font-mono hidden lg:block"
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

const SkillsSection = () => {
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
            ? 'border-cobalt shadow-[12px_12px_0px_0px_rgba(46,91,255,0.2)]' 
            : 'border-offblack shadow-[8px_8px_0px_0px_rgba(179,139,103,0.1)] hover:shadow-[12px_12px_0px_0px_rgba(179,139,103,0.4)] hover:border-ochre'}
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
                      <Activity className="w-3 h-3"/> 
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

// --- REDESIGNED FEATURE STORY ---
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
            <div className="absolute top-[15%] left-8 md:left-1/2 w-full md:-translate-x-1/2 flex items-center md:justify-center">
               <TimelineNode isActive={isStage1Active} icon={Stage1Icon} color="cobalt" />
               <TimelineContent 
                 isActive={isStage1Active} 
                 title={activeProject.details.stages[0].title}
                 desc={activeProject.details.stages[0].desc}
                 align="right"
               />
            </div>

             {/* STAGE 2 */}
            <div className="absolute top-[50%] left-8 md:left-1/2 w-full md:-translate-x-1/2 flex items-center md:justify-center">
               <TimelineNode isActive={isStage2Active} icon={Stage2Icon} color="white" />
               <TimelineContent 
                 isActive={isStage2Active} 
                 title={activeProject.details.stages[1].title}
                 desc={activeProject.details.stages[1].desc}
                 align="left"
               />
            </div>

             {/* STAGE 3 */}
            <div className="absolute top-[85%] left-8 md:left-1/2 w-full md:-translate-x-1/2 flex items-center md:justify-center">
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
                  {[1,2,3].map(i => (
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

const FreelanceBlueprint = () => {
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

const Footer = () => {
  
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
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-end relative z-10">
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
          <div className="bg-stark/5 border border-stark/10 p-8 w-full max-w-md backdrop-blur-sm relative">
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-cobalt" />
            <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-ochre" />
            
            <h4 className="font-mono text-ochre mb-4 text-sm">/// TRANSMISSION_REQUEST</h4>
            <p className="text-stark/80 mb-6 text-sm">
              Open to full-time opportunities and freelance contracts. 
              Let's build the future of intelligent web.
            </p>
            <a href="mailto:lokeshsaisriganapaneni@gmail.com" className="w-full bg-cobalt hover:bg-white hover:text-cobalt text-white py-4 font-bold tracking-widest uppercase transition-all duration-300 flex justify-center items-center gap-2 group" data-cursor="hover">
              Initiate Contact
              <MousePointer2 className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="mt-12 w-full flex justify-between items-end border-t border-stark/10 pt-4">
             <div className="text-[10px] text-stark/40 font-mono">
               EDUCATION:<br/>
               B.TECH CSE (CGPA 8.0)<br/>
               YBN UNIVERSITY
             </div>
             <div className="font-mono text-xs text-stark/30 text-right">
              © {new Date().getFullYear()} GANAPANENI LOKESH SAI SRI<br />
              ALL SYSTEMS NOMINAL
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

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

const App = () => {
  const [selectedProjectId, setSelectedProjectId] = useState("PRJ_05"); // Default to Virtual CA
  const activeProject = PROJECTS.find(p => p.id === selectedProjectId) || PROJECTS[4];

  return (
    <div className="font-mono antialiased bg-stark text-offblack min-h-screen selection:bg-cobalt selection:text-white cursor-none">
      <CustomCursor />
      <ProgressSidebar />
      <Hero />
      <SkillsSection />
      <Archive activeId={selectedProjectId} onSelect={setSelectedProjectId} />
      <FeatureStory activeProject={activeProject} />
      <FreelanceBlueprint />
      <Footer />
    </div>
  );
};

export default App;