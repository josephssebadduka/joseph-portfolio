"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Bot, Sparkles, Minimize2, X } from 'lucide-react';

interface Message {
    id: string;
    type: 'bot' | 'user';
    text: string;
    timestamp: Date;
}

// ── Static data ───────────────────────────────────────────────────────────────

const experienceData = [
    {
        company: "GatePass",
        role: "Full Stack Software Engineer",
        period: "2026 – Present",
        aliases: ["gatepass", "school", "access control", "attendance", "current", "latest"],
        points: [
            "Contributing to GatePass, a school access control and attendance management solution with a mobile app and web platform.",
            "Developing QR-code-based student identification and automated attendance tracking.",
            "Implementing student check-in/check-out processes and automated SMS parent notifications.",
            "Building administrative dashboards for school attendance and access monitoring.",
            "Integrating frontend interfaces with backend services and REST APIs."
        ]
    },
    {
        company: "AfroBuy Uganda Limited",
        role: "Full Stack Software Developer",
        period: "2025 – May 2026",
        aliases: ["afrobuy", "wava muno", "pricing", "lead management", "crm"],
        points: [
            "Developed the Wava Muno Pricing & Lead Management System for AfroBuy Uganda Limited.",
            "Built customer management, sales tracking and lead generation features.",
            "Designed database structures for business and customer information.",
            "Integrated frontend interfaces with backend services and MySQL database.",
            "Participated in testing, debugging and deployment."
        ]
    },
    {
        company: "AttendPay / SmartAttend – UICT",
        role: "Software Engineer – Mobile & Backend Development",
        period: "Dec 2024 – Feb 2026",
        aliases: ["attendpay", "smartattend", "uict", "payroll", "spring boot", "react native"],
        points: [
            "Designed and developed a mobile-based automated attendance and payroll management system.",
            "Built backend RESTful APIs using Java Spring Boot.",
            "Developed mobile interfaces using React Native.",
            "Implemented JWT authentication and QR-code-based attendance verification.",
            "Worked on GPS-based location validation and payroll computation including PAYE and NSSF."
        ]
    },
    {
        company: "TATS Engineering Co. Ltd",
        role: "Network & IT Systems Engineering Intern",
        period: "5 Jan – 28 Sep 2023",
        aliases: ["tats", "data centre", "networking", "cctv", "internship"],
        points: [
            "Participated in constructing a Tier II Data Centre in Mbuya.",
            "Assisted with CCTV, biometric access control and fire alarm system installations.",
            "Gained practical exposure to data centre infrastructure and physical security systems."
        ]
    }
];

const projectData = [
    {
        title: "GatePass",
        aliases: ["gatepass", "school access", "qr attendance", "sms notification"],
        desc: "a school access control and attendance management solution using QR-code identification to track student check-ins/check-outs and send automated SMS parent notifications.",
        tech: "Web development, mobile app development, QR code integration, backend development, REST APIs",
        highlights: [
            "QR-code-based student identification and attendance tracking.",
            "Automated SMS notifications to parents on student arrival/departure.",
            "Centralised dashboards for school administrators.",
            "Access monitoring for students, teachers and visitors."
        ]
    },
    {
        title: "Wava Muno Pricing & Lead Management System",
        aliases: ["wava muno", "afrobuy", "pricing system", "lead management"],
        desc: "a business management platform for Wava Muno Water Company (AfroBuy Uganda Limited) to centralise product pricing, customer management and sales tracking.",
        tech: "JavaScript, React, MySQL, REST APIs, backend development",
        highlights: [
            "Product pricing management and lead tracking.",
            "Customer and sales management features.",
            "Database design for business and customer information.",
            "Frontend integration with backend services."
        ]
    },
    {
        title: "AttendPay / SmartAttend",
        aliases: ["attendpay", "smartattend", "attendance payroll", "uict project"],
        desc: "a mobile-based automated employee attendance and integrated payroll management system built for UICT.",
        tech: "Java, Spring Boot, React Native, MySQL, JWT, REST APIs, QR codes, GPS integration",
        highlights: [
            "QR-code attendance verification with GPS location validation.",
            "Backend REST APIs using Java Spring Boot.",
            "Mobile interfaces built in React Native.",
            "Payroll computation with PAYE and NSSF deductions."
        ]
    },
    {
        title: "Tier II Data Centre Infrastructure",
        aliases: ["data centre", "tats", "infrastructure", "cctv", "biometric"],
        desc: "participation in the construction of a Tier II Data Centre in Mbuya, covering CCTV, biometric access control, fire alarm systems and data centre infrastructure.",
        tech: "Networking, CCTV, access control, biometric systems, fire alarm systems, data centre infrastructure",
        highlights: [
            "CCTV surveillance infrastructure installation.",
            "Biometric identification and access control systems.",
            "Fire alarm installation, sensors and beam transceiver systems.",
            "Practical data centre and physical security engineering experience."
        ]
    }
];

