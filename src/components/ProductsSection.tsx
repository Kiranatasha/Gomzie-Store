import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

type ProductStatus = 'comingSoon' | 'maintenance';

type Product = {
  title: string;
  tone: string;
  status?: ProductStatus;
  prices: Array<{
    value: number | string;
    amount: string;
  }>;
};

const androidGames: Product[] = [
  {
    title: 'PUBG Mobile',
    tone: 'from-[#3a1426] via-[#10101b] to-[#07111f]',
    prices: [
      { value: 3, amount: 'IDR50.000' },
      { value: 7, amount: 'IDR100.000' },
      { value: 30, amount: 'IDR200.000' },
    ],
  },
  {
    title: 'Call of Duty',
    tone: 'from-[#361224] via-[#0e1220] to-[#06111d]',
    prices: [
      { value: 3, amount: 'IDR50.000' },
      { value: 7, amount: 'IDR100.000' },
      { value: 30, amount: 'IDR200.000' },
    ],
  },
  {
    title: 'Mobile Legends',
    tone: 'from-[#271338] via-[#0f1425] to-[#09101a]',
    prices: [
      { value: 3, amount: 'IDR50.000' },
      { value: 7, amount: 'IDR100.000' },
      { value: 30, amount: 'IDR200.000' },
    ],
  },
  {
    title: 'Free Fire',
    tone: 'from-[#3a1119] via-[#11111b] to-[#09131a]',
    prices: [
      { value: 3, amount: 'IDR50.000' },
      { value: 7, amount: 'IDR100.000' },
      { value: 30, amount: 'IDR200.000' },
    ],
  },
  {
    title: 'Blood Strike',
    tone: 'from-[#32131d] via-[#11121d] to-[#09111c]',
    status: 'comingSoon',
    prices: [
      { value: 3, amount: 'IDR50.000' },
      { value: 7, amount: 'IDR100.000' },
      { value: 30, amount: 'IDR200.000' },
    ],
  },
  {
    title: 'Cross Fire',
    tone: 'from-[#36111b] via-[#12121c] to-[#08101a]',
    status: 'maintenance',
    prices: [
      { value: 3, amount: 'IDR50.000' },
      { value: 7, amount: 'IDR100.000' },
      { value: 30, amount: 'IDR200.000' },
    ],
  },
  {
    title: 'Delta Force',
    tone: 'from-[#321421] via-[#111321] to-[#08111b]',
    status: 'maintenance',
    prices: [
      { value: 3, amount: 'IDR48.000' },
      { value: 7, amount: 'IDR99.000' },
    ],
  },
];

const pcGames: Product[] = [
  {
    title: 'Lost Saga',
    tone: 'from-[#331220] via-[#10111d] to-[#08111c]',
    prices: [
      { value: 3, amount: 'IDR50.000' },
      { value: 7, amount: 'IDR100.000' },
      { value: 30, amount: 'IDR200.000' },
    ],
  },
  {
    title: 'PB Zepetto V1 Indonesia',
    tone: 'from-[#2d1534] via-[#101320] to-[#09111a]',
    prices: [
      { value: 1, amount: 'IDR9.000' },
      { value: 2, amount: 'IDR14.000' },
      { value: '3 + 2', amount: 'IDR22.000' },
      { value: '7 + 3', amount: 'IDR48.000' },
    ],
  },
  {
    title: 'PB Zepetto V2 Indonesia',
    tone: 'from-[#361221] via-[#0f1320] to-[#08111a]',
    prices: [
      { value: 1, amount: 'IDR9.000' },
      { value: 2, amount: 'IDR14.000' },
      { value: '3 + 2', amount: 'IDR22.000' },
      { value: '7 + 3', amount: 'IDR48.000' },
    ],
  },
  {
    title: 'PB Zepetto Turkey',
    tone: 'from-[#311321] via-[#11131e] to-[#08111b]',
    prices: [
      { value: 1, amount: 'IDR9.000' },
      { value: 2, amount: 'IDR14.000' },
      { value: '3 + 2', amount: 'IDR22.000' },
      { value: '7 + 3', amount: 'IDR48.000' },
    ],
  },
  {
    title: 'PB Zepetto Russia',
    tone: 'from-[#35111d] via-[#11111c] to-[#09111a]',
    status: 'comingSoon',
    prices: [
      { value: 1, amount: 'IDR9.000' },
      { value: 2, amount: 'IDR14.000' },
      { value: '3 + 2', amount: 'IDR22.000' },
      { value: '7 + 3', amount: 'IDR48.000' },
    ],
  },
];

