import { useState, useEffect } from 'react';

const useLanguage = () => {
    const [currentLanguage, setCurrentLanguage] = useState('en');

    useEffect(() => {
        window.googleTranslateElementInit = () => {
            if (!window.google?.translate?.TranslateElement) return;
            new window.google.translate.TranslateElement({
                pageLanguage: 'en',
                includedLanguages: 'en,hi',
                layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
                autoDisplay: false,
            }, 'google_translate_element');
        };

        if (!document.getElementById('google-translate-script')) {
            const script = document.createElement('script');
            script.id = 'google-translate-script';
            script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
            script.async = true;
            document.body.appendChild(script);
        }

        const checkLang = () => {
            const googTrans = document.cookie.split('; ').find(row => row.startsWith('googtrans='));
            if (googTrans) {
                const lang = googTrans.split('=')[1].split('/').pop();
                if (lang && lang !== currentLanguage) setCurrentLanguage(lang);
            }
        };
        checkLang();

        const interval = setInterval(() => {
            const combo = document.querySelector('.goog-te-combo');
            if (combo && combo.value !== currentLanguage) {
                setCurrentLanguage(combo.value);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [currentLanguage]);

    const toggleLanguage = () => {
        const targetLang = currentLanguage === 'en' ? 'hi' : 'en';

        const googleCombo = document.querySelector('.goog-te-combo');
        if (googleCombo) {
            googleCombo.value = targetLang;
            googleCombo.dispatchEvent(new Event('change'));
            setCurrentLanguage(targetLang);
            return;
        }

        document.cookie = `googtrans=/en/${targetLang}; path=/`;
        document.cookie = `googtrans=/en/${targetLang}; path=/; domain=${window.location.hostname}`;

        window.location.hash = `#googtrans(en|${targetLang})`;
        window.location.reload();
    };

    return { currentLanguage, toggleLanguage };
};

export default useLanguage;
