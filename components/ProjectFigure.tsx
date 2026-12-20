/**
 * Monochrome technical studies, one per case study. Drawn as hairline wireframes
 * with visible edges solid and hidden edges dashed, plus a little accent detail.
 * All motion lives in app/globals.css (.pfig-*) so these work with JS off.
 */

const SIZE = "w-[76px] h-[62px] sm:w-[112px] sm:h-[92px]";

function Svg({ children, label }: { children: React.ReactNode; label: string }) {
    return (
        <svg
            viewBox="0 0 112 92"
            role="img"
            aria-label={label}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`pfig ${SIZE} shrink-0 overflow-visible text-foreground/70`}
        >
            {children}
        </svg>
    );
}

const ACCENT = "var(--portfolio-accent)";

/** Round brilliant in perspective: table, crown facets, girdle, pavilion to the culet. */
function AethraFigure() {
    return (
        <Svg label="Wireframe study of a round brilliant diamond">
            <g className="pfig-draw">
                {/* girdle — front half solid, back half hidden */}
                <path d="M22 40 A34 11 0 0 0 90 40" />
                <path d="M22 40 A34 11 0 0 1 90 40" strokeDasharray="2.5 3" opacity={0.42} />
                {/* table */}
                <path d="M41 22 A15 5 0 0 0 71 22" />
                <path d="M41 22 A15 5 0 0 1 71 22" strokeDasharray="2.5 3" opacity={0.42} />
                {/* crown mains, front */}
                <path d="M90 40 L71 22 M80 47.8 L66.6 25.5 M56 51 L56 27 M32 47.8 L45.4 25.5 M22 40 L41 22" />
                {/* crown stars, front */}
                <path d="M71 22 L80 47.8 M66.6 25.5 L56 51 M56 27 L32 47.8 M45.4 25.5 L22 40" opacity={0.5} />
                {/* crown mains, hidden */}
                <path
                    d="M32 32.2 L45.4 18.5 M56 29 L56 17 M80 32.2 L66.6 18.5"
                    strokeDasharray="2.5 3"
                    opacity={0.35}
                />
                {/* pavilion */}
                <path d="M22 40 L56 78 M90 40 L56 78 M80 47.8 L56 78 M32 47.8 L56 78" />
                <path d="M56 51 L56 78" opacity={0.5} />
                <path d="M32 32.2 L56 78 M80 32.2 L56 78" strokeDasharray="2.5 3" opacity={0.3} />
            </g>
            {/* glint */}
            <g className="pfig-glint" stroke={ACCENT} strokeWidth={1.1}>
                <path d="M63 18.5 L63 25 M59.7 21.7 L66.3 21.7" />
            </g>
            <path className="pfig-sweep" d="M45.4 25.5 L56 51" stroke={ACCENT} strokeWidth={1.2} />
        </Svg>
    );
}

/** Three isometric component layers, exploded, each with an inset grid. */
function ZefyronFigure() {
    // half-width 34, half-height 13, extruded 3.5 down
    const layer = (cy: number, cls: string, accent: boolean) => (
        <g className={cls} key={cy}>
            <path d={`M22 ${cy} L56 ${cy - 13} L90 ${cy} L56 ${cy + 13} Z`} />
            {/* thickness */}
            <path
                d={`M22 ${cy} L22 ${cy + 3.5} L56 ${cy + 16.5} L90 ${cy + 3.5} L90 ${cy} M56 ${cy + 13} L56 ${cy + 16.5}`}
                opacity={0.45}
            />
            {/* inset grid */}
            <g opacity={0.4} strokeWidth={0.75}>
                <path
                    d={`M39.4 ${cy - 4.3} L72.6 ${cy - 4.3} M35.6 ${cy + 2.6} L76.4 ${cy + 2.6}`}
                    strokeDasharray="2 2.5"
                />
                <path d={`M43 ${cy - 6.7} L43 ${cy + 6.7} M69 ${cy - 6.7} L69 ${cy + 6.7}`} strokeDasharray="2 2.5" />
            </g>
            {accent ? <path d={`M56 ${cy - 5} L62 ${cy - 2.7} L56 ${cy - 0.4} L50 ${cy - 2.7} Z`} stroke={ACCENT} /> : null}
        </g>
    );

    return (
        <Svg label="Exploded isometric study of three component layers">
            {layer(20, "pfig-layer pfig-layer-top", false)}
            {layer(46, "pfig-layer pfig-layer-mid", true)}
            {layer(72, "pfig-layer pfig-layer-base", false)}
        </Svg>
    );
}

