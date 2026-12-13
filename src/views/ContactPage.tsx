import React, { useState } from "react";
import { Icon } from "@iconify/react";

const CONTACT_LINKS = [
    { label: "Email", value: "mofokaharry@gmail.com", icon: "simple-icons:gmail", href: "mailto:mofokaharry@gmail.com" },
    { label: "GitHub", value: "HarryMofoka", icon: "simple-icons:github", href: "https://github.com/HarryMofoka" },
    { label: "LinkedIn", value: "Harry Mofoka", icon: "simple-icons:linkedin", href: "https://www.linkedin.com/in/HarryMofoka" },
    { label: "Instagram", value: "@kalm.harry", icon: "simple-icons:instagram", href: "https://www.instagram.com/kalm.harry/" },
];

const ContactPage: React.FC = () => {
    const [copied, setCopied] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<{ type: "idle" | "error" | "success"; text: string }>({
        type: "idle",
        text: "",
    });
    const [submitting, setSubmitting] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText("mofokaharry@gmail.com");
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setStatus({ type: "info" as "success", text: "Email: mofokaharry@gmail.com" });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim().length < 2) {
            setStatus({ type: "error", text: "Please enter your name (at least 2 characters)." });
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setStatus({ type: "error", text: "Please enter a valid email address." });
            return;
        }
        if (message.trim().length < 10) {
            setStatus({ type: "error", text: "Please include a short project brief (10+ characters)." });
            return;
        }

        setSubmitting(true);
        try {
            const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
            const payload = {
                id: `MSG-${Date.now().toString(36).toUpperCase()}`,
                name: name.trim(),
                email: email.trim(),
                message: message.trim(),
                createdAt: new Date().toISOString(),
            };
            if (endpoint) {
                const res = await fetch(endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                if (!res.ok) throw new Error("Unable to send message right now.");
            } else {
                const existing = JSON.parse(localStorage.getItem("khaotic_inquiries_v1") || "[]");
                localStorage.setItem("khaotic_inquiries_v1", JSON.stringify([payload, ...existing].slice(0, 20)));
            }
            setStatus({
                type: "success",
                text: `Inquiry received (${payload.id}). Thanks ${payload.name} — I'll respond shortly!`,
            });
            setName("");
            setEmail("");
            setMessage("");
        } catch (err) {
            setStatus({
                type: "error",
                text: err instanceof Error ? err.message : "Failed to submit inquiry.",
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="pt-36 pb-24 px-6 md:px-12 bg-[var(--color-bg)] min-h-screen flex flex-col justify-center overflow-hidden">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                <section>
                    <h1 className="font-display text-6xl md:text-8xl text-[var(--color-text)] uppercase leading-none mb-8">
                        The End<br />
                        <span className="text-[var(--color-accent)] italic">&amp;</span> The<br />
                        Beginning
                    </h1>
                    <p className="font-sans text-lg md:text-xl text-[var(--color-text-dim)] max-w-md leading-relaxed mb-8">
                        I don&apos;t predict the future. I design the chaos that leads to it. Let&apos;s build something that makes sense of the noise.
                    </p>

                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="mb-10 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-mono uppercase tracking-wider text-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
                    >
                        <Icon icon="lucide:copy" width={14} />
                        <span>{copied ? "Copied mofokaharry@gmail.com!" : "Copy mofokaharry@gmail.com"}</span>
                    </button>

                    <div className="flex flex-col gap-6">
                        {CONTACT_LINKS.map((link) => {
                            const isMail = link.href.startsWith("mailto:");
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target={isMail ? undefined : "_blank"}
                                    rel={isMail ? undefined : "noopener noreferrer"}
                                    className="group flex items-center justify-between border-b border-[var(--color-border)] pb-5 hover:border-[var(--color-accent)] transition-colors"
                                >
                                    <div className="flex flex-col">
                                        <span className="font-mono text-[10px] uppercase text-[var(--color-text-dim)] mb-1">
                                            {link.label}
                                        </span>
                                        <span className="font-display text-xl md:text-2xl text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors">
                                            {link.value}
                                        </span>
                                    </div>
                                    <Icon
                                        icon={link.icon}
                                        className="text-3xl text-[var(--color-text-dim)] group-hover:text-[var(--color-accent)] transition-all group-hover:rotate-12"
                                    />
                                </a>
                            );
                        })}
                    </div>
                </section>

                <section className="flex flex-col justify-center">
                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="p-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] space-y-5"
                    >
                        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-[var(--color-accent)] block">
                            Send a Direct Brief
                        </span>

                        <div>
                            <label htmlFor="contact-name" className="block text-xs font-mono uppercase text-[var(--color-text-dim)] mb-1.5">
                                Your Name
                            </label>
                            <input
                                id="contact-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Alex Rivera"
                                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-text)]"
                            />
                        </div>

                        <div>
                            <label htmlFor="contact-email" className="block text-xs font-mono uppercase text-[var(--color-text-dim)] mb-1.5">
                                Email Address
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="alex@studio.com"
                                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-text)]"
                            />
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="block text-xs font-mono uppercase text-[var(--color-text-dim)] mb-1.5">
                                Project / Inquiry
                            </label>
                            <textarea
                                id="contact-message"
                                rows={4}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tell me about the idea, timeline, or collaboration..."
                                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-text)]"
                            />
                        </div>

                        {status.type !== "idle" && (
                            <p
                                role={status.type === "error" ? "alert" : "status"}
                                className={`text-xs font-mono ${
                                    status.type === "error" ? "text-red-400" : "text-emerald-400"
                                }`}
                            >
                                {status.text}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full py-3.5 rounded-full bg-[var(--color-accent)] text-white text-xs font-mono uppercase tracking-widest hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                        >
                            {submitting ? "Transmitting..." : "Transmit Inquiry"}
                        </button>
                    </form>

                    <div className="mt-8 flex items-center gap-4">
                        <div className="w-3 h-3 bg-[var(--color-accent)] animate-ping rounded-full" />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                            Locating Signal: De Deur, South Africa (SAST)
                        </span>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default ContactPage;
