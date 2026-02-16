import {
    FileText,
    Cpu,
    FileCheck,
    MapPin,
    GitMerge,
    Smartphone,
    Wifi,
    BrainCircuit,
    LayoutDashboard,
    Thermometer,
    Radio,
    Database,
    FileCode
} from 'lucide-react';

export const PROJECTS = [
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