const skillsData = {
    frontend: ["React.js", "React Native", "JavaScript (ES6+)", "HTML5/CSS3", "Bootstrap"],
    backend: ["Node.js", "Java", "Spring Boot", "Express.js", "RESTful APIs"],
    database: ["MySQL", "MongoDB", "Database Design"],
    tools: ["Git/GitHub", "JWT", "QR Code Integration", "GPS Integration", "Postman"]
};

const educationData = [
    {
        degree: "Diploma in Computer Science",
        school: "Uganda Institute of Information and Communications Technology (UICT)",
        year: "2024 – 2026"
    },
    {
        degree: "Uganda Advanced Certificate of Education (UACE)",
        school: "Masaja Secondary School",
        year: "2022 – 2023"
    },
    {
        degree: "Uganda Certificate of Education (UCE)",
        school: "Kakungulu High School",
        year: "2017 – 2020"
    },
    {
        degree: "Primary Leaving Examinations (PLE)",
        school: "St. Mary's Pride Way School",
        year: "2011 – 2016"
    }
];

// ── Unique ID generator ───────────────────────────────────────────────────────
let msgIdCounter = 0;
const nextMsgId = () => (++msgIdCounter).toString();

// ── Inline markdown renderer ──────────────────────────────────────────────────
function renderMarkdown(text: string) {
    const parts: React.ReactNode[] = [];
    const regex = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
    let lastIndex = 0;
    let key = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push(text.slice(lastIndex, match.index));
        }
        if (match[1] !== undefined) {
            parts.push(<strong key={key++} className="font-semibold text-white">{match[1]}</strong>);
        } else if (match[2] !== undefined) {
            parts.push(<em key={key++}>{match[2]}</em>);
        } else if (match[3] !== undefined) {
            parts.push(
                <a key={key++} href={match[4]} target="_blank" rel="noopener noreferrer"
                   className="text-violet-400 underline hover:text-violet-300">
                    {match[3]}
                </a>
            );
        }
        lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }
    return parts;
}

