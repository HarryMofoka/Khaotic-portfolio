import React, { useEffect, useRef, useCallback } from "react";

/**
 * CustomCursor — Context-aware cursor with theme-safe ink trail.
 * Uses event delegation (zero duplicate listeners on DOM mutations)
 * and `destination-out` alpha fading so all 5 moods (including "ghost" light mode)
 * render crisply without dark box artifacts.
 */
const CustomCursor: React.FC = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);
    const trailCanvasRef = useRef<HTMLCanvasElement>(null);
    const mousePos = useRef({ x: -100, y: -100 });
    const cursorPos = useRef({ x: -100, y: -100 });
    const rafId = useRef<number>(0);

    const setCursorState = useCallback((state: string, label?: string) => {
        if (!cursorRef.current || !labelRef.current) return;
        cursorRef.current.className = "custom-cursor";
        if (state !== "default") {
            cursorRef.current.classList.add(`cursor-${state}`);
        }
        labelRef.current.textContent = label || "";
    }, []);

    useEffect(() => {
        const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;

        if (isTouch || reducedMotion || !finePointer) {
            if (cursorRef.current) cursorRef.current.style.display = "none";
            if (trailCanvasRef.current) trailCanvasRef.current.style.display = "none";
            return;
        }

        const trailCanvas = trailCanvasRef.current;
        const trailCtx = trailCanvas?.getContext("2d");
        const accentRef = { r: 255, g: 61, b: 0 };

        const updateAccentColor = () => {
            const style = getComputedStyle(document.body);
            const color = style.getPropertyValue("--color-accent").trim();
            const match = color.match(/\d+/g);
            if (match && match.length >= 3) {
                accentRef.r = Number(match[0]);
                accentRef.g = Number(match[1]);
                accentRef.b = Number(match[2]);
            } else if (color.startsWith("#")) {
                let hex = color;
                if (hex.length === 4) {
                    hex = `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
                }
                accentRef.r = parseInt(hex.slice(1, 3), 16) || 255;
                accentRef.g = parseInt(hex.slice(3, 5), 16) || 61;
                accentRef.b = parseInt(hex.slice(5, 7), 16) || 0;
            }
        };
        updateAccentColor();

        const resizeTrailCanvas = () => {
            if (!trailCanvas) return;
            trailCanvas.width = window.innerWidth;
            trailCanvas.height = window.innerHeight;
        };
        resizeTrailCanvas();
        window.addEventListener("resize", resizeTrailCanvas);

        const handleMouseMove = (e: MouseEvent) => {
            mousePos.current.x = e.clientX;
            mousePos.current.y = e.clientY;
        };

        // Delegated hover detection — zero listener leaks across route/DOM changes
        const handlePointerOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (!target) return;
            if (target.closest(".project-wrapper img, .project-wrapper video")) {
                setCursorState("view", "VIEW");
            } else if (target.closest(".lab-card")) {
                setCursorState("lab");
            } else if (target.closest(".nav-link, a, button, .film-card")) {
                setCursorState("hovered");
            } else {
                setCursorState("default");
            }
        };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseover", handlePointerOver);

        let frameCount = 0;
        const animate = () => {
            const dx = mousePos.current.x - cursorPos.current.x;
            const dy = mousePos.current.y - cursorPos.current.y;
            cursorPos.current.x += dx * 0.16;
            cursorPos.current.y += dy * 0.16;

            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${cursorPos.current.x}px, ${cursorPos.current.y}px) translate(-50%, -50%)`;
            }

            if (trailCtx && trailCanvas && frameCount % 2 === 0) {
                // Fade previous ink strokes to transparent so light ("ghost") & dark moods both work cleanly
                trailCtx.globalCompositeOperation = "destination-out";
                trailCtx.fillStyle = "rgba(0, 0, 0, 0.08)";
                trailCtx.fillRect(0, 0, trailCanvas.width, trailCanvas.height);

                trailCtx.globalCompositeOperation = "source-over";
                const speed = Math.hypot(dx, dy);
                if (speed > 0.3) {
                    const radius = Math.min(3 + speed * 0.08, 8);
                    trailCtx.beginPath();
                    trailCtx.arc(cursorPos.current.x, cursorPos.current.y, radius, 0, Math.PI * 2);
                    trailCtx.fillStyle = `rgba(${accentRef.r}, ${accentRef.g}, ${accentRef.b}, 0.18)`;
                    trailCtx.fill();
                }
            }

            frameCount++;
            rafId.current = requestAnimationFrame(animate);
        };

        rafId.current = requestAnimationFrame(animate);

        const moodObserver = new MutationObserver(() => updateAccentColor());
        moodObserver.observe(document.body, { attributes: true, attributeFilter: ["data-mood"] });
        moodObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mood"] });

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseover", handlePointerOver);
            window.removeEventListener("resize", resizeTrailCanvas);
            cancelAnimationFrame(rafId.current);
            moodObserver.disconnect();
        };
    }, [setCursorState]);

    return (
        <>
            <canvas
                ref={trailCanvasRef}
                aria-hidden="true"
                className="fixed inset-0 pointer-events-none z-[9998]"
            />
            <div ref={cursorRef} aria-hidden="true" className="custom-cursor">
                <span
                    ref={labelRef}
                    className="absolute inset-0 flex items-center justify-center text-[8px] font-sans uppercase tracking-widest text-[var(--color-bg)] mix-blend-difference font-bold"
                />
            </div>
        </>
    );
};

export default CustomCursor;
