import type { CSSProperties, ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

/**
 * Obal pro jemné vyjetí obsahu při prvním zobrazení.
 * Animaci řídí CSS (.reveal v globals.css) a malý inline skript v layoutu
 * (REVEAL_SCRIPT), který nezávisí na načtení Reactu. Bez JS je obsah vidět rovnou.
 */
export default function Reveal({ children, delay = 0, className = '' }: RevealProps) {
    return (
        <div className={`reveal ${className}`} style={{ '--d': `${delay}s` } as CSSProperties}>
            {children}
        </div>
    );
}

/**
 * Přidá <html> třídu .js (skryje .reveal do zobrazení) a po načtení DOM sleduje,
 * kdy se jednotlivé bloky dostanou do viewportu. Pokud cokoli selže, obsah zůstane viditelný.
 */
export const REVEAL_SCRIPT = `(function(){try{var d=document.documentElement;if(!('IntersectionObserver' in window))return;d.classList.add('js');document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');o.unobserve(e.target)}})},{rootMargin:'0px 0px -60px 0px'});document.querySelectorAll('.reveal,.peel-trigger,.in-view').forEach(function(el){o.observe(el)})})}catch(e){document.documentElement.classList.remove('js')}})();`;
