import dx1 from "../assets/dx1.png";
import dx2 from "../assets/dx2.png";
import dx3 from "../assets/dx3.png";
import ap1 from "../assets/ap1.png";
import ap2 from "../assets/ap2.png";
import ap3 from "../assets/ap3.png";
import ap4 from "../assets/ap4.png";
import ap5 from "../assets/ap5.png";
import lm1 from "../assets/lm1.png";
import lm2 from "../assets/lm2.png";
import lm3 from "../assets/lm3.png";
import lm4 from "../assets/lm4.png";
import lm5 from "../assets/lm5.png";
import m1 from "../assets/1.png";
import m2 from "../assets/2.png";
import m3 from "../assets/3.png";
import m4 from "../assets/4.png";
import bpxw from "../assets/bpx-w.png";
import st1 from "../assets/st1.png";
import st2 from "../assets/st2.png";
import st3 from "../assets/st3.png";
import vn1 from "../assets/vn/01-dashboard.png";
import vn2 from "../assets/vn/02-studio.png";
import vn3 from "../assets/vn/03-review.png";
import vn4 from "../assets/vn/04-questions-dialog.png";
import vn5 from "../assets/vn/05-profile.png";
import vn6 from "../assets/vn/06-answers.png";
import vn7 from "../assets/vn/07-documents.png";
import vn8 from "../assets/vn/08-redacted.png";
import vn9 from "../assets/vn/09-template.png";
import vn10 from "../assets/vn/10-builder.png";
import vn11 from "../assets/vn/11-mobile.png";
import vn12 from "../assets/vn/12-report.png";
import vn13 from "../assets/vn/13-users.png";
import vn14 from "../assets/vn/14-activity.png";
import vn15 from "../assets/vn/15-signin.png";

export interface Project {
    title: string;
    desc: string;
    tech: string;
    gallery?: string[];
    liveUrl?: string;
    repoUrl?: string;
}

export interface Tech {
    name: string;
    icon: string;
}

export interface SkillGroup {
    title: string;
    skills: string[];
}

