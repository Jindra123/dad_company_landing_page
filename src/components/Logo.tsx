export default function Logo({ light = false }: { light?: boolean }) {
    return (
        <span className="flex items-center gap-2.5">
            <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
                <rect width="64" height="64" rx="14" fill="#1B54D9" />
                <path d="M38 0h12a14 14 0 0 1 14 14v12H46a8 8 0 0 1-8-8z" fill="#B6D2FF" />
                <text x="11" y="49" fontFamily="Arial,Helvetica,sans-serif" fontSize="38" fontWeight="800" fill="#fff">B</text>
            </svg>
            <span className={`text-lg font-extrabold tracking-[0.14em] ${light ? 'text-white' : 'text-ink'}`}>
                BADESA
            </span>
        </span>
    );
}
