"use client";

import { useEffect, useRef, type ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

/**
 * Obsah jemně vyjede při prvním zobrazení. Animaci řídí CSS (.reveal v globals.css),
 * tady se jen přidá třída. Bez JavaScriptu je obsah vidět rovnou.
 */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        if (!('IntersectionObserver' in window)) {
            element.classList.add('is-visible');
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.classList.add('is-visible');
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -60px 0px' },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}s` } as React.CSSProperties}>
            {children}
        </div>
    );
}
