import { createContext, useState, useEffect, useContext, useCallback, useMemo } from 'react';

const LanguageContext = createContext();

const detectBrowserLanguage = () => {
    const browserLang = navigator.language || navigator.userLanguage;
    return browserLang.startsWith('es') ? 'es' : 'en';
};

const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('language') || detectBrowserLanguage();
    });

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    const changeLanguage = useCallback((lang) => {
        if (lang === 'en' || lang === 'es') {
            setLanguage(lang);
        }
    }, []);

    const toggleLanguage = useCallback(() => {
        setLanguage((prevLanguage) => (prevLanguage === 'en' ? 'es' : 'en'));
    }, []);

    const getCurrentLanguage = useCallback(() => language, [language]);

    const t = useCallback((enString, esString) => {
        return language === 'en' ? enString : esString;
    }, [language]);

    const value = useMemo(
        () => ({ language, changeLanguage, toggleLanguage, getCurrentLanguage, t }),
        [language, changeLanguage, toggleLanguage, getCurrentLanguage, t]
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

export { LanguageContext, LanguageProvider, useLanguage };
