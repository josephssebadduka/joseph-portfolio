"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Calendar, ChevronDown, ChevronUp } from "lucide-react";

const Experience = () => {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // First item expanded by default

    const toggleExpand = (index: number) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    const jobs = [
        {
            role: "Full Stack Software Engineer",
            company: "GatePass – School Access Control & Attendance Management System",
            period: "2026 – Present",
            tech: ["Web Development", "Mobile App Development", "QR Code Integration", "Backend Development", "Database Management", "REST APIs"],
            points: [
                "Contributing to the development of GatePass, a school management solution comprising a mobile application and web-based platform.",
                "Developing QR-code-based student identification and automated attendance tracking functionality.",
                "Implementing student check-in and check-out processes to record arrival and departure times.",
                "Working on automated SMS notifications to parents whenever students arrive at or leave school.",
                "Developing access monitoring functionality for students, teachers and visitors.",
                "Working on centralised attendance and access monitoring dashboards for head teachers and school administrators.",
                "Designing and managing database structures for student records, attendance logs and access information.",
                "Integrating frontend interfaces with backend services and APIs.",
                "Performing application testing, debugging and system optimisation.",
            ],
        },
        {
            role: "Full Stack Software Developer",
            company: "AfroBuy Uganda Limited (Project: Wava Muno Pricing & Lead Management System)",
            period: "2025 – May 2026",
            tech: ["JavaScript", "React", "Backend Development", "MySQL", "REST APIs", "Database Management"],
            points: [
                "Developing business management software solutions to support pricing operations and lead generation.",
                "Working on customer management and sales tracking functionality.",
                "Designing and managing database structures for business and customer information.",
                "Developing application features to streamline pricing and sales processes.",
                "Integrating frontend interfaces with backend services and database systems.",
                "Participating in software testing, debugging and deployment.",
                "Contributing to the development of digital solutions that improve business operations and sales management.",
            ],
        },
        {
            role: "Software Engineer – Mobile & Backend Development",
            company: "AttendPay / SmartAttend – UICT (University)",
            period: "Dec 2024 – Feb 2026",
            tech: ["Java", "Spring Boot", "React Native", "MySQL", "JWT", "REST APIs", "GPS Integration", "QR Codes"],
            points: [
                "Designed and developed a mobile-based automated attendance and integrated payroll management system.",
                "Developed backend services and RESTful APIs using Java Spring Boot.",
                "Built mobile application interfaces using React Native.",
                "Designed relational database structures using MySQL.",
                "Implemented authentication and authorisation using JWT.",
                "Developed QR-code-based attendance verification and GPS-based location validation.",
                "Worked on employee attendance tracking and payroll computation functionality.",
                "Conducted application testing, debugging and system integration.",
            ],
        },
        {
            role: "Network & IT Systems Engineering Intern",
            company: "TATS Engineering Co. Ltd",
            period: "5 Jan – 28 Sep 2023",
            tech: ["Networking", "CCTV", "Access Control", "Biometric Systems", "Fire Alarm Systems", "Data Centre Infrastructure"],
            points: [
                "Participated in technical activities during the construction of a Tier II Data Centre in Mbuya.",
                "Assisted with CCTV surveillance infrastructure installation.",
                "Participated in biometric identification and access control system installations.",
                "Assisted with automatic door systems and electronic access infrastructure.",
                "Participated in fire alarm system installation, sensors and beam transceiver installations.",
                "Assisted with camera piping, access-control power points and related infrastructure.",
                "Gained practical exposure to data centre infrastructure and physical security systems.",
            ],
        },
    ];

    return (
        <section id="experience" aria-label="Professional Experience" className="py-20 relative">
            <div className="container mx-auto px-4 md:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Professional Experience
                    </h2>
                    <div className="w-20 h-1 bg-violet-500 rounded-full"></div>
                </motion.div>

                <div className="relative border-l-2 border-slate-800 ml-4 md:ml-10 space-y-8">
                    {jobs.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-violet-500 z-10" />

                            <div
                                className="bg-slate-800/20 rounded-xl border border-slate-700/50 p-6 cursor-pointer hover:bg-slate-800/40 transition-colors"
                                onClick={() => toggleExpand(index)}
                            >
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-100">
                                            {job.role}
                                        </h3>
                                        <p className="text-violet-400 font-medium text-lg">
                                            {job.company}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-900/50 px-3 py-1.5 rounded-full whitespace-nowrap">
                                        <Calendar className="w-4 h-4" />
                                        {job.period}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {job.tech.map((t, i) => (
                                        <span
                                            key={i}
                                            className="text-xs px-2 py-1 rounded-full border border-slate-700 bg-slate-900/30 text-slate-400"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Always visible brief or first item? No, let's just toggle the list */}
                                <div className="flex items-center gap-2 text-sm text-slate-400 font-medium mt-2">
                                    {expandedIndex === index ? (
                                        <>
                                            Hide Responsibilities <ChevronUp className="w-4 h-4" />
                                        </>
                                    ) : (
                                        <>
                                            View Responsibilities <ChevronDown className="w-4 h-4" />
                                        </>
                                    )}
                                </div>

                                <AnimatePresence>
                                    {expandedIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <ul className="mt-4 space-y-3 pt-4 border-t border-slate-700/50">
                                                {job.points.map((point, i) => (
                                                    <li
                                                        key={i}
                                                        className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed"
                                                    >
                                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;

