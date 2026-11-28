import {hasLocale} from 'next-intl';
import {getRequestConfig} from 'next-intl/server';

import {variant} from '@/config/site';

import {routing} from './routing';

type Messages = {[key: string]: string | Messages};

/** Texty varianty přepíšou základní texty po jednotlivých klíčích. */
function merge(base: Messages, override: Messages): Messages {
    const result: Messages = {...base};
    for (const [key, value] of Object.entries(override)) {
        const current = result[key];
        result[key] =
            typeof value === 'object' && typeof current === 'object' ? merge(current, value) : value;
    }
    return result;
}

export default getRequestConfig(async ({requestLocale}) => {
    const requested = await requestLocale;
    const locale = hasLocale(routing.locales, requested)
        ? requested
        : routing.defaultLocale;

    const base: Messages = (await import(`../../messages/${locale}.json`)).default;
    const messages =
        variant === 'panels'
            ? merge(base, (await import(`../../messages/panels/${locale}.json`)).default)
            : base;

    return {locale, messages};
});
