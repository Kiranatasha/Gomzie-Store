import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Language = 'id' | 'en';

type TranslationSchema = {
  nav: {
    home: string;
    products: string;
    pricing: string;
    contact: string;
  };
  hero: {
    badge: string;
    titleFirst: string;
    titleSecond: string;
    subtitle: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    monitorTop: string;
    monitorBottom: string;
  };
  separator: {
    heading: string;
    subheading: string;
  };
  products: {
    androidGames: string;
    pcGames: string;
    buyNow: string;
    comingSoon: string;
    maintenance: string;
    day: string;
    days: string;
    featureSecure: string;
    featureStable: string;
    featureActivation: string;
    featureSupport: string;
    featureLoader: string;
    featureRanked: string;
  };
  footer: {
    description: string;
    safeSecure: string;
    safeSecureDesc: string;
    instantDelivery: string;
    instantDeliveryDesc: string;
    support247: string;
    support247Desc: string;
    highAccuracy: string;
    highAccuracyDesc: string;
    regularUpdates: string;
    regularUpdatesDesc: string;
    affordablePrices: string;
    affordablePricesDesc: string;
    trustedThousands: string;
    trustedThousandsDesc: string;
    contactUs: string;
    clickChat: string;
    clickMessage: string;
    followUs: string;
    rights: string;
    taglineStart: string;
    taglineHighlight: string;
  };
};

const STORAGE_KEY = 'gomzie-language';

export const translations: Record<Language, TranslationSchema> = {
  id: {
    nav: {
      home: 'Beranda',
      products: 'Produk',
      pricing: 'Harga',
      contact: 'Kontak',
    },
    hero: {
      badge: 'Tools Kompetitif Premium',
      titleFirst: 'GOMZIE',
      titleSecond: 'STORE',
      subtitle: 'Main Lebih Tajam. Menang Lebih Besar.',
      description:
        'Cheat game premium untuk game populer. Aman, stabil, dan selalu selangkah lebih unggul.',
      primaryCta: 'Beli Sekarang',
      secondaryCta: 'Lihat Produk',
      monitorTop: 'GOMZIE',
      monitorBottom: 'STORE',
    },
    separator: {
      heading: 'GAME CHEATS KAMI',
      subheading: 'Game Terpopuler. Cheat Premium. Keuntungan Terjamin.',
    },
    products: {
      androidGames: 'Game Android',
      pcGames: 'Game PC',
      buyNow: 'Beli Sekarang',
      comingSoon: 'Segera Hadir',
      maintenance: 'Maintenance',
      day: 'Hari',
      days: 'Hari',
      featureSecure: 'Akses aman',
      featureStable: 'Performa stabil',
      featureActivation: 'Aktivasi cepat',
      featureSupport: 'Support premium',
      featureLoader: 'Loader privat',
      featureRanked: 'Siap push rank',
    },
    footer: {
      description:
        'Cheat game premium untuk game populer. Aman, tidak terdeteksi, dan selalu update.',
      safeSecure: 'Aman & Terlindungi',
      safeSecureDesc: 'Tidak terdeteksi & tetap terlindungi',
      instantDelivery: 'Akses Instan',
      instantDeliveryDesc: 'Akses langsung tanpa menunggu',
      support247: 'Support 24/7',
      support247Desc: 'Kami siap bantu kapan pun',
      highAccuracy: 'Akurasi Tinggi',
      highAccuracyDesc: 'Fitur powerful yang kasih kamu keunggulan.',
      regularUpdates: 'Update Rutin',
      regularUpdatesDesc: 'Selalu up-to-date dengan patch game terbaru.',
      affordablePrices: 'Harga Terjangkau',
      affordablePricesDesc: 'Kualitas premium tanpa harga yang berlebihan.',
      trustedThousands: 'Dipercaya Ribuan',
      trustedThousandsDesc: 'Gabung dengan ribuan pelanggan puas di seluruh dunia.',
      contactUs: 'Hubungi Kami',
      clickChat: 'Klik untuk chat dengan kami!',
      clickMessage: 'Klik untuk kirim pesan!',
      followUs: 'Ikuti Kami',
      rights: '© 2024 GOMZIE STORE. ALL RIGHTS RESERVED.',
      taglineStart: 'PLAY BETTER.',
      taglineHighlight: 'WIN MORE.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      pricing: 'Pricing',
      contact: 'Contact',
    },
    hero: {
      badge: 'Premium Competitive Tools',
      titleFirst: 'GOMZIE',
      titleSecond: 'STORE',
      subtitle: 'Cheat Better. Win Bigger.',
      description: 'Premium game cheats for top games. Secure, reliable, and always one step ahead.',
      primaryCta: 'Shop Now',
      secondaryCta: 'View Products',
      monitorTop: 'GOMZIE',
      monitorBottom: 'STORE',
    },
    separator: {
      heading: 'OUR GAME CHEATS',
      subheading: 'Top Games. Premium Cheats. Guaranteed Advantage.',
    },
    products: {
      androidGames: 'Android Games',
      pcGames: 'PC Games',
      buyNow: 'Buy Now',
      comingSoon: 'Coming Soon',
      maintenance: 'Maintenance',
      day: 'Day',
      days: 'Days',
      featureSecure: 'Secure access',
      featureStable: 'Stable performance',
      featureActivation: 'Fast activation',
      featureSupport: 'Premium support',
      featureLoader: 'Private loader',
      featureRanked: 'Ranked ready',
    },
    footer: {
      description:
        'Premium game cheats for top games. Safe, undetected, and always updated.',
      safeSecure: 'Safe & Secure',
      safeSecureDesc: 'Undetected & protected',
      instantDelivery: 'Instant Delivery',
      instantDeliveryDesc: 'Get access right away',
      support247: '24/7 Support',
      support247Desc: 'We’re here to help anytime',
      highAccuracy: 'High Accuracy',
      highAccuracyDesc: 'Powerful features that give you the edge.',
      regularUpdates: 'Regular Updates',
      regularUpdatesDesc: 'Always up-to-date with the latest game patches.',
      affordablePrices: 'Affordable Prices',
      affordablePricesDesc: 'Premium quality without the premium price.',
      trustedThousands: 'Trusted by Thousands',
      trustedThousandsDesc: 'Join thousands of satisfied customers worldwide.',
      contactUs: 'Contact Us',
      clickChat: 'Click to chat with us!',
      clickMessage: 'Click to message us!',
      followUs: 'Follow Us',
      rights: '© 2024 GOMZIE STORE. ALL RIGHTS RESERVED.',
      taglineStart: 'PLAY BETTER.',
      taglineHighlight: 'WIN MORE.',
    },
  },
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationSchema;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'id';
  }

  const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
  return savedLanguage === 'en' ? 'en' : 'id';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language],
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }

  return context;
}
