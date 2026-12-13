import React, { useState, useEffect, useCallback, useRef } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Components */
import Navbar from "./components/Navbar";
import MenuOverlay from "./components/MenuOverlay";
import CustomCursor from "./components/CustomCursor";
import NoiseOverlay from "./components/NoiseOverlay";
import ProjectModal from "./components/ProjectModal";
import AmbientSound from "./components/AmbientSound";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import { PROJECTS } from "./data/projects";

/* Views */
import HomeView from "./views/HomeView";
import WorkPage from "./views/WorkPage";
import LabPage from "./views/LabPage";
import AboutPage from "./views/AboutPage";
import ContactPage from "./views/ContactPage";

gsap.registerPlugin(ScrollTrigger);

const ScrollToTop = ({ lenisRef }: { lenisRef: React.RefObject<Lenis | null> }) => {
    const { pathname } = useLocation();

    useEffect(() => {
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
        window.scrollTo(0, 0);
        lenisRef.current?.scrollTo(0, { immediate: true });
    }, [pathname, lenisRef]);

    return null;
};

const NotFoundView: React.FC = () => (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[var(--color-bg)] text-[var(--color-text)]">
        <span className="font-mono text-xs uppercase tracking-[0.4em] text-[var(--color-accent)] mb-4">
            Error 404
        </span>
        <h1 className="font-display text-5xl md:text-7xl mb-6">Signal Lost</h1>
        <p className="font-sans text-[var(--color-text-dim)] max-w-md mb-8">
            The route you requested does not exist in this quadrant of the KHAOTIC archive.
        </p>
        <Link
            to="/"
            className="px-6 py-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-sm uppercase tracking-widest hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
        >
            Return Home
        </Link>
    </main>
);

const App: React.FC = () => {
    const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isLoaded, setIsLoaded] = useState(prefersReducedMotion);

    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: prefersReducedMotion ? 0.01 : 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: !prefersReducedMotion,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        });
        lenisRef.current = lenis;

        // Synchronize Lenis with GSAP ScrollTrigger
        lenis.on("scroll", ScrollTrigger.update);

        const tickerCallback = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickerCallback);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tickerCallback);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, [prefersReducedMotion]);

    useEffect(() => {
        if (prefersReducedMotion) {
            gsap.set("#nav-pill", { opacity: 1, y: 0 });
        }
    }, [prefersReducedMotion]);

    useEffect(() => {
        if (isMenuOpen || isModalVisible) {
            lenisRef.current?.stop();
        } else {
            lenisRef.current?.start();
        }
    }, [isMenuOpen, isModalVisible]);

    const handleLoaderComplete = useCallback(() => {
        setIsLoaded(true);
        gsap.to("#nav-pill", {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "power4.out",
            delay: 0.1,
        });
    }, []);

    const handleProjectOpen = useCallback((index: number) => {
        setSelectedProjectIndex(index);
        setIsModalVisible(true);
    }, []);

    const handleNextProject = useCallback(() => {
        setSelectedProjectIndex((prev) =>
            prev === null ? 0 : (prev + 1) % PROJECTS.length,
        );
    }, []);

    const handleModalClose = useCallback(() => {
        setIsModalVisible(false);
        setTimeout(() => setSelectedProjectIndex(null), 500);
    }, []);

    const handleMenuToggle = useCallback(() => {
        setIsMenuOpen((prev) => !prev);
    }, []);

    const handleMenuClose = useCallback(() => {
        setIsMenuOpen(false);
    }, []);

    const handleScrollToTop = useCallback(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0);
        } else {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
    }, [prefersReducedMotion]);

    return (
        <div className="w-full min-h-screen font-sans antialiased selection:bg-[var(--color-accent)] selection:text-white bg-[var(--color-bg)] text-[var(--color-text)] overflow-x-hidden">
            <ScrollToTop lenisRef={lenisRef} />

            <NoiseOverlay />
            <CustomCursor />
            <AmbientSound isMenuOpen={isMenuOpen} />
            <Navbar isMenuOpen={isMenuOpen} onMenuToggle={handleMenuToggle} />
            <MenuOverlay isOpen={isMenuOpen} onClose={handleMenuClose} />
            {!prefersReducedMotion && <Loader onComplete={handleLoaderComplete} />}

            <div className={`transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
                <Routes>
                    <Route path="/" element={<HomeView onProjectOpen={handleProjectOpen} />} />
                    <Route path="/work" element={<WorkPage />} />
                    <Route path="/lab" element={<LabPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="*" element={<NotFoundView />} />
                </Routes>
            </div>

            <ProjectModal
                isVisible={isModalVisible}
                projectIndex={selectedProjectIndex}
                onClose={handleModalClose}
                onNextProject={handleNextProject}
            />

            <Footer onScrollToTop={handleScrollToTop} />
        </div>
    );
};

export default App;
