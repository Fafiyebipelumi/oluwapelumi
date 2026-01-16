"use client";

import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

export function About() {
    return (
        <Section id="about" className="bg-secondary/20">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                    About Me
                </h2>
                <div className="prose prose-lg prose-invert mx-auto text-center md:text-lg text-muted-foreground leading-relaxed">
                    <p>{portfolioData.personal.bio}</p>
                </div>
            </div>
        </Section>
    );
}
