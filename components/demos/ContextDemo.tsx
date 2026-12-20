"use client";

import { useState } from "react";
import DemoFrame, { DemoToggle } from "@/components/demos/DemoFrame";
import { cn } from "@/lib/utils";

/**
 * The argument of the project in one figure: cutting a tool result is the easy
 * half. The three states are the three ways a proxy can behave, and the answer
 * line is what a model actually said in each case.
 */
const RAW_TOKENS = 70_000;
const CUT_TOKENS = 8_200;

type Field = { name: string; sample: string; kept: boolean };

const FIELDS: Field[] = [
    { name: "number", sample: "412", kept: true },
    { name: "title", sample: '"Token refresh races on 401"', kept: true },
    { name: "state", sample: '"open"', kept: true },
    { name: "assignee", sample: "null", kept: true },
    { name: "body", sample: '"When two requests get a 401 at the…"', kept: false },
    { name: "user.*", sample: "18 fields, same 4 authors repeated", kept: false },
    { name: "*_url", sample: "~60 API links per issue", kept: false },
];

export default function ContextDemo() {
    const [compress, setCompress] = useState(false);
    const [declare, setDeclare] = useState(true);

    const tokens = compress ? CUT_TOKENS : RAW_TOKENS;
    const silent = compress && !declare;

    const answer = !compress
        ? { text: "Correct — but 70,000 tokens of context are gone, every turn.", tone: "warn" as const }
        : silent
          ? { text: '"The body says the refresh lock is missing." — invented. The field was never there.', tone: "bad" as const }
          : { text: '"Not shown. Call contextquant_more for the body of #412."', tone: "good" as const };

    return (
        <DemoFrame
            title="One GitHub search, 30 issues"
            hint="Ask the agent: what does issue #412's body say?"
            controls={
                <>
                    <DemoToggle label="Compress" checked={compress} onChange={setCompress} />
                    <DemoToggle label="Declare the cut" checked={declare} onChange={setDeclare} />
                </>
            }
        >
            <div className="flex flex-col gap-5" aria-live="polite">
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                        <span className="text-small text-muted-foreground">Tokens reaching the agent</span>
                        <span
                            className={cn(
                                "font-mono text-small tabular-nums",
                                compress ? "text-[var(--portfolio-accent)]" : "text-foreground",
                            )}
                        >
                            {tokens.toLocaleString("en-US")}
                        </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted/70 overflow-hidden">
                        <div
                            className={cn(
                                "h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none",
                                compress ? "bg-[var(--portfolio-accent)]" : "bg-foreground/55",
                            )}
                            style={{ width: `${(tokens / RAW_TOKENS) * 100}%` }}
                        />
                    </div>
                </div>

                <ul className="figure-bar flex flex-col gap-1">
                    {FIELDS.map((f) => {
                        const dropped = compress && !f.kept;
                        return (
                            <li
                                key={f.name}
                                className={cn(
                                    "grid grid-cols-[1.25rem_7rem_1fr] items-baseline gap-2 font-mono text-[12px] leading-relaxed transition-opacity",
                                    dropped && "opacity-40",
                                )}
                            >
                                <span className="text-muted-foreground select-none">{dropped ? "−" : "·"}</span>
                                <span className="text-foreground">{f.name}</span>
                                <span className={cn("truncate text-muted-foreground", dropped && "line-through")}>
                                    {f.sample}
                                </span>
                            </li>
                        );
                    })}
                </ul>

                {compress && (
                    <pre className="figure-bar overflow-x-auto font-mono text-[12px] leading-relaxed text-foreground/80">
                        {declare
                            ? "// 30 records. Omitted: body, user.*, *_url.\n// Recover any of them with contextquant_more."
                            : "// (no header — the agent is not told anything was removed)"}
                    </pre>
                )}

                <p
                    className={cn(
                        "text-small",
                        answer.tone === "bad"
                            ? "text-red-500"
                            : answer.tone === "good"
                              ? "text-[var(--portfolio-accent)]"
                              : "text-muted-foreground",
                    )}
                >
                    {answer.text}
                </p>
            </div>
        </DemoFrame>
    );
}
