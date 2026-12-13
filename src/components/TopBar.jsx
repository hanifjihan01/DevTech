import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';

export default function TopBar({ onVisibilityChange }) {
  const [visible, setVisible] = useState(true);
  const { lang, setLang } = useI18n();
  useEffect(() => {
    const handleScroll = () => {
      const isVisible = window.scrollY < 60;
      setVisible(isVisible);
      if (onVisibilityChange) onVisibilityChange(isVisible);
    };
    window.addEventListener('scroll', handleScroll);

    // notify initial state
    if (onVisibilityChange) onVisibilityChange(visible);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [onVisibilityChange, visible]);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50
        bg-gradient-to-r from-red-700/80 to-rose-600/80 dark:from-neutral-950 dark:to-[#300e19]
        backdrop-blur-sm shadow-lg
        flex justify-end items-center px-6 py-1
        transition-opacity duration-300 ease-in-out
        ${visible ? 'opacity-100 translate-y-0' : '-translate-y-full opacity-0'}
      `}
    >
      <button
        onClick={() => setLang('en')}
        className={`mr-4 inline-flex items-center gap-2 px-4 py-1 rounded-full
          transition-colors duration-300
          ${
            lang === 'en'
              ? 'bg-red-500 text-white font-semibold shadow-md'
              : 'text-white/70 hover:text-white'
          }
        `}
        aria-pressed={lang === 'en'}
      >
        <span aria-hidden="true" className="language-flag language-flag-en" />
        English
      </button>
      <button
        onClick={() => setLang('id')}
        className={`inline-flex items-center gap-2 px-4 py-1 rounded-full
          transition-colors duration-300
          ${
            lang === 'id'
              ? 'bg-red-500 text-white font-semibold shadow-md'
              : 'text-white/70 hover:text-white'
          }
        `}
        aria-pressed={lang === 'id'}
      >
        <span aria-hidden="true" className="language-flag language-flag-id" />
        Indonesia
      </button>
    </div>
  );
}
