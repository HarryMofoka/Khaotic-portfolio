import React, { useEffect, useRef, useCallback } from "react";
import { Icon } from "@iconify/react";
import gsap from "gsap";
import { PROJECTS } from "../data/projects";

interface ProjectModalProps {
    isVisible: boolean;
    projectIndex: number | null;
    onClose: () => void;
    onNextProject?: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({
    isVisible,
    projectIndex,
    onClose,
    onNextProject,
}) => {
    const project =
        projectIndex !== null && projectIndex >= 0 && projectIndex < PROJECTS.length
            ? PROJECTS[projectIndex]
            : null;

    const modalRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLSpanElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const handleClose = useCallback(() => {
        const modal = modalRef.current;
        if (!modal) {
            onClose();
            return;
        }
        gsap.to(modal, {
            y: "100%",
            duration: 0.45,
            ease: "power3.inOut",
            onComplete: () => {
                modal.style.display = "none";
                onClose();
            },
        });
    }, [onClose]);

    useEffect(() => {
        const modal = modalRef.current;
        if (!modal || !project || !isVisible) return;

        modal.style.display = "block";
        gsap.fromTo(modal, { y: "100%", opacity: 0.8 }, { y: "0%", opacity: 1, duration: 0.55, ease: "power3.out" });
        gsap.fromTo(
            [titleRef.current, subtitleRef.current, contentRef.current],
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, delay: 0.15, stagger: 0.08, ease: "power3.out" },
        );

        if (scrollRef.current) {
            scrollRef.current.scrollTop = 0;
        }
    }, [project, isVisible]);

    useEffect(() => {
        if (!isVisible) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") handleClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isVisible, handleClose]);

    const handleNext = () => {
        if (onNextProject) {
            onNextProject();
            if (scrollRef.current) scrollRef.current.scrollTop = 0;
        } else {
            handleClose();
        }
    };

    const effectiveVisibility = isVisible && Boolean(project);

    return (
        <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className={`fixed inset-0 z-[110] w-full h-full bg-[var(--color-bg)] transition-colors duration-500 overflow-hidden ${
                effectiveVisibility ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
            style={{ visibility: effectiveVisibility ? "visible" : "hidden" }}
        >
            <div className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between z-[110] pointer-events-none">
                <span className="text-[var(--color-text-dim)] font-display text-xl rotate-3 pointer-events-auto">
                    Case Study
                </span>
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close case study modal"
                    className="group flex items-center gap-2 text-[var(--color-text-dim)] hover:text-[var(--color-accent)] transition-colors cursor-pointer pointer-events-auto bg-[var(--color-surface)]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[var(--color-border)]"
                >
                    <span className="uppercase tracking-widest text-xs font-sans font-semibold">Close</span>
                    <Icon
                        icon="lucide:x"
                        width={16}
                        className="group-hover:rotate-90 transition-transform duration-300"
                    />
                </button>
            </div>

            <div
                ref={scrollRef}
                className="absolute inset-0 w-full h-full overflow-y-auto overscroll-contain z-[105] bg-[var(--color-bg)]"
                data-lenis-prevent
            >
                <div className="w-full h-[75vh] relative">
                    {project?.modalImage && (
                        <img
                            src={project.modalImage}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-transparent opacity-95" />

                    <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 pb-12">
                        <div className="overflow-hidden">
                            <h2
                                id="project-modal-title"
                                ref={titleRef}
                                className="font-display text-4xl md:text-7xl text-[var(--color-text)] transform -rotate-1 origin-bottom-left drop-shadow-2xl"
                            >
                                {project?.title}
                            </h2>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-3 items-center">
                            <span
                                ref={subtitleRef}
                                className="px-3 py-1 border border-[var(--color-border)] rounded-full text-xs font-sans uppercase tracking-widest text-[var(--color-text-dim)] backdrop-blur-sm"
                            >
                                {project?.subtitle}
                            </span>
                            {project?.repoUrl && (
                                <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-1 rounded-full bg-[var(--color-accent)] text-white text-xs font-sans uppercase tracking-widest hover:opacity-90 transition-opacity"
                                >
                                    View on GitHub ↗
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div
                    ref={contentRef}
                    className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 md:grid-cols-12 gap-16 text-[var(--color-text)]"
                >
                    <div className="md:col-span-7 flex flex-col gap-8">
                        <h3 className="font-display text-3xl text-[var(--color-accent)] -rotate-1">
                            The Story
                        </h3>
                        <p className="font-sans text-lg md:text-xl leading-relaxed text-[var(--color-text-dim)] font-light whitespace-pre-wrap">
                            {project?.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 w-full">
                            {project?.galleryImages.map((item, idx) => (
                                <figure
                                    key={item.src}
                                    className={`rounded border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden ${
                                        idx === 1 ? "sm:mt-10" : ""
                                    }`}
                                >
                                    <img
                                        src={item.src}
                                        alt={item.caption}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full aspect-[4/3] object-cover"
                                    />
                                    <figcaption className="p-3 text-xs font-mono text-[var(--color-text-dim)]">
                                        {item.caption}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-5 flex flex-col gap-8 sticky top-24 h-fit">
                        <h3 className="font-display text-3xl text-[var(--color-text)] rotate-1">
                            Credits
                        </h3>

                        <div className="flex flex-col border-t border-[var(--color-border)]">
                            {project?.credits.map((credit, i) => (
                                <div
                                    key={i}
                                    className="flex justify-between items-center py-4 border-b border-[var(--color-border)] group hover:bg-[var(--color-surface)] transition-colors px-2"
                                >
                                    <span className="text-[var(--color-text-dim)] text-xs uppercase tracking-widest font-sans">
                                        {credit.role}
                                    </span>
                                    <span className="text-[var(--color-text)] font-display text-lg tracking-wide">
                                        {credit.name}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 p-6 border border-[var(--color-border)] rounded-lg bg-[var(--color-surface)]">
                            <span className="font-display text-xl block mb-3 text-[var(--color-accent)]">
                                Tech Specs
                            </span>
                            <ul className="font-sans text-sm text-[var(--color-text-dim)] space-y-2 font-mono">
                                {project?.techSpecs.map((spec) => (
                                    <li key={spec}>• {spec}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="w-full py-24 flex justify-center border-t border-[var(--color-border)] mt-12 bg-[var(--color-bg)]">
                    <button type="button" onClick={handleNext} className="group relative cursor-pointer">
                        <span className="font-display text-4xl md:text-6xl text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                            Next Story →
                        </span>
                        <div className="h-1 w-0 bg-[var(--color-accent)] group-hover:w-full transition-all duration-300 mt-2" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProjectModal;
