import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Settings, X, Play, Languages } from 'lucide-react';
import useLanguage from '../hooks/useLanguage';

const ScreenReader = () => {

    const { currentLanguage, toggleLanguage } = useLanguage();

    const [enabled, setEnabled] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [voices, setVoices] = useState([]);
    const [selectedVoiceName, setSelectedVoiceName] = useState('');

    const lastSpokenRef = useRef('');
    const utteranceRef = useRef(null);

    const getFilteredVoices = (allVoices) => {
        if (currentLanguage === 'hi') {
            const hiVoice = allVoices.find(v => v.lang.startsWith('hi') && v.name.includes('Google हिन्दी')) ||
                allVoices.find(v => v.lang.startsWith('hi')) ||
                allVoices.find(v => v.name.toLowerCase().includes('hindi'));
            return hiVoice ? [hiVoice] : [];
        } else {
            const enFemale = allVoices.find(v => v.name.includes('Google UK English Female'));
            const enMale = allVoices.find(v => v.name.includes('Google UK English Male'));
            return [enFemale, enMale].filter(Boolean);
        }
    };

    const updateVoiceList = () => {
        const allVoices = window.speechSynthesis.getVoices();
        const filtered = getFilteredVoices(allVoices);

        if (filtered.length > 0) {
            if (currentLanguage === 'hi') {
                setSelectedVoiceName(filtered[0].name);
            } else {
                const enFemale = filtered.find(v => v.name.includes('Female'));
                setSelectedVoiceName(enFemale ? enFemale.name : filtered[0].name);
            }
        }
        setVoices(filtered);
    };

    useEffect(() => {
        updateVoiceList();
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = updateVoiceList;
        }
    }, [currentLanguage]);

    const speakText = (text) => {
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utteranceRef.current = utterance;

        const currentVoice = voices.find(v => v.name === selectedVoiceName);
        if (currentVoice) utterance.voice = currentVoice;

        // Stability tuning
        utterance.rate = 0.99;
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
        window.speechSynthesis.speak(utterance);
        window.speechSynthesis.resume();
    };

    useEffect(() => {
        if (!enabled) {
            window.speechSynthesis.cancel();
            return;
        }

        const handleHoverReading = (event) => {
            if (event.target.closest('.screen-reader-ui')) return;

            const target = event.target;
            const readabilityTags = ['P', 'SPAN', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'BUTTON', 'A', 'LABEL', 'INPUT', 'B', 'I', 'STRONG', 'EM'];

            if (!readabilityTags.includes(target.tagName) && target.children.length !== 0) return;

            const capturedText = (target.innerText || target.textContent || target.value || target.alt || '').trim();

            if (capturedText && capturedText !== lastSpokenRef.current) {
                speakText(capturedText);
                lastSpokenRef.current = capturedText;
            }
        };

        document.addEventListener('mouseover', handleHoverReading);
        return () => {
            document.removeEventListener('mouseover', handleHoverReading);
            window.speechSynthesis.cancel();
        };
    }, [enabled, selectedVoiceName, voices]);

    const handleVoiceTest = () => {
        speakText(`Hello, I am ${selectedVoiceName}. How do I sound?`);
    };


    return (
        <div className={`
            screen-reader-ui flex items-center gap-1.5 px-2 py-1 rounded-full 
            bg-gray-50/80 border border-gray-100 hover:border-blue-100 transition-colors
        `}>
            <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-2 py-1 rounded-full hover:bg-white transition-all active:scale-95 group border border-transparent hover:border-gray-100"
                title={currentLanguage === 'en' ? "Translate to Hindi" : "Translate to English"}
            >
                <Languages className="h-3.5 w-3.5 text-blue-600 transition-transform group-hover:rotate-12" />
                <span className="text-[10px] font-bold text-gray-700 whitespace-nowrap">
                    {currentLanguage === 'en' ? (
                        <>HI <span className="text-red-500 font-serif">अ</span></>
                    ) : (
                        <>EN <span className="text-blue-500">A</span></>
                    )}
                </span>
            </button>

            <div className="w-[1px] h-3 bg-gray-200 mx-0.5"></div>

            <div className="relative flex items-center gap-1.5">
                <div className="relative group/main">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowSettings(!showSettings);
                        }}
                        className={`
                            absolute -top-1 -left-1 z-10 p-0.5 rounded-full shadow-sm transition-all border outline-none active:scale-90
                            ${showSettings ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-100 text-gray-400 hover:text-blue-600'}
                        `}
                    >
                        <Settings className={`h-2.5 w-2.5 ${showSettings ? 'animate-spin-slow' : ''}`} />
                    </button>

                    <button
                        onClick={() => setEnabled(!enabled)}
                        className={`
                            p-1.5 rounded-lg transition-all border outline-none active:scale-95 group relative
                            ${enabled ? 'bg-emerald-500 border-emerald-400 text-white shadow-sm' : 'bg-white border-gray-100 text-gray-400 hover:text-blue-500 hover:border-blue-100'}
                        `}
                    >
                        <div className="relative">
                            <Volume2 className={`h-4 w-4 transition-transform duration-300 ${enabled ? 'scale-110' : 'group-hover:scale-110'}`} />
                            {enabled && (
                                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white/90 shadow-sm border border-emerald-400"></span>
                                </span>
                            )}
                        </div>
                    </button>
                </div>

                {/* Settings Dropdown Panel */}
                {showSettings && (
                    <div className="absolute top-full right-0 mt-2 bg-white/95 backdrop-blur-xl border border-gray-200 p-4 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] w-60 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200 ease-out z-[1001]">
                        <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-2">
                                <Settings className="h-3 w-3 text-blue-600" />
                                <h3 className="font-bold text-gray-900 text-[10px] uppercase tracking-wider">Voice Settings</h3>
                            </div>
                            <button
                                onClick={() => setShowSettings(false)}
                                className="p-1 hover:bg-gray-100 rounded-lg transition-colors text-gray-400"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>

                        <div className="space-y-3">
                            <div className="space-y-1 max-h-[140px] overflow-y-auto pr-1 custom-scrollbar">
                                {voices.map((voice) => (
                                    <button
                                        key={voice.name}
                                        onClick={() => setSelectedVoiceName(voice.name)}
                                        className={`
                                            w-full flex items-center justify-between p-2 rounded-lg border transition-all text-left
                                            ${selectedVoiceName === voice.name ? 'bg-blue-600 border-blue-500 text-white shadow-sm' : 'bg-white border-gray-100 text-gray-600 hover:border-blue-100 hover:bg-blue-50/30'}
                                        `}
                                    >
                                        <span className="text-[10px] font-medium truncate flex-1">{voice.name}</span>
                                        {selectedVoiceName === voice.name && <div className="w-1 h-1 rounded-full bg-white ml-2 shrink-0" />}
                                    </button>
                                ))}
                                {voices.length === 0 && (
                                    <div className="text-[9px] text-gray-400 italic p-2 text-center bg-gray-50 rounded-lg border border-dashed">
                                        No {currentLanguage === 'hi' ? 'Hindi' : 'English'} voices found
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={handleVoiceTest}
                                className="w-full flex items-center justify-center gap-1.5 py-2 bg-gray-900 text-white rounded-lg text-[10px] font-bold hover:bg-gray-800 transition-all active:scale-[0.98]"
                            >
                                <Play className="h-2.5 w-2.5 fill-current" />
                                Test Voice
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Hidden Target for Google Translate Engine */}
            <div id="google_translate_element" style={{ display: 'none' }}></div>

            <style>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(180deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 0.6s ease-in-out;
                }
                    
                /* Google Translate UI Cleaning */
                .skiptranslate, iframe.goog-te-banner-frame { display: none !important; }
                body { top: 0px !important; }
                
                /* Custom Mini Scrollbar */
                .custom-scrollbar::-webkit-scrollbar { width: 3px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
            `}</style>
        </div>
    );
};

export default ScreenReader;
