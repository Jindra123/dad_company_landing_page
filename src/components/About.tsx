import { useTranslations } from 'next-intl';

export default function About() {
    const t = useTranslations('About');
    return (
        <section id="about" className="bg-slate-50 py-32">
            <div className="container mx-auto px-4 text-center">
                <p className="text-sm font-bold tracking-[0.2em] text-blue-700 uppercase mb-4">{t('WhoWeAre')}</p>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-10">{t('PrecisionManufacturing')}</h2>
                <div className="max-w-4xl mx-auto space-y-6 text-lg text-slate-600 leading-relaxed">
                    <p>
                        {t('Paragraph1')}
                    </p>
                    <p>
                        {t('Paragraph2')}
                    </p>
                </div>
            </div>
        </section>
    );
}