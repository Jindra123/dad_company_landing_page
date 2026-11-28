import { useLocale, useTranslations } from 'next-intl';

import HeaderBar from '@/components/HeaderBar';
import { company, phoneHref } from '@/config/company';
import { navigation, variant } from '@/config/site';

export default function Header() {
    const t = useTranslations('Header');
    const locale = useLocale();
    const home = `/${locale}/`;

    return (
        <HeaderBar
            locale={locale}
            home={home}
            links={navigation[variant].map((item) => ({ label: t(item.key), href: `${home}#${item.anchor}` }))}
            cta={{ label: t('cta'), href: `${home}#poptavka` }}
            phone={company.phone ? { label: company.phone, href: phoneHref, action: t('phoneLabel') } : undefined}
            navLabel={t('mainNav')}
            menuLabel={t('menu')}
            languageLabel={t('language')}
        />
    );
}
