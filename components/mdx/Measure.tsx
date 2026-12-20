import Figure from "@/components/mdx/Figure";
import { cn } from "@/lib/utils";

/**
 * One horizontal bar on a shared scale. Shared by the static <Measure />
 * figures below and the interactive PricingDemo, so a measurement reads the
 * same way wherever it appears.
 */
export function Bar({
    name,
    value,
    scale,
    display,
    accent,
}: {
    name: string;
    value: number;
    scale: number;
    display: string;
    accent?: boolean;
}) {
    // Floor the width so a 2.3-against-149 bar is still visible.
    const pct = Math.max((value / scale) * 100, 1.5);

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3">
                <span className="text-small text-muted-foreground">{name}</span>
                <span
                    className={cn(
                        "font-mono text-small tabular-nums",
                        accent ? "text-[var(--portfolio-accent)]" : "text-foreground",
                    )}
                >
                    {display}
                </span>
            </div>
            <div className="h-2 rounded-full bg-muted/70 overflow-hidden">
                <div
                    className={cn(
                        "h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none",
                        accent ? "bg-[var(--portfolio-accent)]" : "bg-foreground/55",
                    )}
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}

export interface MeasureRow {
    name: string;
    value: number;
    /** What to print — keeps units and formatting out of this component. */
    display: string;
}

/**
 * A static measurement figure for case-study prose: a caption, two or three
 * bars on one scale, and an optional footnote. For anything the reader should
 * be able to switch between, use a demo in components/demos instead.
 */
export default function Measure({
    caption,
    note,
    rows,
    footer,
}: {
    caption: string;
    note?: string;
    rows: MeasureRow[];
    footer?: string;
}) {
    const scale = Math.max(...rows.map((r) => r.value));

    return (
        <Figure title={caption} meta={note && <span className="font-mono text-micro uppercase text-muted-foreground">{note}</span>} caption={footer}>
            <div className="flex flex-col gap-4">
                {rows.map((row, i) => (
                    <Bar key={row.name} {...row} scale={scale} accent={i === rows.length - 1} />
                ))}
            </div>
        </Figure>
    );
}
