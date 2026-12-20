"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AnimatedGradient from "@/components/AnimatedGradient";
import ASCIIBackground from "@/components/ASCIIBackground";
import { useTheme } from "@/components/ThemeProvider";
import ScrambleText from "@/components/ScrambleText";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export interface HeroProject {
    title: string;
    slug: string;
}

export default function Hero({ projects }: { projects: HeroProject[] }) {
    const { theme } = useTheme();
    const isDark = theme === "dark";
    const veil = isDark ? "2 4 8" : "255 255 255";

    return (
        <section className="relative isolate w-full min-h-[92svh] flex items-center overflow-hidden px-6 pt-32 sm:pt-40 pb-20 sm:pb-28">
            {/* Background — pinned to the viewport so it runs behind the footer too; home is one screen, nothing to fade into */}
            <div className="pointer-events-none fixed inset-0 -z-10">
                <AnimatedGradient
                    color1={isDark ? "#00E1FF" : "#FF9F21"}
                    color2={isDark ? "#217AFF" : "#FF0303"}
                    color3={isDark ? "#000000" : "#fff"}
                />
                <ASCIIBackground speed={50} opacity={isDark ? 0.35 : 0.12} zIndex={0} />
                {/* Legibility veil over both moving layers */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: `linear-gradient(to bottom, rgb(${veil} / 0.8) 0%, rgb(${veil} / 0.83) 50%, rgb(${veil} / 0.75) 71%, rgb(${veil} / 0.65) 78%, rgb(${veil} / 0.1) 96%, transparent 100%)`,
                    }}
                />
            </div>

            <motion.div
                className="relative w-full max-w-content mx-auto flex flex-col gap-7 sm:gap-8"
                variants={container}
                initial="hidden"
                animate="visible"
            >
                <motion.div
                    variants={item}
                    className="flex flex-nowrap items-center gap-2 font-mono text-micro uppercase text-muted-foreground max-[360px]:text-[10px] max-[360px]:tracking-tight max-[360px]:gap-1.5"
                >
                    <span className="whitespace-nowrap" style={{ color: "var(--portfolio-accent)" }}>
                        Kaif Khan
                    </span>
                    <span className="whitespace-nowrap">/ Software Engineer · Mumbai</span>
                </motion.div>

                <motion.h1
                    variants={item}
                    className="text-display lg:text-[clamp(3.4rem,4.9vw,4.4rem)] lg:leading-[1.05] font-medium text-foreground max-w-[20ch] text-balance"
                >
                    I build the software that runs{" "}
                    <ScrambleText text="real businesses." trigger="mount" hold={500} duration={1200} delay={600} />
                </motion.h1>

                <motion.p variants={item} className="text-body text-foreground/85 max-w-[52ch]">
                    I started out designing screens in Figma and building them in React. Today I lead a team
                    of eight at Carpe Diam. We build the tools jewelers use to price a ring and take it from
                    sketch to order.
                </motion.p>

                <motion.div variants={item} className="flex flex-wrap items-center gap-3 mt-2">
                    <Link
                        href="/works"
                        className="group inline-flex items-center gap-2 h-11 px-5 rounded-full bg-foreground text-background text-small font-medium hover:opacity-90 transition-opacity"
                    >
                        See the work
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex items-center h-11 px-5 rounded-full border border-border bg-background/60 backdrop-blur-sm text-small font-medium text-foreground hover:bg-muted transition-colors"
                    >
                        Get in touch
                    </Link>
                </motion.div>

                <motion.nav
                    variants={item}
                    aria-label="Selected projects"
                    className="flex items-center gap-x-3 sm:gap-x-5 gap-y-1 flex-wrap -mt-3 font-mono text-micro uppercase text-foreground"
                >
                    {projects.map((p) => (
                        <Link
                            key={p.slug}
                            href={`/works/${p.slug}`}
                            className="inline-flex items-center gap-0.5 min-h-[28px] whitespace-nowrap transition-colors hover:text-[var(--portfolio-accent)]"
                        >
                            {p.title}
                            <ArrowUpRight size={11} strokeWidth={1.75} className="shrink-0" />
                        </Link>
                    ))}
                </motion.nav>
            </motion.div>
        </section>
    );
}
