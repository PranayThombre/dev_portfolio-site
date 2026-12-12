import React, { useEffect, useRef, useState } from "react";

// ==========================================
// HOOKS
// ==========================================

export function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {
            els.forEach((el) => el.classList.add("in"));
            return undefined;
        }

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in");
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);
}

export function useTyped(words, speed = 70, pause = 1500) {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const word = words[index % words.length];
        let timer;

        if (!deleting && text === word) {
            timer = setTimeout(() => setDeleting(true), pause);
        } else if (deleting && text === "") {
            setDeleting(false);
            setIndex((i) => i + 1);
        } else {
            timer = setTimeout(
                () =>
                setText(
                    deleting ?
                    word.slice(0, text.length - 1) :
                    word.slice(0, text.length + 1)
                ),
                deleting ? speed / 2 : speed
            );
        }

        return () => clearTimeout(timer);
    }, [text, deleting, index, words, speed, pause]);

    return text;
}

export function useActiveSection(ids) {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        if (!("IntersectionObserver" in window)) return undefined;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            }, { rootMargin: "-45% 0px -50% 0px" }
        );

        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) io.observe(el);
        });

        return () => io.disconnect();
    }, [ids]);

    return active;
}

// ==========================================
// SMALL COMPONENTS
// ==========================================

export const spotlight = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
};

export function Counter({ to, decimals = 0, suffix = "" }) {
    const ref = useRef(null);
    const [value, setValue] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

        if (!("IntersectionObserver" in window)) {
            setValue(to);
            return undefined;
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                io.disconnect();

                const start = performance.now();
                const duration = 1400;

                const tick = (now) => {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    setValue(to * eased);
                    if (progress < 1) requestAnimationFrame(tick);
                };

                requestAnimationFrame(tick);
            }, { threshold: 0.5 }
        );

        io.observe(el);
        return () => io.disconnect();
    }, [to]);

    return ( <
        span ref = { ref } > { value.toFixed(decimals) } { suffix } <
        /span>
    );
}

export function SectionHeading({ eyebrow, title, text }) {
    return ( <
        div className = "section-heading reveal" >
        <
        span className = "eyebrow" > { eyebrow } < /span> <
        h2 > { title } < /h2> {
            text && < p > { text } < /p>} <
                /div>
        );
    }