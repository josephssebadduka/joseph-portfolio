"use client";

import { Github, Linkedin, Code2 } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            label: "GitHub Profile — josephssebadduka",
            href: "https://github.com/josephssebadduka",
            icon: <Github className="w-4 h-4" aria-hidden="true" />,
            text: "GitHub",
        },
        {
            label: "LinkedIn Profile — Ssebadduka Joseph",
            href: "https://www.linkedin.com/in/ssebadduka-joseph-900b4b358",
            icon: <Linkedin className="w-4 h-4" aria-hidden="true" />,
            text: "LinkedIn",
        },
    ];

    return (
        <footer
            role="contentinfo"
            aria-label="Site footer"
            className="py-10 border-t border-slate-800 bg-slate-950"
        >
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <Code2 className="text-violet-500 w-5 h-5" aria-hidden="true" />
                        <span className="font-bold text-slate-300">
                            Joseph<span className="text-violet-500">.</span>
                        </span>
                    </div>

                    {/* Social Links */}
                    <nav aria-label="Social media links">
                        <ul className="flex items-center gap-6" role="list">
                            {socialLinks.map((link) => (
                                <li key={link.text}>
                                    <a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer me"
                                        aria-label={link.label}
                                        className="flex items-center gap-1.5 text-slate-500 hover:text-violet-400 transition-colors text-sm"
                                    >
                                        {link.icon}
                                        <span>{link.text}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Copyright */}
                    <p className="text-slate-600 text-sm">
                        <span aria-label={`Copyright ${currentYear} Ssebadduka Joseph`}>
                            &copy; {currentYear}{" "}
                            <span className="text-slate-500 font-medium">Ssebadduka Joseph</span>
                            . All rights reserved.
                        </span>
                    </p>
                </div>

                {/* SEO: accessible description for crawlers */}
                <p className="sr-only">
                    Ssebadduka Joseph is a Full-Stack and Mobile Developer.
                    Specializing in React, Next.js, Node.js, TypeScript, and MERN/MEVN web and mobile application development.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
