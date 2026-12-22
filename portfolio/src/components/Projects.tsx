"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X,
    Tag,
    Calendar,
    Building2,
    QrCode,
    ShoppingBag,
    Smartphone,
    Server,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface Project {
    title: string;
    organisation: string;
    role: string;
    period: string;
    category: string;
    categoryType: 'edtech' | 'business' | 'hrtech' | 'infrastructure';
    shortDesc: string;
    overview: string;
    problem: string;
    solution: string;
    responsibilities: string[];
    tags: string[];
}

// ── Category icon + accent colour map ────────────────────────────────────────

const CATEGORY_META: Record<
    Project['categoryType'],
    { icon: React.ReactNode; accent: string; badge: string }
> = {
    edtech: {
        icon: <QrCode className="w-6 h-6" />,
        accent: 'from-violet-600/30 to-violet-900/10',
        badge: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    },
    business: {
        icon: <ShoppingBag className="w-6 h-6" />,
        accent: 'from-pink-600/30 to-pink-900/10',
        badge: 'bg-pink-500/10 text-pink-300 border-pink-500/30',
    },
    hrtech: {
        icon: <Smartphone className="w-6 h-6" />,
        accent: 'from-blue-600/30 to-blue-900/10',
        badge: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
    },
    infrastructure: {
        icon: <Server className="w-6 h-6" />,
        accent: 'from-emerald-600/30 to-emerald-900/10',
        badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    },
};

// ── Project data ──────────────────────────────────────────────────────────────

