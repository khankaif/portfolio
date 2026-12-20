export interface ProjectMeta {
    title: string;
    description: string;
    date: string;
    /** Position on the work and about pages; lower comes first. */
    order: number;
    role: string;
    team: string;
    timeline: string;
    url?: string;
    hero?: string;
    stack?: string[];
}

/** The published set. Everything else in content/projects stays a draft. */
const SLUGS = [
    "aethra",
    "univdiam-custom-portal",
    "zefyron-saas-platform",
    "diamond-ledger",
    "contextquant",
] as const;

export function getSlugs(): string[] {
    return [...SLUGS];
}

export async function getProject(slug: string) {
    if (!getSlugs().includes(slug)) return null;
    const mod = await import(`@/content/projects/${slug}.mdx`);
    return { slug, meta: mod.meta as ProjectMeta, Content: mod.default as React.ComponentType };
}

// By `order`, so the strongest work leads regardless of date.
export async function getProjects() {
    const all = await Promise.all(getSlugs().map(getProject));
    return all.filter((p) => p !== null).sort((a, b) => a.meta.order - b.meta.order);
}