export const portfolioData = {
    name: "Joshua Daniel David",
    title: "Full Stack Web and App Developer | Former AI Business Analyst | Computer Science Graduate",
    bio: "Full-Stack Developer and AI Automation Business Analyst who turns manual workflows into production-ready AI applications, from requirements analysis to deployment, using Next.js, NestJS, TypeScript, PostgreSQL, the OpenAI API, Docker, and AWS.",
    contact: {
        email: "joshdan.david@gmail.com",
        phone: "+63 960 836 0277",
        location: "Baguio City, Philippines",
        linkedin: "https://www.linkedin.com/in/josh-daniel-david",
        github: "https://github.com/joshdavid0109",
        resume: "/Joshua-Daniel-David-Resume.pdf"
    },
    experience: [
        {
            role: "Associate Software Engineer",
            company: "CRM Online Australia Pty Ltd",
            period: "April 2026 - Present",
            type: "FULL-TIME, REMOTE",
            details: [
                "Maintain and enhance a CRM web application built with PHP, Laravel, and PostgreSQL, delivering new features, bug fixes, and ongoing support",
                "Develop the companion mobile app in Flutter, giving users access to CRM features on their phones",
                "Implement search using Elasticsearch, helping users find records quickly across the system",
                "Write and optimize PostgreSQL queries to keep data accurate and pages responsive",
                "Collaborate with QA engineers to reproduce, fix, and verify reported issues before release",
                "Track and prioritize tasks, bugs, and progress in Jira"
            ]
        },
        {
            role: "Full Stack Software Engineer",
            company: "Veteran Nexus (US client)",
            period: "November 2026 - December 2026",
            type: "FREELANCE, REMOTE",
            details: [
                "Built and deployed an AI-powered case management PWA with Next.js, NestJS, TypeScript, PostgreSQL, and the OpenAI API, turning questionnaire answers and uploaded records into source-cited statement drafts",
                "Implemented real-time AI streaming, PDF data extraction with SSN redaction, role-based access with MFA and Google sign-in, audit logging, and DOCX export",
                "Containerized with Docker and deployed on AWS (EC2, RDS, S3, SES) with a GitHub Actions and CodePipeline CI/CD workflow"
            ]
        },
        {
            role: "AI Automation Business Analyst",
            company: "Pop AI Technologies",
            period: "October 2025 - March 2026",
            type: "CONTRACT",
            details: [
                "Analyze and map business processes to identify areas for AI and automation integration",
                "Translate business needs into AI solution requirements and workflows using n8n and Python",
                "Create and test automation prototypes to ensure technical feasibility and business value",
                "Lead the dev team to design and validate AI-driven process improvements",
                "Evaluate performance of AI systems and ensure continuous optimization",
                "Communicate insights and recommendations to stakeholders for data-informed decisions"
            ]
        }
    ],
    education: [
        {
            degree: "Bachelor of Science in Computer Science",
            school: "Saint Louis University",
            period: "August 2021 - June 2025",
            honor: "MAGNA CUM LAUDE",
            details: "Graduated with Magna Cum Laude honors. Presented research at national and international conferences including Philippine Computing Science Congress and IEEE ISCI2025."
        },
        {
            degree: "Science, Technology, Engineering, and Mathematics",
            school: "University of the Cordilleras",
            period: "August 2019 - May 2021",
            honor: "HIGH HONORS",
            details: "Graduated with High Honors specializing in STEM track."
        }
    ],
    certifications: [
        { name: "Electronic Data Processing Specialist Eligibility", issuer: "Civil Service Commission", date: "September 2025" },
        { name: "12th TOPCIT Philippines", issuer: "IITP", date: "July 2025" },
        { name: "AI - Natural Language Processing Capacity Program", issuer: "National University", date: "March 2024" },
        { name: "Information and Communication Technology Specialist Proficiency in Computer Programming", issuer: "Department of Information and Communications Technology", date: "February 2025" }
    ],
    projects: [
        {
            title: "Veteran Nexus: AI Case Management Platform",
            desc: "AI-powered PWA for a US client that turns questionnaires and records into cited statement drafts. Features real-time AI streaming, PDF data extraction with SSN redaction, role-based access with MFA and Google sign-in, audit logging, and DOCX export. Deployed on AWS with a GitHub Actions and CodePipeline CI/CD workflow. Screenshots show fictional data.",
            tech: "Next.js, NestJS, TypeScript, PostgreSQL, OpenAI API, Docker, AWS",
            gallery: [vn1, vn2, vn3, vn4, vn5, vn6, vn7, vn8, vn9, vn10, vn11, vn12, vn13, vn14, vn15],
        },
        {
            title: "D'Xplorer Travel & Tours Web & App",
            desc: "Cross-platform Travel and Tours booking app with Admin panel using React Native & React (TypeScript) with PostgreSQL (Supabase): RPC, Edge Functions, Webhooks, Xendit Payment Integration. Admin panel for managing users, bookings, and content.",
            tech: "React Native, React, Supabase, Tailwind",
            gallery: [dx1, dx2, dx3, m1],
            liveUrl: "https://www.dxtravels.online",
        },
        {
            title: "Astoria Prime",
            desc: "A scalable auction and marketplace web platform with Admin panel, streamlining product listings, bidding workflows, and transactions. Modular React and TypeScript frontend with secure authentication, role-based access control, dynamic dashboards, and real-time bidding interfaces.",
            tech: "React, TypeScript, Supabase (PostgreSQL), Tailwind",
            gallery: [ap2, ap5, ap3, ap4, ap1],
            liveUrl: "https://astoriaprime.ca",
        },
        {
            title: "Loan Management System",
            desc: "A loan management system to track loans, payments, debtors, and balances, with automated loan calculations and reporting dashboards. Includes a collector mobile app for real-time payment recording. PostgreSQL (Supabase): RPC, Real-time, Edge Functions.",
            tech: "React, React Native, Supabase, TypeScript",
            gallery: [lm1, lm2, lm3, lm4, lm5, m4],
        },
        {
            title: "Blue Phoenix Reviewer App and Web CMS",
            desc: "Bar Exam preparation mobile app (Android/iOS) using React Native (TypeScript) with PostgreSQL (Supabase): RPC, Edge Functions, Webhooks, Real-time. CMS for admin using React to edit content of reviewers.",
            tech: "React Native, React, Supabase, TypeScript",
            gallery: [m2, m3, bpxw],
        },
        {
            title: "Cloud-based RoBERTa SDG Assessment Tool",
            desc: "Machine Learning Model (RoBERTa) trained with scraped data from different HEIs in the Philippines integrated in a website to assess HEI documents for compliance with the 17 SDGs.",
            tech: "Python (Flask), Bootstrap, Node.js, NLP, RoBERTa, Google Cloud",
            gallery: [st1, st2, st3],
        },
    ],
    skills: [
        {
            title: 'Languages',
            skills: [
                'TypeScript', 'JavaScript', 'Python', 'Java', 'Kotlin',
                'PHP', 'Dart', 'SQL', 'HTML', 'CSS',
            ],
        },
        {
            title: 'Frontend & Mobile',
            skills: [
                'React', 'Next.js', 'React Native', 'Flutter', 'Tauri',
                'Tailwind CSS', 'Bootstrap', 'TanStack Query', 'PWA',
            ],
        },
        {
            title: 'Backend',
            skills: [
                'Node.js', 'NestJS', 'Express.js', 'Laravel', 'Flask',
                'REST APIs', 'Drizzle ORM', 'Better Auth', 'OpenAPI/Swagger',
            ],
        },
        {
            title: 'AI & Machine Learning',
            skills: [
                'OpenAI API', 'Vercel AI SDK', 'LLMs', 'Prompt Engineering', 'NLP',
                'RoBERTa', 'TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn',
            ],
        },
        {
            title: 'Databases',
            skills: [
                'PostgreSQL', 'pgvector', 'Row-Level Security', 'MySQL', 'Supabase',
                'Firebase', 'Elasticsearch',
            ],
        },
        {
            title: 'Cloud & DevOps',
            skills: [
                'AWS (EC2, RDS, S3, SES)', 'CloudFormation', 'CodePipeline', 'Docker', 'GitHub Actions',
                'CI/CD', 'Nginx', 'Linux',
            ],
        },
        {
            title: 'Testing',
            skills: [
                'Vitest', 'Playwright', 'Postman',
            ],
        },
        {
            title: 'Automation & Tools',
            skills: [
                'n8n', 'Git', 'Jira', 'Confluence', 'OpenProject',
                'Figma', 'VS Code',
            ],
        },
        {
            title: 'Design & Media',
            skills: [
                'Photoshop', 'Lightroom', 'Premiere Pro', 'After Effects',
            ],
        },
    ],
    techIcons: [
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Laravel', icon: 'https://cdn.simpleicons.org/laravel/FF2D20' },
        { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
        { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
        { name: 'n8n', icon: 'https://cdn.simpleicons.org/n8n/EF6C00' },
    ]
};