const PROJECTS: Project[] = [
    {
        title: 'GatePass',
        organisation: 'School Access Control & Attendance Management System',
        role: 'Full Stack Software Engineer',
        period: '2026 – Present',
        category: 'School Management / EdTech / Access Control',
        categoryType: 'edtech',
        shortDesc:
            'A school access control and attendance management solution using QR-code identification to track student arrivals, departures and automate parent notifications.',
        overview:
            'GatePass is a school management solution comprising a mobile application and a web-based platform. It uses QR-code-based identification to record student arrivals and departures, automatically notify parents and enable school administrators to monitor students, teachers and visitors entering and leaving school premises.',
        problem:
            'Schools lack reliable, real-time visibility into student attendance and campus access. Manual sign-in processes are slow, error-prone and do not provide timely information to parents or administrators about student movements.',
        solution:
            'GatePass replaces manual processes with QR-code scanning for instant check-in and check-out, automated SMS parent notifications and centralised dashboards giving administrators a live view of campus access activity across students, teachers and visitors.',
        responsibilities: [
            'Contributing to the development of a mobile and web-based school access management platform.',
            'Developing QR-code-based student identification and attendance tracking functionality.',
            'Implementing student check-in and check-out processes to record arrival and departure times.',
            'Working on automated SMS notifications to parents when students arrive at or leave school.',
            'Developing access monitoring functionality for students, teachers and visitors.',
            'Working on administrative dashboards for monitoring school attendance and access activities.',
            'Participating in database design and management for student records and attendance logs.',
            'Integrating frontend interfaces with backend services and REST APIs.',
            'Participating in system testing, debugging and application optimisation.',
        ],
        tags: [
            'Web Development',
            'Mobile App Development',
            'QR Code Integration',
            'Backend Development',
            'Database Management',
            'REST APIs',
            'SMS Notifications',
            'Access Control',
        ],
    },
    {
        title: 'Wava Muno Pricing & Lead Management System',
        organisation: 'AfroBuy Uganda Limited',
        role: 'Full Stack Software Developer',
        period: '2025 – May 2026',
        category: 'Business Management / CRM / Sales Management',
        categoryType: 'business',
        shortDesc:
            'A business management platform for Wava Muno Water Company to centralise product pricing, customer management, lead generation and sales tracking.',
        overview:
            'A business management solution developed for Wava Muno Water Company under AfroBuy Uganda Limited to streamline product pricing operations, customer management, lead generation and sales tracking. The system supports business operations through centralised information management and digital sales workflows.',
        problem:
            'Managing pricing information, customer records and sales leads through disconnected manual processes creates inefficiency, data inconsistency and limits visibility into business performance and sales pipeline activity.',
        solution:
            'A centralised web platform that consolidates pricing management, customer records, lead tracking and sales workflows into a single system, enabling the business to manage operations more efficiently and make data-informed decisions.',
        responsibilities: [
            'Contributing to the development of a pricing and lead management platform.',
            'Developing functionality for managing product pricing information.',
            'Working on customer and sales management features.',
            'Implementing lead tracking and customer relationship management workflows.',
            'Designing and managing database structures for customer, pricing and sales information.',
            'Integrating frontend components with backend services and APIs.',
            'Participating in application testing, debugging and deployment.',
            'Contributing to improving business workflows through software automation.',
        ],
        tags: [
            'JavaScript',
            'React',
            'Backend Development',
            'MySQL',
            'REST APIs',
            'Database Management',
            'CRM',
            'Sales Management',
        ],
    },
    {
        title: 'AttendPay / SmartAttend',
        organisation: 'UICT – University Project',
        role: 'Software Engineer – Mobile & Backend Development',
        period: 'Dec 2024 – Feb 2026',
        category: 'HR Technology / Payroll / Mobile Application',
        categoryType: 'hrtech',
        shortDesc:
            'A mobile-based automated employee attendance and integrated payroll management system built for UICT, covering QR verification, GPS validation and payroll computation.',
        overview:
            'A mobile-based automated attendance and integrated payroll management system developed to improve attendance verification, employee monitoring and payroll processing for UICT full-time staff. The system combines QR-code-based attendance verification with GPS location validation and automated payroll computation.',
        problem:
            'Manual attendance tracking in institutions is time-consuming, inconsistent and prone to inaccuracies. Payroll processing linked to attendance data requires significant manual effort and is vulnerable to errors, particularly when calculating statutory deductions such as PAYE and NSSF.',
        solution:
            'AttendPay automates the full attendance-to-payroll pipeline. Staff check in and out via QR code scanning with GPS verification, attendance data feeds directly into payroll computation, and the system handles statutory deductions automatically — reducing manual effort and improving accuracy.',
        responsibilities: [
            'Designed and developed a mobile-based automated attendance and payroll management solution.',
            'Developed backend services and RESTful APIs using Java Spring Boot.',
            'Built mobile application interfaces using React Native.',
            'Designed and managed relational database structures using MySQL.',
            'Implemented user authentication and authorisation using JWT.',
            'Developed QR-code-based attendance verification functionality.',
            'Worked on GPS-based location validation for attendance verification.',
            'Developed employee attendance tracking and management features.',
            'Worked on payroll computation incorporating PAYE and NSSF deductions.',
            'Conducted application testing, debugging and system integration.',
        ],
        tags: [
            'Java',
            'Spring Boot',
            'React Native',
            'MySQL',
            'JWT',
            'REST APIs',
            'QR Codes',
            'GPS Integration',
            'Payroll',
        ],
    },
    {
        title: 'Tier II Data Centre Infrastructure',
        organisation: 'TATS Engineering Co. Ltd',
        role: 'Network & IT Systems Engineering Intern',
        period: '5 Jan – 28 Sep 2023',
        category: 'Networking / IT Infrastructure / Data Centre Engineering',
        categoryType: 'infrastructure',
        shortDesc:
            'Participated in the construction of a Tier II Data Centre in Mbuya, gaining hands-on experience in CCTV, biometrics, access control, fire alarm systems and data centre infrastructure.',
        overview:
            'Participated in technical activities during the construction of a Tier II Data Centre in Mbuya, working alongside engineers and technicians on physical security infrastructure, surveillance systems, access control and fire safety installations.',
        problem:
            'Modern data centres require robust physical security alongside IT infrastructure. Installing and integrating surveillance, biometric access control, fire detection and electronic door systems demands precise coordination and technical knowledge across multiple disciplines.',
        solution:
            'Contributed to the systematic installation and integration of physical security and safety systems as part of the data centre build, applying structured engineering practices to ensure correct cabling, sensor placement and system commissioning.',
        responsibilities: [
            'Participated in technical activities during the construction of a Tier II Data Centre in Mbuya.',
            'Assisted with CCTV surveillance infrastructure installation and associated cabling.',
            'Participated in biometric identification and access control system installations.',
            'Assisted with automatic door systems and electronic access infrastructure.',
            'Participated in fire alarm installations, sensors and beam transceiver systems.',
            'Assisted with camera piping and access-control power point installations.',
            'Gained practical exposure to data centre infrastructure and physical security systems.',
            'Collaborated with engineers and technicians in executing technical project activities.',
        ],
        tags: [
            'Networking',
            'CCTV',
            'Access Control',
            'Biometric Systems',
            'Fire Alarm Systems',
            'Data Centre Infrastructure',
            'Physical Security',
            'IT Infrastructure',
        ],
    },
];

