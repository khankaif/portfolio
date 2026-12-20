import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import PageHeader from "@/components/layout/PageHeader";
import Section from "@/components/layout/Section";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getProjects } from "@/lib/projects";
import Timeline from "@/components/Timeline";
import WordReveal from "@/components/motion/WordReveal";

export const metadata = { title: "About" };

// ── Data ──────────────────────────────────────────────────────────────────────

const EXPERIENCE = [
    {
        when: "2025 — now",
        role: "Software Engineer",
        org: "Carpe Diam · Mumbai",
        text: "I lead a team of 8 made up of 5 contractors and 3 interns. We build UnivDiam, the B2B portal retailers use to order custom jewelry and approve CAD, and Aethra, a white-label commerce platform that computes every price from live metal and diamond rates.",
        current: true,
    },
    {
        when: "2021 — 2025",
        role: "Frontend Engineer, intern → full-time",
        org: "VCBay · Remote",
        text: "I designed in Figma and built in React for Zefyron, a suite for startups, investors, corporates and universities. I built the investor and startup database tools covering 390K+ profiles, with React Query holding the server data and Redux Toolkit holding filters and selections, and I looked after the design system all 6 products shared.",
    },
    {
        when: "2021",
        role: "React Developer, intern",
        org: "SAMISON Corporate · Remote",
        text: "First production React work — a large static site, responsive and cross-browser.",
    },
    {
        when: "2018 — 2022",
        role: "B.E. Computer Engineering",
        org: "Rizvi College of Engineering · Mumbai",
        text: "",
    },
];

const STACK = [
    { group: "Frontend", items: "React, Next.js, TypeScript, React Query, Redux Toolkit, TailwindCSS, shadcn/ui, Framer Motion" },
    { group: "Backend", items: "Node.js, Express, Medusa v2, PostgreSQL, MySQL, Redis, BullMQ, Socket.IO, Stripe" },
    { group: "Infra", items: "Docker, Caddy, nginx, pm2, Cloudflare, Linux VPS, S3, Sentry" },
    { group: "Design", items: "Figma, design systems, prototyping, Webflow, Shopify" },
    { group: "AI", items: "Claude Code, Antigravity, MCP servers, spec-driven development" },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function About() {
    const projects = await getProjects();

    return (
        <PageShell width="content">
            <section className="w-full flex flex-col gap-6">
                <PageHeader index="03" label="About" title="Frontend roots. Full-stack by choice." />

                <div className="flex flex-col gap-4 text-body text-muted-foreground max-w-prose">
                    <p>
                        I studied Computer Engineering in Mumbai and joined Zefyron as an intern in its founding year.
                        Over the four years that followed I drew the screens in Figma and then built them in React,
                        from the investor database tools to the design system six products shared. Having to build
                        what I had just designed is what taught me to care how software feels to the person using it.
                    </p>
                    <p>
                        I kept wanting to own what happened behind the interface, so in 2025 I joined Carpe Diam in
                        Mumbai, where I run a small team and the work reaches across the whole stack.
                    </p>
                    <p>
                        Day to day that means React and Next.js in front, Node with Postgres, MySQL and Redis behind
                        it, on servers I set up myself with Docker, nginx and pm2. I spend most of my time on order
                        pipelines, CAD approval loops, real-time chat that has to be exactly right, and pricing
                        engines that recompute the moment the gold rate moves.
                    </p>
                    <WordReveal
                        className="text-heading text-foreground"
                        text="What I'm good at: turning messy, real-world operations into software people use every day, and making it feel simple to them."
                    />
                </div>
            </section>

            <ScrollReveal>
                <Section label="Experience">
                    <Timeline entries={EXPERIENCE} />
                </Section>
            </ScrollReveal>

            <ScrollReveal>
                <Section label="Case studies">
                    <div className="flex flex-col">
                        {projects.map(({ slug, meta }) => (
                            <Row key={slug} title={meta.title} subtitle={meta.role} href={`/works/${slug}`} />
                        ))}
                    </div>
                </Section>
            </ScrollReveal>

            <ScrollReveal>
                <Section label="Stack" intro="What I reach for in production.">
                    <dl className="flex flex-col">
                        {STACK.map((s) => (
                            <div
                                key={s.group}
                                className="grid sm:grid-cols-[120px_1fr] gap-1 sm:gap-6 py-4 sm:py-5 border-b border-border/40 last:border-0"
                            >
                                <dt className="font-mono text-micro uppercase text-muted-foreground pt-1">{s.group}</dt>
                                <dd className="text-body text-foreground">{s.items}</dd>
                            </div>
                        ))}
                    </dl>
                </Section>
            </ScrollReveal>
        </PageShell>
    );
}

function Row({ title, subtitle, href }: { title: string; subtitle: string; href: string }) {
    return (
        <Link
            href={href}
            className="accent-left-hover group flex items-center justify-between gap-3 py-4 sm:py-5 border-b border-border/40 hover:bg-muted/20 transition-all duration-300 rounded-sm px-1 -mx-1"
        >
            <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-body font-medium text-foreground leading-snug">{title}</span>
                <span className="text-small text-muted-foreground leading-snug">{subtitle}</span>
            </div>
            <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="shrink-0 text-muted-foreground group-hover:text-foreground transition-colors"
            />
        </Link>
    );
}