/** Engagement ring at an angle, with a raised four-prong setting. */
function UnivDiamFigure() {
    return (
        <Svg label="Wireframe study of an engagement ring with a raised setting">
            <g className="pfig-draw">
                {/* band, outer and inner walls; far side of the hole reads as hidden */}
                <ellipse cx={56} cy={62} rx={27} ry={16} />
                <path d="M35.5 62 A21 11 0 0 0 76.5 62" opacity={0.6} />
                <path d="M35.5 62 A21 11 0 0 1 76.5 62" strokeDasharray="2.5 3" opacity={0.38} />
                <path d="M29 62 L35.5 62 M83 62 L76.5 62" opacity={0.5} />
                {/* shoulders rising into the setting */}
                <path d="M39 51.5 C44 42 48 38 50 34.5 M73 51.5 C68 42 64 38 62 34.5" />
                {/* prongs */}
                <path d="M50 34.5 L49 29 M62 34.5 L63 29" />
                <path d="M55.5 36.5 L55.5 31" strokeDasharray="2 2.5" opacity={0.45} />
                {/* stone */}
                <path d="M47 28 A9 4.5 0 0 0 65 28" />
                <path d="M47 28 A9 4.5 0 0 1 65 28" strokeDasharray="2.5 3" opacity={0.42} />
                <path d="M52 26.5 A4 2 0 0 0 60 26.5" opacity={0.65} />
                <path d="M52 26.5 A4 2 0 0 1 60 26.5" strokeDasharray="2 2" opacity={0.35} />
                <path d="M47 28 L52 26.5 M65 28 L60 26.5 M56 32.5 L56 24.5" opacity={0.55} />
                <path d="M47 28 L56 36.5 M65 28 L56 36.5" opacity={0.5} />
            </g>
            <g className="pfig-glint" stroke={ACCENT} strokeWidth={1.1}>
                <path d="M62 21 L62 26.5 M59 23.7 L65 23.7" />
            </g>
        </Svg>
    );
}

/** Append-only ledger: a stack of posted pages, newest rule picked out in accent. */
function LedgerFigure() {
    return (
        <Svg label="Wireframe study of a stack of ledger pages seen from above">
            <g className="pfig-draw">
                {/* top page */}
                <path d="M18 44 L56 26 L94 44 L56 62 Z" />
                {/* the stack beneath it — posted entries, no longer editable */}
                <path d="M18 44 L18 56 L56 74 L94 56 L94 44" opacity={0.55} />
                <path d="M56 62 L56 74" opacity={0.45} />
                <path d="M18 48 L56 66 M94 48 L56 66" opacity={0.3} />
                <path d="M18 52 L56 70 M94 52 L56 70" opacity={0.3} />
                {/* ruled entries on the open page */}
                <g opacity={0.45} strokeWidth={0.75} strokeDasharray="2 2.5">
                    <path d="M27.5 39.5 l26.6 12.6" />
                    <path d="M35.1 35.9 l26.6 12.6" />
                </g>
            </g>
            {/* the entry just posted */}
            <path className="pfig-sweep" d="M42.7 32.3 l26.6 12.6" stroke={ACCENT} strokeWidth={1.2} />
            <g className="pfig-glint" stroke={ACCENT} strokeWidth={1.1}>
                <path d="M74 24 L74 30 M70.7 27 L77.3 27" />
            </g>
        </Svg>
    );
}

/** A tool result falling through an aperture: wide in, narrow out. */
function ContextQuantFigure() {
    return (
        <Svg label="Wireframe study of a wide funnel narrowing to a spout">
            {/* records going in */}
            <g opacity={0.4} strokeWidth={0.75}>
                <path d="M38 5 L74 5" strokeDasharray="2 2.5" />
                <path d="M32 11 L80 11" strokeDasharray="2 2.5" />
            </g>
            <g className="pfig-draw">
                {/* mouth */}
                <path d="M22 24 A34 11 0 0 0 90 24" />
                <path d="M22 24 A34 11 0 0 1 90 24" strokeDasharray="2.5 3" opacity={0.42} />
                {/* converging walls */}
                <path d="M22 24 L46 58 M90 24 L66 58" />
                <path d="M56 35 L56 58" strokeDasharray="2 2.5" opacity={0.3} />
                {/* throat */}
                <path d="M46 58 A10 3.5 0 0 0 66 58" />
                <path d="M46 58 A10 3.5 0 0 1 66 58" strokeDasharray="2.5 3" opacity={0.4} />
                {/* spout */}
                <path d="M48 58 L48 70 M64 58 L64 70" opacity={0.6} />
                <path d="M48 70 A8 3 0 0 0 64 70" opacity={0.6} />
                <path d="M48 70 A8 3 0 0 1 64 70" strokeDasharray="2 2.5" opacity={0.3} />
            </g>
            {/* what comes out, and the note saying what did not */}
            <g className="pfig-sweep" stroke={ACCENT} strokeWidth={1.2}>
                <path d="M50 79 L62 79 M52 86 L60 86" />
            </g>
        </Svg>
    );
}

const FIGURES: Record<string, () => React.ReactElement> = {
    aethra: AethraFigure,
    "zefyron-saas-platform": ZefyronFigure,
    "univdiam-custom-portal": UnivDiamFigure,
    "diamond-ledger": LedgerFigure,
    contextquant: ContextQuantFigure,
};

export default function ProjectFigure({ slug }: { slug: string }) {
    const Figure = FIGURES[slug];
    return Figure ? <Figure /> : null;
}
