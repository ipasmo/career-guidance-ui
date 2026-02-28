import React, { createContext, useContext, useState } from 'react'

const LANGUAGES = {
  en: { name: 'English',  dir: 'ltr', flag: '🇬🇧' },
  hi: { name: 'हिन्दी',  dir: 'ltr', flag: '🇮🇳' },
  ta: { name: 'தமிழ்',    dir: 'ltr', flag: '🇮🇳' },
  te: { name: 'తెలుగు',   dir: 'ltr', flag: '🇮🇳' },
  mr: { name: 'मराठी',   dir: 'ltr', flag: '🇮🇳' },
  bn: { name: 'বাংলা',    dir: 'ltr', flag: '🇧🇩' },
  ar: { name: 'العربية',  dir: 'rtl', flag: '🇸🇦' },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage]   = useState(() => localStorage.getItem('cg_lang') || 'en')

  const changeLanguage = (lang) => {
    if (!LANGUAGES[lang]) return
    setLanguage(lang)
    localStorage.setItem('cg_lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir  = LANGUAGES[lang].dir
  }

  return (
    <LanguageContext.Provider value={{ language, languages: LANGUAGES, changeLanguage, currentLang: LANGUAGES[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
