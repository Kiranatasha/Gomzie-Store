import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage, type Language } from '../context/LanguageContext';

const navConfig = [
  { key: 'products', href: '#products' },
] as const;

const languageOptions: Language[] = ['id', 'en'];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#09050ecc]/70 shadow-[0_16px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="group relative inline-flex items-center gap-2">
          <span className="absolute -inset-2 rounded-full bg-pink/10 opacity-0 blur-xl transition duration-500 group-hover:opacity-100" />
          <img
            src="/gomzie-logo.png"
            alt="GOMZIE STORE"
            className="relative flex-shrink-0 h-8 w-auto drop-shadow-[0_0_12px_rgba(255,79,163,0.3)] transition duration-300 group-hover:drop-shadow-[0_0_16px_rgba(255,79,163,0.5)] sm:h-9"
          />
        </a>

        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          <a
            href="#products"
            className="inline-flex items-center justify-center rounded-full bg-white/5 px-4 py-2 font-body text-xs font-semibold uppercase tracking-[0.24em] text-white/85 backdrop-blur transition hover:bg-white/10 md:px-5 md:py-2.5 md:text-sm"
            aria-label={t.nav.products}
          >
            {t.nav.products}
          </a>

          <div className="relative flex items-center rounded-full bg-white/[0.045] p-1 shadow-[0_0_20px_rgba(255,79,163,0.08)] backdrop-blur-xl">
            {languageOptions.map((option) => {
              const isActive = option === language;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLanguage(option)}
                  className={`relative z-10 min-w-11 rounded-full px-3 py-2 font-body text-[0.68rem] font-bold uppercase tracking-[0.28em] transition duration-300 ${
                    isActive ? 'text-white' : 'text-white/55 hover:text-white/90'
                  }`}
                  aria-pressed={isActive}
                  aria-label={`Switch language to ${option.toUpperCase()}`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="language-pill"
                      className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,rgba(255,79,163,0.22),rgba(193,18,78,0.14))] shadow-[0_0_24px_rgba(255,79,163,0.28)]"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative">{option}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.header>
  );
}
