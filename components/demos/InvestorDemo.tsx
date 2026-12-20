"use client";

import { useState } from "react";
import DemoFrame, { DemoButton } from "@/components/demos/DemoFrame";
import { cn } from "@/lib/utils";

/**
 * An illustration of the investor-filter interaction, rebuilt from scratch with
 * invented sample rows. The real product is under NDA, so nothing here is a
 * screenshot or real data.
 */
type Investor = { name: string; stage: string; region: string; cheque: string };

const SAMPLE: Investor[] = [
    { name: "Northbridge Ventures", stage: "Seed", region: "Europe", cheque: "€250K – €1M" },
    { name: "Fabrik Capital", stage: "Seed", region: "Europe", cheque: "€100K – €500K" },
    { name: "Kestrel Partners", stage: "Series A", region: "Europe", cheque: "€2M – €6M" },
    { name: "Marigold Fund", stage: "Series A", region: "India", cheque: "$1M – $4M" },
    { name: "Ardent Angels", stage: "Pre-seed", region: "India", cheque: "$25K – $150K" },
    { name: "Tessellate Group", stage: "Series A", region: "North America", cheque: "$3M – $8M" },
];

const STAGES = ["Pre-seed", "Seed", "Series A"];
const REGIONS = ["Europe", "India", "North America"];

export default function InvestorDemo() {
    const [stage, setStage] = useState<string | null>(null);
    const [region, setRegion] = useState<string | null>(null);

    const results = SAMPLE.filter((i) => (!stage || i.stage === stage) && (!region || i.region === region));
    const filtered = stage !== null || region !== null;

    return (
        <DemoFrame
            title="Investor filter, illustration"
            hint="Rebuilt with sample rows. The shipped screens are under NDA."
            controls={
                <DemoButton
                    onClick={() => {
                        setStage(null);
                        setRegion(null);
                    }}
                    disabled={!filtered}
                >
                    Clear
                </DemoButton>
            }
        >
            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-3">
                    <FilterRow label="Stage" options={STAGES} value={stage} onChange={setStage} />
                    <FilterRow label="Region" options={REGIONS} value={region} onChange={setRegion} />
                </div>

                <p aria-live="polite" className="font-mono text-micro uppercase text-muted-foreground">
                    {results.length} of {SAMPLE.length} sample profiles
                </p>

                {results.length === 0 ? (
                    <div className="rounded-sm border border-dashed border-border px-4 py-6 text-center">
                        <p className="text-body text-foreground">No investors match this combination</p>
                        <p className="text-small text-muted-foreground">Widen the stage or the region to see results.</p>
                    </div>
                ) : (
                    <ul className="flex flex-col">
                        {results.map((i) => (
                            <li
                                key={i.name}
                                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-t border-border/60 py-2.5 first:border-t-0"
                            >
                                <span className="text-body text-foreground">{i.name}</span>
                                <span className="font-mono text-micro uppercase text-muted-foreground">
                                    {i.stage} · {i.region} · {i.cheque}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </DemoFrame>
    );
}

function FilterRow({
    label,
    options,
    value,
    onChange,
}: {
    label: string;
    options: string[];
    value: string | null;
    onChange: (v: string | null) => void;
}) {
    return (
        <div className="flex flex-wrap items-center gap-2">
            <span className="w-14 font-mono text-micro uppercase text-muted-foreground">{label}</span>
            {options.map((o) => {
                const on = value === o;
                return (
                    <button
                        key={o}
                        type="button"
                        aria-pressed={on}
                        onClick={() => onChange(on ? null : o)}
                        className={cn(
                            "h-7 px-3 rounded-full text-small transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--portfolio-accent)]",
                            on
                                ? "bg-foreground text-background"
                                : "border border-border text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                    >
                        {o}
                    </button>
                );
            })}
        </div>
    );
}
