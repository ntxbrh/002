import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from '../i18n'

const LanguageContext = createContext()

export const useLanguage = () => {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider')
    }
    return context
}

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('portfolio_language') || 'th'
    })

    useEffect(() => {
        localStorage.setItem('portfolio_language', language)
        document.documentElement.lang = language
    }, [language])

    const t = (key) => {
        const keys = key.split('.')
        let result = translations[language]

        for (const k of keys) {
            if (result && result[k] !== undefined) {
                result = result[k]
            } else {
                return key
            }
        }

        return result
    }

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'th' ? 'en' : 'th')
    }

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    )
}
