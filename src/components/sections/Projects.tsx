"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";
import Image from "next/image";

export function Projects() {
    return (
        <Section id="projects" className="bg-secondary/10">
            <div className="container mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                    Featured Projects
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolioData.projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative bg-card rounded-2xl border border-border/50 overflow-hidden hover:border-primary/50 transition-colors duration-300"
                        >
                            <div className="h-48 bg-gradient-to-br from-secondary to-muted relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                {/* Placeholder for project image - gradient for now */}
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                                <Image src={project.image!} alt={project.title} layout="fill" objectFit="cover" />
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-3">
                                        <a href={project.link} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Live Demo">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                <p className="text-muted-foreground mb-6 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.techStack.map((tech) => (
                                        <span key={tech} className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-white/5">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