const sectionMotion = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ProductsGrid({ title, items }: { title: string; items: Product[] }) {
  const { t } = useLanguage();

  return (
    <motion.section variants={sectionMotion} className="relative">
      <div className="mb-8 flex items-center gap-4">
        <h2 className="products-heading text-2xl uppercase tracking-[0.28em] text-white sm:text-3xl">
          {title}
        </h2>
        <span className="h-px flex-1 bg-gradient-to-r from-pink/65 via-pink/15 to-transparent" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
        {items.map((product, index) => (
          <ProductCard key={product.title} product={product} index={index} />
        ))}
      </div>
    </motion.section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { t, language } = useLanguage();
  const cardRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.18 });

  const generateWhatsAppMessage = () => {
    const gameName = product.title;
    if (language === 'id') {
      return `Hi admin, saya ingin membeli cheat game ${gameName}.`;
    } else {
      return `Hi admin, I want to buy ${gameName} game cheats.`;
    }
  };

  const whatsappLink = `https://wa.me/6285117269508?text=${encodeURIComponent(generateWhatsAppMessage())}`;

  const badgeText =
    product.status === 'comingSoon'
      ? t.products.comingSoon
      : product.status === 'maintenance'
        ? t.products.maintenance
        : null;

  return (
    <article
      ref={cardRef}
      className={`product-card product-card-animated group relative flex flex-col gap-3 overflow-hidden rounded-[1.2rem] bg-surface p-3 sm:gap-4 sm:p-4 backdrop-blur-xl ${
        isInView ? 'is-visible' : ''
      }`}
      style={{ ['--stagger' as string]: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,79,163,0.08),transparent_28%,transparent_70%,rgba(76,201,240,0.05))]" />

      <div
        className={`product-banner relative h-28 overflow-hidden rounded-[0.9rem] bg-gradient-to-br sm:h-32 lg:h-36 ${product.title === 'Lost Saga' ? 'bg-black' : product.title === 'PUBG Mobile' ? 'bg-black' : product.title === 'Call of Duty' ? 'bg-black' : product.title === 'Mobile Legends' ? 'bg-black' : product.title === 'Free Fire' ? 'bg-black' : product.title === 'Blood Strike' ? 'bg-black' : product.title === 'Cross Fire' ? 'bg-black' : product.title === 'Delta Force' ? 'bg-black' : product.title.includes('PB Zepetto') ? 'bg-black' : product.tone}`}
      >
        {product.title === 'Lost Saga' ? (
          <img
            src="/lost-saga-banner.png"
            alt="Lost Saga"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center top' }}
          />
        ) : product.title === 'PUBG Mobile' ? (
          <img
            src="/pubg-mobile-banner.png"
            alt="PUBG Mobile"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : product.title === 'Call of Duty' ? (
          <img
            src="/cod-banner.png"
            alt="Call of Duty"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : product.title === 'Mobile Legends' ? (
          <img
            src="/ml-banner.png"
            alt="Mobile Legends"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : product.title === 'Free Fire' ? (
          <img
            src="/ff-banner.png"
            alt="Free Fire"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : product.title === 'Blood Strike' ? (
          <img
            src="/bloodstrike-banner.png"
            alt="Blood Strike"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : product.title === 'Cross Fire' ? (
          <img
            src="/cf-banner.png"
            alt="Cross Fire"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : product.title === 'Delta Force' ? (
          <img
            src="/df-banner.png"
            alt="Delta Force"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : product.title.includes('PB Zepetto') ? (
          <img
            src="/PB-Zepetto-banner.png"
            alt="PB Zepetto"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        ) : null}
        <div className="absolute inset-0 rounded-[1rem] bg-[radial-gradient(circle_at_25%_20%,rgba(255,79,163,0.22),transparent_28%),linear-gradient(135deg,transparent,rgba(255,255,255,0.08),transparent_62%)]" />
        <div className="absolute inset-x-[12%] top-[16%] h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
        <div className="absolute bottom-[16%] right-[12%] h-12 w-12 rounded-full bg-brand/10 blur-[1px]" />
      </div>

      <div className="relative flex flex-1 flex-col">
        <div className="relative flex items-start justify-between gap-2">
          <div>
            <h3 className="font-body text-base font-bold leading-tight text-white sm:text-lg lg:text-[1.25rem]">
              {product.title}
            </h3>
          </div>
          {badgeText ? (
            <span
              className={`shrink-0 rounded-full px-2 py-1 font-body text-[0.56rem] font-bold uppercase tracking-[0.14em] sm:px-3 sm:text-[0.62rem] ${
                product.status === 'comingSoon'
                  ? 'bg-[#fff0a8]/85 text-pink shadow-[0_0_22px_rgba(255,240,168,0.25)]'
                  : 'bg-[#ffb6c1]/85 text-[#fff0a8] shadow-[0_0_22px_rgba(255,120,140,0.22)]'
              }`}
            >
              {badgeText}
            </span>
          ) : null}
        </div>

        <div className="relative mt-3 flex-1 rounded-[0.9rem] bg-black/16 sm:mt-4">
          {product.prices.map((price, idx) => (
            <div
              key={`${product.title}-${price.value}`}
              className={`flex items-center justify-between gap-4 px-4 py-3 font-body ${
                idx !== product.prices.length - 1 ? 'border-b border-white/5' : ''
              }`}
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/72 sm:text-xs lg:text-sm">
                {price.value} {price.value === 1 ? t.products.day : t.products.days}
              </span>
              <span className="text-sm font-bold tracking-[0.03em] text-white sm:text-base">
                {price.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="relative mt-3 inline-flex w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(230,51,132,0.24),rgba(193,18,78,0.32))] px-3 py-2.5 font-body text-[11px] font-bold uppercase tracking-[0.18em] text-white transition duration-300 group-hover:shadow-[0_0_34px_rgba(230,51,132,0.22)] sm:mt-4 sm:px-5 sm:py-3 sm:text-sm sm:tracking-[0.24em]"
      >
        {t.products.buyNow}
      </a>
    </article>
  );
}

export function ProductsSection() {
  const { t } = useLanguage();

  return (
    <section id="products" className="relative overflow-hidden px-5 pb-24 pt-16 sm:px-6 lg:px-8 lg:pb-32 lg:pt-20">
      <div className="products-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="products-vignette pointer-events-none absolute inset-0" />
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.18,
            },
          },
        }}
        className="relative mx-auto max-w-7xl space-y-16"
      >
        <ProductsGrid title={t.products.androidGames} items={androidGames} />
        <ProductsGrid title={t.products.pcGames} items={pcGames} />
      </motion.div>
    </section>
  );
}
