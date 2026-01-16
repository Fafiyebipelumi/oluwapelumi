"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

export function Experience() {
    return (
        <Section id="experience" className="bg-secondary/20">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                    Professional Experience
                </h2>

                <div className="space-y-12">
                    {portfolioData.experience.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Timeline Line (Hidden on mobile for cleaner look, or simpler implementation) */}
                            <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

                            <div className={`md:flex items-center justify-between gap-12 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>

                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-[5px] md:-translate-x-1/2 shadow-[0_0_10px_theme(colors.primary.DEFAULT)]" />

                                <div className="md:w-1/2 mb-2 md:mb-0 text-right">
                                    {/* Date display logic based on side */}
                                    <span className={`inline-block py-1 px-3 rounded-full bg-white/5 border border-white/5 text-sm md:text-base text-muted-foreground ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                                        {exp.period}
                                    </span>
                                </div>

                                <div className={`md:w-1/2 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                    <div className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/30 transition-colors">
                                        <h3 className="text-xl font-bold text-foreground mb-1 flex items-center gap-2 justify-start md:justify-start">
                                            {index % 2 !== 0 && <Briefcase className="w-5 h-5 text-primary" />}
                                            {exp.role}
                                            {index % 2 === 0 && <Briefcase className="w-5 h-5 text-primary" />}
                                        </h3>
                                        <p className="text-primary/80 font-medium mb-4">{exp.company}</p>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
