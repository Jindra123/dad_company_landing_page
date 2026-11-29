import { variant } from '@/config/site';

interface LogoProps {
    /** Bílá verze na tmavé pozadí (patička). */
    light?: boolean;
    /** Plné logo s podtitulem divize (jen web o fóliích, kde je místo). */
    full?: boolean;
    className?: string;
}

/**
 * Oficiální logo BADESA (public/brand, zdroj: Badesa_Logos/…/Vector_Web.svg, ořezaný viewBox).
 * Podtitul „Precision Foils Division“ patří jen k webu o fóliích.
 */
export default function Logo({ light = false, full = false, className = 'h-7 w-auto' }: LogoProps) {
    const withSubtitle = full && variant === 'main';
    const name = withSubtitle ? 'badesa-logo-full' : 'badesa-logo';
    const [width, height] = withSubtitle ? [1587, 208] : [1523, 151];

    return (
        // eslint-disable-next-line @next/next/no-img-element -- statický export, SVG bez optimalizace
        <img
            src={`/brand/${name}${light ? '-white' : ''}.svg`}
            alt="BADESA"
            width={width}
            height={height}
            className={className}
        />
    );
}
