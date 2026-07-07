import { th } from './th'
import { en } from './en'

export const translations = { th, en }

export const getTranslation = (lang, key) => {
    const keys = key.split('.')
    let result = translations[lang]

    for (const k of keys) {
        if (result && result[k]) {
            result = result[k]
        } else {
            return key
        }
    }

    return result
}