// ── Response generator ────────────────────────────────────────────────────────
function generateResponse(input: string): string {
    const lowerInput = input.toLowerCase();

    // Greetings
    if (lowerInput.match(/^(hi|hello|hey|greetings|howdy|sup|yo)[\s!?]*$/)) {
        return "Hello! Great to have you here. I can tell you about Joseph's projects, experience, tech stack or education. What would you like to know?";
    }

    // Identity
    if (lowerInput.includes('who are you') || lowerInput.includes('your name') || lowerInput.includes('about yourself') || lowerInput.includes('intro')) {
        return "I'm Joseph's AI Portfolio Assistant! I can help you explore his professional experience, technical skills, projects and education. Try asking: 'What is your tech stack?', 'Tell me about GatePass', or 'What is AttendPay?'";
    }

    // About
    if (lowerInput.includes('about') && (lowerInput.includes('joseph') || lowerInput.includes('you') || lowerInput.includes('yourself'))) {
        return "Joseph is a **Full-Stack & Mobile Developer** based in Uganda with 3+ years of experience building web and mobile applications. He works across the full stack — from Java Spring Boot backends and React Native mobile apps to JavaScript/React frontends — delivering practical software solutions.";
    }

    // Specific experience by company/alias
    for (const exp of experienceData) {
        if (exp.aliases.some(alias => lowerInput.includes(alias))) {
            return `At **${exp.company}** as *${exp.role}* (${exp.period}): ${exp.points.join(" ")}`;
        }
    }

    // Specific project by alias
    for (const proj of projectData) {
        if (proj.aliases.some(alias => lowerInput.includes(alias))) {
            return `**${proj.title}** is ${proj.desc} Built using: ${proj.tech}. Key highlights: ${proj.highlights.join(" | ")}`;
        }
    }

    // Broad experience/career
    if (lowerInput.includes('experience') || lowerInput.includes('history') || lowerInput.includes('career') || lowerInput.includes('work') || lowerInput.includes('job') || lowerInput.includes('background')) {
        return "Joseph has **3+ years** of software development experience. His roles: **Full Stack Software Engineer** at GatePass (2026–Present) → **Full Stack Software Developer** at AfroBuy Uganda Limited (2025–May 2026) → **Software Engineer** at AttendPay/SmartAttend – UICT (Dec 2024–Feb 2026) → **IT Systems Engineering Intern** at TATS Engineering Co. Ltd (Jan–Sep 2023).";
    }

    // Broad projects
    if (lowerInput.includes('project') || lowerInput.includes('built') || lowerInput.includes('portfolio') || lowerInput.includes('work sample')) {
        return "Joseph has worked on 4 key projects: 1) **GatePass** – school access control & attendance system, 2) **Wava Muno Pricing & Lead Management System** – business management platform for AfroBuy Uganda Limited, 3) **AttendPay / SmartAttend** – mobile attendance & payroll system for UICT, 4) **Tier II Data Centre Infrastructure** – IT infrastructure project at TATS Engineering. Which would you like to know more about?";
    }

    // Skills / tech stack
    if (lowerInput.includes('skill') || lowerInput.includes('tech') || lowerInput.includes('stack') || lowerInput.includes('language') || lowerInput.includes('framework') || lowerInput.includes('tool')) {
        return `Joseph's tech stack: **Frontend**: ${skillsData.frontend.join(', ')} | **Backend**: ${skillsData.backend.join(', ')} | **Database**: ${skillsData.database.join(', ')} | **Tools**: ${skillsData.tools.join(', ')}`;
    }

    // Specific skills
    if (lowerInput.includes('react native') || lowerInput.includes('mobile')) return "Joseph builds mobile applications using **React Native**, including the AttendPay/SmartAttend attendance and payroll app developed for UICT.";
    if (lowerInput.includes('react')) return "Joseph builds web interfaces using **React.js**, including the Wava Muno pricing platform and GatePass web dashboard.";
    if (lowerInput.includes('java') || lowerInput.includes('spring boot')) return "Joseph developed backend services and RESTful APIs using **Java Spring Boot** for the AttendPay/SmartAttend system.";
    if (lowerInput.includes('mysql') || lowerInput.includes('database')) return "Joseph designs relational databases using **MySQL**, used in both the AttendPay system and the Wava Muno pricing platform.";
    if (lowerInput.includes('node') || lowerInput.includes('express')) return "Joseph builds REST APIs with **Node.js** and **Express.js** for backend services.";
    if (lowerInput.includes('qr') || lowerInput.includes('qr code')) return "Joseph has implemented **QR code integration** in both GatePass (student identification) and AttendPay (attendance verification).";
    if (lowerInput.includes('jwt')) return "Joseph implemented **JWT authentication** in the AttendPay/SmartAttend system to secure API access.";
    if (lowerInput.includes('gps')) return "Joseph integrated **GPS-based location validation** in AttendPay/SmartAttend to verify employee attendance location.";

    // Education
    if (lowerInput.includes('education') || lowerInput.includes('degree') || lowerInput.includes('diploma') || lowerInput.includes('school') || lowerInput.includes('university') || lowerInput.includes('study') || lowerInput.includes('qualification') || lowerInput.includes('uict')) {
        const eduList = educationData.map(e => `**${e.degree}** from ${e.school} (${e.year})`).join(' | ');
        return `Joseph's education: ${eduList}.`;
    }

    // Contact / hire
    if (lowerInput.includes('contact') || lowerInput.includes('email') || lowerInput.includes('hire') || lowerInput.includes('reach') || lowerInput.includes('available')) {
        return "Joseph is open to new opportunities! Reach him at **josephssebadduka68@gmail.com**, via the Contact section on this portfolio, or connect on LinkedIn: linkedin.com/in/ssebadduka-joseph-900b4b358";
    }

    // CV / resume
    if (lowerInput.includes('resume') || lowerInput.includes('cv') || lowerInput.includes('download')) {
        return "You can download Joseph's latest CV from the Download CV button in the hero section of this portfolio.";
    }

    // Social links
    if (lowerInput.includes('github') || lowerInput.includes('linkedin') || lowerInput.includes('social') || lowerInput.includes('profile')) {
        return "Find Joseph online: **GitHub** \u2192 github.com/josephssebadduka | **LinkedIn** \u2192 linkedin.com/in/ssebadduka-joseph-900b4b358";
    }

    // Why hire
    if (lowerInput.includes('why hire') || lowerInput.includes('strength') || lowerInput.includes('best at') || lowerInput.includes('why you')) {
        return "You should hire Joseph because he delivers practical, working software. He builds across the full stack — mobile apps, backend APIs, web interfaces and database design — and applies his skills to real operational problems like attendance tracking, payroll, access control and business management.";
    }

    // Default
    return "I'm still learning! Try asking about 'Experience', 'Projects', 'Tech Stack', 'Education', or something specific like 'Tell me about GatePass' or 'What is AttendPay?'";
}

