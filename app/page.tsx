import Hero from "@/components/Hero";
import { getProjects } from "@/lib/projects";

export default async function Home() {
    const projects = await getProjects();

    return (
        <main className="bg-background">
            <Hero projects={projects.map(({ slug, meta }) => ({ slug, title: meta.title }))} />
        </main>
    );
}
