"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

export function Contact() {
    return (
        <Section id="contact" className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center max-w-2xl mx-auto">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-primary font-medium mb-4"
                >
                    What's Next?
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-5xl font-bold mb-8 text-foreground"
                >
                    Get In Touch
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-muted-foreground mb-10 leading-relaxed"
                >
                    I'm currently looking for new opportunities, my inbox is always open.
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <a
                        href={portfolioData.personal.socials.find(s => s.name === "Email")?.url || "#"}
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_theme(colors.primary.DEFAULT)] hover:shadow-[0_0_30px_theme(colors.primary.DEFAULT)]"
                    >
                        <Mail className="w-5 h-5" />
                        Say Hello
                    </a>
                </motion.div>
            </div>
        </Section>
    );
}
