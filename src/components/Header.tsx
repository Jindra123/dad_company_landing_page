import { useLocale, useTranslations } from 'next-intl';

import HeaderBar from '@/components/HeaderBar';

export default function Header() {
    const t = useTranslations('Header');
    const locale = useLocale();
    const home = `/${locale}/`;

    return (
        <HeaderBar
            locale={locale}
            home={home}
            links={[
                { label: t('films'), href: `${home}#folie` },
                { label: t('lifecycle'), href: `${home}#ochrana` },
                { label: t('about'), href: `${home}#o-nas` },
                { label: t('contact'), href: `${home}#poptavka` },
            ]}
            cta={{ label: t('cta'), href: `${home}#poptavka` }}
            menuLabel={t('menu')}
            languageLabel={t('language')}
        />
    );
}