// ── Component ──────────────────────────────────────────────────────────────────

const PortfolioAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showGreeting, setShowGreeting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowGreeting(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const openChat = () => {
        setIsOpen(true);
        setShowGreeting(false);
    };

    const [messages, setMessages] = useState<Message[]>([
        {
            id: nextMsgId(),
            type: 'bot',
            text: "Hi there! I'm Joseph's AI Assistant. Ask me anything about his experience, tech stack, projects, or how to get in touch!",
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
        };
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, isOpen]);

    const sendMessage = (text: string) => {
        if (!text.trim() || isTyping) return;

        setMessages(prev => [...prev, {
            id: nextMsgId(),
            type: 'user',
            text,
            timestamp: new Date()
        }]);
        setIsTyping(true);

        typingTimerRef.current = setTimeout(() => {
            setMessages(prev => [...prev, {
                id: nextMsgId(),
                type: 'bot',
                text: generateResponse(text),
                timestamp: new Date()
            }]);
            setIsTyping(false);
            typingTimerRef.current = null;
        }, 1000);
    };

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        sendMessage(inputValue);
        setInputValue('');
    };

    const quickAsks = ["Experience", "Projects", "Skills", "Education", "Contact"];

    return (
        <>
            {/* Greeting Bubble */}
            <AnimatePresence>
                {!isOpen && showGreeting && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed bottom-24 right-6 z-50 max-w-[280px]"
                    >
                        <div className="bg-slate-800 text-slate-200 px-4 py-3 rounded-2xl rounded-br-sm shadow-xl border border-slate-700/50 flex items-start gap-3 relative before:content-[''] before:absolute before:bottom-[-6px] before:right-6 before:w-3 before:h-3 before:bg-slate-800 before:border-r before:border-b before:border-slate-700/50 before:rotate-45">
                            <div className="flex-1">
                                <p className="text-sm font-medium">👋 Hi there! I can help you explore my projects and experience.</p>
                            </div>
                            <button
                                onClick={() => setShowGreeting(false)}
                                className="p-1 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.button
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => openChat()}
                className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all duration-300 ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'bg-violet-600 text-white'
                    }`}
            >
                <MessageSquare className="w-6 h-6" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="fixed bottom-6 right-6 w-[90vw] md:w-[380px] h-[600px] max-h-[85vh] bg-slate-900 border border-slate-700/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 backdrop-blur-xl"
                        style={{ boxShadow: '0 0 50px -12px rgba(0,0,0,0.5)' }}
                    >
                        <div className="p-4 border-b border-slate-700/50 bg-slate-800/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center relative">
                                    <Bot className="w-6 h-6 text-white" />
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-100">Assistant</h3>
                                    <p className="text-xs text-violet-400 flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" /> Online
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white"
                            >
                                <Minimize2 className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id}
                                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl shadow-sm ${msg.type === 'user'
                                            ? 'bg-violet-600 text-white rounded-tr-sm'
                                            : 'bg-slate-800 text-slate-200 border border-slate-700/50 rounded-tl-sm'
                                            }`}
                                    >
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                            {msg.type === 'bot' ? renderMarkdown(msg.text) : msg.text}
                                        </p>
                                        <span className="text-[10px] opacity-50 mt-1 block px-1">
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-800 border border-slate-700/50 p-3 rounded-2xl rounded-tl-sm flex gap-2 items-center">
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce delay-75"></span>
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce delay-150"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {messages.length < 4 && !isTyping && (
                            <div className="px-4 pb-2">
                                <p className="text-xs text-slate-500 mb-2 pl-1">Suggested topics:</p>
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                                    {quickAsks.map(qa => (
                                        <button
                                            key={qa}
                                            onClick={() => sendMessage(qa)}
                                            className="whitespace-nowrap px-3 py-1.5 bg-slate-800/50 border border-slate-700 hover:border-violet-500/50 hover:bg-violet-500/10 rounded-full text-xs text-slate-300 transition-colors"
                                        >
                                            {qa}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-700/50 bg-slate-800/30">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Ask me anything..."
                                    className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-violet-500/50 transition-colors placeholder:text-slate-600"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isTyping}
                                    className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-colors shadow-lg shadow-violet-600/20"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PortfolioAssistant;
