import { useTranslations } from 'next-intl';

export default function Footer() {
    const t = useTranslations('Footer');
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-slate-950 text-slate-400 py-8 text-center border-t border-slate-900">
            <div className="container mx-auto">
                <p className="text-sm font-medium">&copy; {currentYear} {t('Copyright')}</p>
            </div>
        </footer>
    );
}