// ── Modal ─────────────────────────────────────────────────────────────────────

function ProjectModal({
    project,
    onClose,
}: {
    project: Project;
    onClose: () => void;
}) {
    const [respExpanded, setRespExpanded] = useState(false);
    const meta = CATEGORY_META[project.categoryType];
    const visibleResp = respExpanded ? project.responsibilities : project.responsibilities.slice(0, 4);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
                initial={{ opacity: 0, scale: 0.93, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.93, y: 24 }}
                transition={{ duration: 0.25 }}
                className="relative bg-slate-900 border border-slate-700/60 rounded-2xl w-full max-w-2xl max-h-[88vh] overflow-y-auto shadow-2xl"
            >
                {/* Coloured header band */}
                <div className={`bg-gradient-to-r ${meta.accent} px-6 pt-6 pb-5 border-b border-slate-700/50`}>
                    <button
                        onClick={onClose}
                        aria-label="Close project details"
                        className="absolute top-4 right-4 p-2 bg-slate-800/80 hover:bg-slate-700 rounded-full transition-colors"
                    >
                        <X className="w-4 h-4 text-slate-400" />
                    </button>

                    <div className="flex items-start gap-4 pr-10">
                        <div className={`p-3 rounded-xl border ${meta.badge} flex-shrink-0`}>
                            {meta.icon}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white leading-snug">{project.title}</h3>
                            <p className="text-violet-400 font-medium text-sm mt-0.5">{project.role}</p>
                            <p className="text-slate-400 text-sm mt-0.5">{project.organisation}</p>
                        </div>
                    </div>

                    {/* Meta row */}
                    <div className="flex flex-wrap gap-3 mt-4">
                        <span className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/60 px-3 py-1.5 rounded-full border border-slate-700/50">
                            <Calendar className="w-3.5 h-3.5" />
                            {project.period}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/60 px-3 py-1.5 rounded-full border border-slate-700/50">
                            <Building2 className="w-3.5 h-3.5" />
                            {project.category}
                        </span>
                    </div>
                </div>

                {/* Body */}
                <div className="px-6 py-6 space-y-6">

                    {/* Overview */}
                    <div>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                            Project Overview
                        </h4>
                        <p className="text-slate-300 text-sm leading-relaxed">{project.overview}</p>
                    </div>

                    {/* Problem / Solution */}
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/40">
                            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                The Problem
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">{project.problem}</p>
                        </div>
                        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/40">
                            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                The Solution
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">{project.solution}</p>
                        </div>
                    </div>

                    {/* Responsibilities */}
                    <div>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                            Key Responsibilities &amp; Contributions
                        </h4>
                        <ul className="space-y-2">
                            {visibleResp.map((point, i) => (
                                <li key={i} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                        {project.responsibilities.length > 4 && (
                            <button
                                onClick={() => setRespExpanded(!respExpanded)}
                                className="mt-3 flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors"
                            >
                                {respExpanded ? (
                                    <><ChevronUp className="w-3.5 h-3.5" /> Show less</>
                                ) : (
                                    <><ChevronDown className="w-3.5 h-3.5" /> Show {project.responsibilities.length - 4} more</>
                                )}
                            </button>
                        )}
                    </div>

                    {/* Technologies */}
                    <div>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                            Technologies &amp; Technical Areas
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-3 py-1.5 bg-slate-800 text-slate-300 rounded-lg border border-slate-700/60 text-xs font-medium"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

// ── Main component ────────────────────────────────────────────────────────────

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <section id="projects" aria-label="Featured Software Projects" className="py-20 bg-slate-900/30">
            <div className="container mx-auto px-4 md:px-8">

                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                    <div className="w-20 h-1 bg-violet-500 rounded-full mb-4" />
                    <p className="text-slate-400 max-w-2xl leading-relaxed">
                        A selection of software engineering and IT infrastructure projects spanning
                        full-stack web development, mobile applications and data centre engineering.
                    </p>
                </motion.div>

                {/* Cards grid — 2 columns on md, single on mobile */}
                <div className="grid md:grid-cols-2 gap-6">
                    {PROJECTS.map((project, index) => {
                        const meta = CATEGORY_META[project.categoryType];
                        return (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: index * 0.08 }}
                                whileHover={{ y: -4 }}
                                className="bg-slate-800/40 rounded-xl border border-slate-700/50 hover:border-violet-500/50 group transition-all flex flex-col overflow-hidden"
                            >
                                {/* Card colour band */}
                                <div className={`bg-gradient-to-br ${meta.accent} px-6 py-5 flex items-start gap-4`}>
                                    <div className={`p-2.5 rounded-lg border ${meta.badge} flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                        {meta.icon}
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-lg font-bold text-slate-100 leading-snug truncate">
                                            {project.title}
                                        </h3>
                                        <p className="text-violet-400 text-sm font-medium mt-0.5 truncate">
                                            {project.role}
                                        </p>
                                        <p className="text-slate-500 text-xs mt-0.5 truncate">
                                            {project.organisation}
                                        </p>
                                    </div>
                                </div>

                                {/* Card body */}
                                <div className="px-6 py-5 flex flex-col flex-grow">
                                    {/* Period + category */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-900/50 px-2.5 py-1 rounded-full border border-slate-700/50">
                                            <Calendar className="w-3 h-3" />
                                            {project.period}
                                        </span>
                                        <span className={`text-xs px-2.5 py-1 rounded-full border ${meta.badge}`}>
                                            {project.category.split(' / ')[0]}
                                        </span>
                                    </div>

                                    <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-grow">
                                        {project.shortDesc}
                                    </p>

                                    {/* Tech tags — first 4 visible */}
                                    <div className="flex flex-wrap gap-1.5 mb-5">
                                        {project.tags.slice(0, 4).map((tag, i) => (
                                            <span
                                                key={i}
                                                className="flex items-center gap-1 text-xs px-2 py-0.5 bg-slate-900/60 text-slate-400 rounded border border-slate-700/50"
                                            >
                                                <Tag className="w-2.5 h-2.5" />
                                                {tag}
                                            </span>
                                        ))}
                                        {project.tags.length > 4 && (
                                            <span className="text-xs px-2 py-0.5 bg-slate-900/60 text-slate-500 rounded border border-slate-700/50">
                                                +{project.tags.length - 4} more
                                            </span>
                                        )}
                                    </div>

                                    {/* CTA */}
                                    <button
                                        onClick={() => setSelectedProject(project)}
                                        className="w-full py-2.5 rounded-lg bg-slate-700/50 hover:bg-violet-600 hover:text-white text-slate-300 text-sm font-medium transition-all border border-slate-600/40 hover:border-transparent flex items-center justify-center gap-2"
                                    >
                                        View Details
                                        <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
