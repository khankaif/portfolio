import { cn } from "@/lib/utils";

/**
 * The only block that may interrupt case-study prose.
 *
 * Demo, chart, screenshot, diagram, stat table — all of them are this: a
 * card with an optional header (title left, meta right) and an optional
 * caption underneath. Nothing else gets to invent its own box, which is the
 * whole reason the pages read as one thing.
 */
export default function Figure({
    title,
    subtitle,
    meta,
    caption,
    flush,
    className,
    children,
}: {
    title?: string;
    /** A second line under the title — what to do, or what you're looking at. */
    subtitle?: string;
    /** Right side of the header: mono metadata, or interactive controls. */
    meta?: React.ReactNode;
    /** Sits below the card, not inside it. Mono, like a plate caption. */
    caption?: React.ReactNode;
    /** Let the content reach the card edge, for images and framed screens. */
    flush?: boolean;
    className?: string;
    children: React.ReactNode;
}) {
    const hasHeader = Boolean(title || subtitle || meta);

    return (
        <figure className={cn("figure", className)}>
            <div className="surface">
                {hasHeader && (
                    <div className="flex flex-col gap-3 border-b border-border/60 bg-muted/30 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                            {title && <p className="text-small font-medium text-foreground">{title}</p>}
                            {subtitle && <p className="text-small text-muted-foreground">{subtitle}</p>}
                        </div>
                        {meta && <div className="flex flex-wrap items-center gap-2 sm:shrink-0">{meta}</div>}
                    </div>
                )}

                <div className={flush ? undefined : "figure-pad"}>{children}</div>
            </div>

            {caption && (
                <figcaption className="mt-2.5 max-w-prose font-mono text-micro text-muted-foreground">
                    {caption}
                </figcaption>
            )}
        </figure>
    );
}

/**
 * Outcome numbers: one bordered box divided by hairlines, never a row of
 * separate cards. Two columns, so give it an even count where you can.
 */
export function StatGrid({
    stats,
}: {
    stats: { value: string; label: string; sub?: string }[];
}) {
    return (
        <div className="figure surface grid grid-cols-1 sm:grid-cols-2">
            {stats.map((s, i) => (
                <div
                    key={s.label}
                    className={cn(
                        "figure-pad flex flex-col gap-1 border-border/60",
                        i > 0 && "border-t",
                        i < 2 && "sm:border-t-0",
                        i % 2 === 1 && "sm:border-l",
                    )}
                >
                    <p className="text-stat font-medium text-foreground tabular-nums">{s.value}</p>
                    <p className="text-small text-muted-foreground">{s.label}</p>
                    {s.sub && <p className="font-mono text-micro text-muted-foreground/70">{s.sub}</p>}
                </div>
            ))}
        </div>
    );
}
