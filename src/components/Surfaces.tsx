import { useTranslations } from 'next-intl';

/** Běžící pás s povrchy, které fólie chrání. */
export default function Surfaces() {
    const t = useTranslations('Surfaces');
    const items = t('items').split('|');

    return (
        <div className="relative overflow-hidden border-y border-slate-200 bg-white py-5">
            <div className="flex w-max animate-marquee">
                {[0, 1].map((copy) => (
                    <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                        {items.map((item) => (
                            <li
                                key={item}
                                className="flex items-center whitespace-nowrap text-sm font-bold uppercase tracking-[0.18em] text-slate-400"
                            >
                                <span className="px-7">{item}</span>
                                <span className="h-1.5 w-1.5 rotate-45 bg-film-400" />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
        </div>
    );
}
