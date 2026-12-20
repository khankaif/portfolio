"use client";

import { useState } from "react";
import DemoFrame from "@/components/demos/DemoFrame";
import { Bar } from "@/components/mdx/Measure";
import { cn } from "@/lib/utils";

/**
 * The three timings I measured on the 5,195-design catalogue load test.
 * Each case keeps its own scale, so the two bars in a comparison are
 * directly readable against each other.
 */
const CASES = [
    {
        id: "diamond",
        short: "Diamond",
        label: "Diamond cost preview",
        note: "4,907 designs checked before · 192 after",
        before: 149,
        after: 2.3,
    },
    {
        id: "metal",
        short: "Metal",
        label: "Metal rate preview",
        note: "Metal rate change across the catalog",
        before: 146,
        after: 57,
    },
    {
        id: "reprice",
        short: "Full catalog",
        label: "Full reprice, nothing to write",
        note: "Recalculation without price writes",
        before: 531,
        after: 141,
    },
] as const;

const fmt = (s: number) => (s < 10 ? `${s.toFixed(1)}s` : `${Math.round(s)}s`);

export default function PricingDemo() {
    const [active, setActive] = useState(0);
    const c = CASES[active];
    const scale = c.before;

    return (
        <DemoFrame
            title="Load test, 5,195 designs"
            hint="Switch between three tests on the same catalog."
            controls={CASES.map((item, i) => (
                <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                    className={cn(
                        "h-8 px-3 rounded-sm text-small font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--portfolio-accent)]",
                        i === active
                            ? "bg-foreground text-background"
                            : "border border-border text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                >
                    {item.short}
                </button>
            ))}
        >
            <div className="flex flex-col gap-5" aria-live="polite">
                <div>
                    <p className="text-body text-foreground">{c.label}</p>
                    <p className="font-mono text-micro uppercase text-muted-foreground">{c.note}</p>
                </div>

                <div className="flex flex-col gap-4">
                    <Bar name="Before" value={c.before} scale={scale} display={fmt(c.before)} />
                    <Bar name="After" value={c.after} scale={scale} display={fmt(c.after)} accent />
                </div>

                <p className="font-mono text-micro uppercase text-muted-foreground">
                    Shared scale, 0 to {fmt(scale)}
                </p>
            </div>
        </DemoFrame>
    );
}
