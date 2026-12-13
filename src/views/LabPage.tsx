import React from "react";
import TheLab from "../components/TheLab";

const LabPage: React.FC = () => {
    return (
        <main className="pt-32 pb-24 px-6 md:px-12 bg-[var(--color-bg)] min-h-screen">
            <div className="max-w-7xl mx-auto">
                <header className="mb-16">
                    <h1 className="font-display text-6xl md:text-8xl text-[var(--color-text)] uppercase leading-none opacity-20 select-none">
                        Experiments
                    </h1>
                    <div className="mt-4 flex items-center gap-4">
                        <span className="w-12 h-px bg-[var(--color-accent)]" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-accent)]">
                            Zone 02: Interactive Sandbox
                        </span>
                    </div>
                </header>

                <TheLab />
            </div>
        </main>
    );
};

export default LabPage;
