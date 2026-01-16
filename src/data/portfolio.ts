import { Github, Linkedin, Mail, Twitter, X } from "lucide-react";

export const portfolioData = {
    personal: {
        name: "Oluwapelumi",
        role: "Frontend Engineer",
        tagline: "Building digital experiences that matter.",
        bio: "I'm a passionate Software Engineer that specializes in Frontend Development with 5+ years of experience in building modern, responsive, and performance-optimized web applications. I love turning complex problems into simple, beautiful, and intuitive designs.",
        email: "oluwapelumifafiyebi@gmail.com",
        socials: [
            {
                name: "GitHub",
                url: "https://github.com/Fafiyebipelumi",
                icon: Github,
            },
            {
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/oluwapelumi-fafiyebi-889029230/",
                icon: Linkedin,
            },
            {
                name: "Twitter",
                url: "https://x.com/Oluwapelumi_dev",
                icon: X,
            },
            {
                name: "Email",
                url: "mailto:oluwapelumifafiyebi@gmail.com",
                icon: Mail,
            },
        ],
    },
    skills: [
        { name: "React", level: 90, category: "frontend" },
        { name: "Next.js", level: 95, category: "frontend" },
        { name: "TypeScript", level: 99, category: "language" },
        { name: "Tailwind CSS", level: 95, category: "frontend" },
        { name: "Node.js", level: 70, category: "backend" },
        { name: "Framer Motion", level: 80, category: "frontend" },
    ],
    projects: [
        {
            title: "Village Square",
            description: "VillageSquare is a production-level social media application with real-time user engagement features. I handled both the admin and user web app, I led the frontend development using Next.js (App Router), TypeScript, Tailwind CSS, and modern state management patterns. Key contributions include authentication flows, role-based access control, protected routes, API abstraction layers, dashboard analytics, and real-time updates, all built with performance and maintainability in mind.",
            techStack: ["React", "Next.js", "Tailwind CSS", "Typescript", "WebSocket"],
            link: "https://villagesquare.io",
            image: "/images/Villagesquare.png",
            github: "#",
        },
        {
            title: "PageChap",
            description: "A platform that lets creators and professionals consolidate all their online content and links into one attractive, easy-to-share page. Highlights product clarity and user acquisition features.",
            techStack: ["TypeScript", "React", "Next.js", "Redux"],
            link: "https://pagechap.com",
            image: "/images/Pagechap.png",
            github: "#",
        },
        {
            title: "9jaFiber",
            description: "A professional presentation of internet services, designed to clearly communicate offerings and build user trust through structured layouts and strong visual emphasis.",
            techStack: ["Next.js", "TypeScript", "Zustand", "Tailwindcss", "React"],
            link: "https://9jafiber.ng",
            image: "/images/9jafiber.png",
            github: "#",
        },
        {
            title: "Creative Chaos Ltd",
            description: "Showcases a creative agency's capabilities in branding, digital marketing, and storytelling, emphasizing quality delivery and strategic visual communication.",
            techStack: ["Next.js", "TypeScript", "Context API", "Tailwindcss", "React"],
            link: "https://creativechaosng.com",
            image: "/images/Creativechaos.png",
            github: "#",
        },
        {
            title: "Adewumi Adeyemi",
            description: "A personal/professional site crafted to present individual expertise, portfolio, and services in a clear, engaging format that enhances personal brand identity.",
            techStack: ["Next.js", "TypeScript", "Tailwindcss", "React"],
            link: "https://adewumiadeyemi.com/",
            image: "/images/Adewumi.png",
            github: "#",
        },
    ],
    experience: [
        {
            company: "Villagesquare App",
            role: "Senior Frontend Engineer",
            period: "2025 - Present",
            description: "Leading the frontend team in building scalable web applications using React and Next.js.",
        },
        {
            company: "Sage Solution, Partners, LLC, CT, USA",
            role: "Senior Frontend Developer",
            period: "2023 - 2024",
            description: "Led the frontend / design team in building scalable web applications using React and Next.js.",
        },
        {
            company: "Innox Technologies Solution Ltd",
            role: "Frontend Developer",
            period: "2021 - 2023",
            description: "Collaborated with designers to create award-winning websites for various clients.",
        },
    ],
};
