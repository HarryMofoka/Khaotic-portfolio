import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Experiment {
    id: string;
    title: string;
    description: string;
    status: "WIP" | "LIVE" | "ARCHIVED";
    tags: string[];
    demoNote: string;
    defaultParam: number;
    paramLabel: string;
}

const EXPERIMENTS: Experiment[] = [
    {
        id: "noise-type",
        title: "Noise Typography",
        description:
            "Rendering text through generative noise fields. Each glyph reacts dynamically to turbulence intensity.",
        status: "LIVE",
        tags: ["canvas", "typography", "generative"],
        demoNote: "Adjust letter turbulence below to preview the generative kerning distortion.",
        defaultParam: 35,
        paramLabel: "Turbulence",
    },
    {
        id: "mood-engine",
        title: "Colour Mood Engine",
        description:
            "An adaptive palette system that shifts CSS custom properties across five distinct visual moods.",
        status: "LIVE",
        tags: ["CSS", "theming", "adaptive"],
        demoNote: "Try cycling the palette moods directly from the Menu overlay or adjusting accent hue below.",
        defaultParam: 15,
        paramLabel: "Hue Shift",
    },
    {
        id: "glitch-portraits",
        title: "Glitch Portraits",
        description:
            "Pixel-shifted RGB split portraits with controllable horizontal slice displacement.",
        status: "LIVE",
        tags: ["WebGL", "GLSL", "interactive"],
        demoNote: "Slide the RGB channel offset to test horizontal chromatic aberration.",
        defaultParam: 45,
        paramLabel: "RGB Split",
    },
    {
        id: "ink-physics",
        title: "Ink Physics",
        description:
            "Simulating ink spreading on parchment using alpha-fade compositing and velocity-scaled radii.",
        status: "ARCHIVED",
        tags: ["simulation", "canvas", "procedural"],
        demoNote: "Adjust ink viscosity to preview organic radial spread.",
        defaultParam: 55,
        paramLabel: "Viscosity",
    },
    {
        id: "audio-geometry",
        title: "Audio Geometry",
        description:
            "Translating Web Audio low-pass frequencies into live CSS harmonic waveform bars.",
        status: "WIP",
        tags: ["Web Audio", "synth", "realtime"],
        demoNote: "Adjust oscillator resonance to deform the harmonic bar array.",
        defaultParam: 60,
        paramLabel: "Resonance",
    },
];

const STATUS_COLOURS: Record<Experiment["status"], string> = {
    WIP: "bg-amber-500/20 text-amber-500 border-amber-500/30",
    LIVE: "bg-emerald-500/20 text-emerald-500 border-emerald-500/30",
    ARCHIVED: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
};

const TheLab: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [activeExp, setActiveExp] = useState<Experiment | null>(null);
    const [paramValue, setParamValue] = useState(40);

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const cards = sectionRef.current?.querySelectorAll(".lab-card");
        if (!cards || cards.length === 0 || reduced) return;

        gsap.set(cards, { opacity: 0, y: 40, scale: 0.96 });
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
                end: "center center",
                scrub: 0.8,
            },
        });
        tl.to(cards, { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.8, ease: "power3.out" });

        return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
        };
    }, []);

    useEffect(() => {
        if (!activeExp) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setActiveExp(null);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [activeExp]);

    return (
        <section
            ref={sectionRef}
            id="the-lab"
            className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 py-24 md:py-36"
        >
            <div className="mb-16 md:mb-20">
                <p className="font-sans text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] mb-3">
                    Experiments
                </p>
                <h2 className="font-display text-4xl md:text-6xl text-[var(--color-text)] leading-tight">
                    The Lab
                </h2>
                <p className="mt-4 font-sans text-sm md:text-base text-[var(--color-text-dim)] max-w-md">
                    Interactive prototypes and creative code sandboxes. Select any card to launch its live controls.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {EXPERIMENTS.map((exp, i) => (
                    <button
                        type="button"
                        key={exp.id}
                        onClick={() => {
                            setActiveExp(exp);
                            setParamValue(exp.defaultParam);
                        }}
                        className={`lab-card text-left group relative p-6 rounded-sm border border-[var(--color-border)] bg-[var(--color-surface)] backdrop-blur-sm hover:scale-[1.02] transition-all duration-500 cursor-pointer ${
                            i === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                        }`}
                        style={{ transform: `rotate(${((i * 123) % 4) - 2}deg)` }}
                    >
                        <span
                            className={`inline-block px-2 py-0.5 text-[10px] uppercase tracking-wider rounded-full border mb-4 ${STATUS_COLOURS[exp.status]}`}
                        >
                            {exp.status}
                        </span>
                        <h3 className="font-display text-xl md:text-2xl text-[var(--color-text)] mb-2 group-hover:text-[var(--color-accent)] transition-colors duration-300">
                            {exp.title}
                        </h3>
                        <p className="font-sans text-xs md:text-sm text-[var(--color-text-dim)] leading-relaxed mb-4">
                            {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {exp.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="font-mono text-[10px] text-[var(--color-text-dim)] border border-[var(--color-border)] px-2 py-0.5 rounded-full"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-accent)] group-hover:w-full transition-all duration-500" />
                    </button>
                ))}
            </div>

            {/* Interactive Experiment Sandbox Modal */}
            {activeExp && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="lab-modal-title"
                    onClick={() => setActiveExp(null)}
                    className="fixed inset-0 z-[120] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-lg rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 id="lab-modal-title" className="font-display text-2xl text-[var(--color-accent)]">
                                {activeExp.title}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setActiveExp(null)}
                                aria-label="Close experiment sandbox"
                                className="px-3 py-1 rounded-full border border-[var(--color-border)] text-xs uppercase cursor-pointer"
                            >
                                Close
                            </button>
                        </div>

                        <p className="text-sm text-[var(--color-text-dim)] mb-5">{activeExp.demoNote}</p>

                        <div className="h-36 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] flex items-center justify-center overflow-hidden mb-5">
                            <span
                                className="font-display text-3xl text-[var(--color-text)] transition-all duration-200 select-none"
                                style={{
                                    letterSpacing: `${(paramValue - 30) * 0.15}px`,
                                    transform: `skewX(${(paramValue - 50) * 0.35}deg) scale(${0.85 + paramValue * 0.005})`,
                                    textShadow: `${paramValue * 0.08}px 0 var(--color-accent), -${paramValue * 0.08}px 0 #00d4ff`,
                                }}
                            >
                                KHAOTIC
                            </span>
                        </div>

                        <label className="block text-xs font-mono uppercase tracking-wider text-[var(--color-text-dim)] mb-2">
                            {activeExp.paramLabel}: {paramValue}%
                        </label>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            value={paramValue}
                            onChange={(e) => setParamValue(Number(e.target.value))}
                            className="w-full accent-[var(--color-accent)]"
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default TheLab;
