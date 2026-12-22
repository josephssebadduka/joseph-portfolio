// Centralized JSON-LD Structured Data — schema.org specifications

const BASE_URL = "https://joseph-portfolio.netlify.app";

// ── 1. Person Schema ───────────────────────────────────────────────────────────
export const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: "Ssebadduka Joseph",
    givenName: "Joseph",
    familyName: "Ssebadduka",
    jobTitle: "Full-Stack & Mobile Developer",
    description:
        "Full-Stack and Mobile Developer with 3+ years of experience specializing in MERN & MEVN stacks. Building scalable web and mobile applications.",
    url: BASE_URL,
    image: `${BASE_URL}/portfolio_hero_section.png`,
    sameAs: [
        "https://github.com/josephssebadduka",
        "https://www.linkedin.com/in/ssebadduka-joseph-900b4b358",
    ],
    knowsAbout: [
        "React.js",
        "Next.js",
        "Node.js",
        "TypeScript",
        "JavaScript",
        "Vue.js",
        "Nuxt.js",
        "MongoDB",
        "PostgreSQL",
        "Mobile Development",
        "REST APIs",
        "Full Stack Development",
        "MERN Stack",
        "MEVN Stack",
    ],
};

// ── 2. WebSite Schema ──────────────────────────────────────────────────────────
export const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: "Ssebadduka Joseph — Full-Stack Developer Portfolio",
    url: BASE_URL,
    description:
        "Professional portfolio of Ssebadduka Joseph, a Full-Stack and Mobile Developer specializing in React, Next.js, Node.js, and MERN/MEVN application development.",
    inLanguage: "en-US",
    author: {
        "@id": `${BASE_URL}/#person`,
    },
};

// ── 3. Projects — ItemList of CreativeWork ────────────────────────────────────
export const projectsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${BASE_URL}/#projects`,
    name: "Ssebadduka Joseph's Software Projects",
    description:
        "A collection of software engineering and IT infrastructure projects by Ssebadduka Joseph, spanning full-stack web development, mobile applications and data centre engineering.",
    numberOfItems: 4,
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            item: {
                "@type": "CreativeWork",
                name: "GatePass – School Access Control & Attendance Management System",
                description:
                    "A school access control and attendance management solution using QR-code-based identification to record student arrivals and departures, automate parent SMS notifications and enable administrators to monitor campus access.",
                url: `${BASE_URL}/#projects`,
                creator: { "@id": `${BASE_URL}/#person` },
                keywords: ["School Management", "EdTech", "Access Control", "QR Code", "Attendance", "Mobile App", "Web Platform", "REST APIs"],
            },
        },
        {
            "@type": "ListItem",
            position: 2,
            item: {
                "@type": "CreativeWork",
                name: "Wava Muno Pricing & Lead Management System",
                description:
                    "A business management platform developed for Wava Muno Water Company under AfroBuy Uganda Limited to centralise product pricing, customer management, lead generation and sales tracking.",
                url: `${BASE_URL}/#projects`,
                creator: { "@id": `${BASE_URL}/#person` },
                keywords: ["Business Management", "CRM", "Sales Management", "JavaScript", "React", "MySQL", "REST APIs"],
                programmingLanguage: ["JavaScript"],
            },
        },
        {
            "@type": "ListItem",
            position: 3,
            item: {
                "@type": "CreativeWork",
                name: "AttendPay / SmartAttend – UICT",
                description:
                    "A mobile-based automated employee attendance and integrated payroll management system built for UICT, featuring QR-code attendance verification, GPS location validation and payroll computation with PAYE and NSSF deductions.",
                url: `${BASE_URL}/#projects`,
                creator: { "@id": `${BASE_URL}/#person` },
                keywords: ["HR Technology", "Payroll", "Mobile Application", "Java", "Spring Boot", "React Native", "MySQL", "JWT", "QR Code", "GPS"],
                programmingLanguage: ["Java", "JavaScript"],
            },
        },
        {
            "@type": "ListItem",
            position: 4,
            item: {
                "@type": "CreativeWork",
                name: "Tier II Data Centre Infrastructure – TATS Engineering Co. Ltd",
                description:
                    "Participated in the construction of a Tier II Data Centre in Mbuya, contributing to CCTV surveillance, biometric access control, fire alarm systems and data centre infrastructure installations.",
                url: `${BASE_URL}/#projects`,
                creator: { "@id": `${BASE_URL}/#person` },
                keywords: ["Data Centre", "Networking", "CCTV", "Access Control", "Biometric Systems", "Fire Alarm", "IT Infrastructure", "Physical Security"],
            },
        },
    ],
};
