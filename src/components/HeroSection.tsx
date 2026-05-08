import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { TrustBar } from './TrustBar';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.18,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function HeroSection() {
  const { language, t } = useLanguage();

  return (
    <main
      id="home"
      className="relative flex min-h-screen overflow-hidden bg-heroGlow pt-24 text-white"
    >
      <div className="hero-character-layer pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="hero-character-image-wrap absolute right-0 top-0 h-full w-[42%]">
          <img
            src="/hero-character.png"
            alt="Cyberpunk character"
            className="hero-character-image h-full w-full object-cover"
          />
        </div>
      </div>
      <div className="hero-character-overlay pointer-events-none absolute inset-0 z-[1]" />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="hero-diagonals pointer-events-none absolute inset-0 opacity-60" />
      <div className="hero-vignette pointer-events-none absolute inset-0" />
      <div className="hero-fog pointer-events-none absolute inset-x-0 bottom-0 h-[48vh]" />

      <section className="relative z-20 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-7xl items-center px-5 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex w-full flex-col items-center"
          key={language}
        >
          <motion.div
            variants={item}
            className="mb-6 inline-flex self-start items-center gap-3 rounded-full bg-white/5 px-4 py-2 backdrop-blur-xl"
          >
            <span className="h-2 w-2 rounded-full bg-pink shadow-[0_0_18px_rgba(255,79,163,0.95)]" />
            <span className="font-body text-sm font-semibold uppercase tracking-[0.38em] text-white/75">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.div
            variants={item}
            className="hero-title relative isolate"
          >
            <img
              src="/hero-character.png"
              alt="Cyberpunk character"
              className="h-auto w-full max-w-2xl drop-shadow-[0_0_40px_rgba(255,79,163,0.35)] sm:max-w-3xl lg:max-w-5xl"
              style={{
                filter: 'drop-shadow(0 0 40px rgba(255, 79, 163, 0.35))',
              }}
            />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg font-body text-xl font-semibold tracking-[0.08em] sm:text-2xl"
          >
            {language === 'id' ? (
              <>
                <span className="text-white/88">Main Lebih Tajam. </span>
                <span className="text-pink drop-shadow-[0_0_12px_rgba(255,79,163,0.4)]">Menang Lebih Besar.</span>
              </>
            ) : (
              <>
                <span className="text-white/88">Cheat Better. </span>
                <span className="text-pink drop-shadow-[0_0_12px_rgba(255,79,163,0.4)]">Win Bigger.</span>
              </>
            )}
          </motion.p>

          <motion.p
            variants={item}
            className="hero-description mt-4 max-w-xl font-body text-base font-medium sm:text-[1.05rem]"
          >
            {t.hero.description}
          </motion.p>

          <motion.div variants={item} className="mt-8">
            <TrustBar />
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={language === 'id'
                ? 'https://wa.me/6285117269508?text=Hi%20admin%2C%20saya%20ingin%20membeli%20cheat%20game.%20Produk%20yang%20tersedia%20apa%20saja%20ya%3F'
                : 'https://wa.me/6285117269508?text=Hi%20admin%2C%20I%20want%20to%20buy%20game%20cheats.%20What%20products%20are%20currently%20available%3F'}
              target="_blank"
              rel="noreferrer"
              className="cta-sweep group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,rgba(255,79,163,0.95),rgba(193,18,78,0.9))] px-8 py-4 font-body text-sm font-bold uppercase tracking-[0.32em] text-white shadow-neon transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(255,79,163,0.5)]"
            >
              <span className="relative z-10">{t.hero.primaryCta}</span>
            </a>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
