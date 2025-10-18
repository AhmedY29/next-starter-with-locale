'use client'
import { usePathname, useRouter } from '@/i18n/navigation';
import { LANGUAGES } from '@/lib/const';
import { useLocale } from 'next-intl'
import React from 'react'

const SwitcherLangComponent = () => {
    let locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    const selectedLang = LANGUAGES.find((l) => l.locale != locale);

    const switchLang = (lang: string) => {
        router.replace({pathname}, { locale: lang });
    }
  return (
    <div>
        <button onClick={() => locale == 'en' ? switchLang('ar') : switchLang('en')} className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>{selectedLang?.name}</button>
    </div>
  )
}

export default SwitcherLangComponent