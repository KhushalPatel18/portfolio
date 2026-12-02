"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element is currently near/inside the viewport and whether it has ever entered.
 */
export function useInViewport({ rootMargin = "400px", initialInView = false } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(initialInView);
    const [hasEntered, setHasEntered] = useState(initialInView);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined") {
            setInView(true);
            setHasEntered(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setInView(entry.isIntersecting);
                if (entry.isIntersecting) {
                    setHasEntered(true);
                }
            },
            { rootMargin }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [rootMargin]);

    return { ref, inView, hasEntered };
}
