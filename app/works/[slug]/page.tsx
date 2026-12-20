import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, getProjects, getSlugs } from "@/lib/projects";
import { ScrollReveal } from "@/components/ScrollReveal";
import PageShell from "@/components/layout/PageShell";
import Toc from "@/components/motion/Toc";

export const dynamicParams = false;

export function generateStaticParams() {
    return getSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const project = await getProject((await params).slug);
    return project ? { title: project.meta.title, description: project.meta.description } : {};
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = await getProject(slug);
    if (!project) notFound();

    const { meta: m, Content } = project;
    const allProjects = (await getProjects()).map((p) => ({ slug: p.slug, title: p.meta.title }));
    const currentIndex = allProjects.findIndex((item) => item.slug === slug);
    const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
    const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

    return (
        <PageShell width="content">
            <Toc />
            <article className="w-full flex flex-col gap-8 sm:gap-10">
                <ScrollReveal>
                    <header className="flex flex-col gap-4 max-w-prose">
                        <span className="font-mono text-micro uppercase text-muted-foreground">
                            Case study / {m.role} · {m.timeline}
                        </span>

                        <h1 className="text-display font-medium text-foreground">{m.title}</h1>

                        <p className="text-body text-muted-foreground">{m.description}</p>

                        {m.stack && (
                            <p className="mt-1 font-mono text-micro uppercase text-muted-foreground">
                                {m.stack.join(" · ")}
                            </p>
                        )}
                    </header>
                </ScrollReveal>

                <div>
                    <Content />
                </div>

                {m.url && (
                    <ScrollReveal>
                        <a
                            href={m.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 text-small font-medium text-foreground hover:text-muted-foreground transition-colors"
                        >
                            Visit live project
                            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    </ScrollReveal>
                )}
            </article>

            <nav className="w-full flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {prevProject ? (
                        <Link
                            href={`/works/${prevProject.slug}`}
                            className="surface figure-pad group flex flex-col gap-1 min-w-0 no-underline hover:bg-muted/30 transition-colors"
                        >
                            <span className="font-mono text-micro uppercase text-muted-foreground">← Previous</span>
                            <span className="text-small font-medium text-foreground truncate">{prevProject.title}</span>
                        </Link>
                    ) : (
                        <div className="hidden sm:block" />
                    )}

                    {nextProject ? (
                        <Link
                            href={`/works/${nextProject.slug}`}
                            className="surface figure-pad group flex flex-col gap-1 text-right min-w-0 no-underline hover:bg-muted/30 transition-colors"
                        >
                            <span className="font-mono text-micro uppercase text-muted-foreground">Next →</span>
                            <span className="text-small font-medium text-foreground truncate">{nextProject.title}</span>
                        </Link>
                    ) : (
                        <div className="hidden sm:block" />
                    )}
                </div>

                <Link
                    href="/works"
                    className="self-center font-mono text-micro uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                    All work
                </Link>
            </nav>
        </PageShell>
    );
}
