import { motion } from 'framer-motion';
import { Shield, Zap, Headphones, RotateCw, Tag, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const features = [
  { icon: Shield, key: 'safeSecure' },
  { icon: Zap, key: 'instantDelivery' },
  { icon: Headphones, key: 'support247' },
  { icon: RotateCw, key: 'regularUpdates' },
  { icon: Tag, key: 'affordablePrices' },
  { icon: Users, key: 'trustedThousands' },
];

export function TrustBar() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full"
    >
      <div className="group relative overflow-hidden rounded-2xl border border-pink/15 bg-white/[0.025] px-4 py-2 backdrop-blur-xl transition duration-500 hover:border-pink/30 hover:bg-white/[0.04] sm:px-8 sm:py-2.5 lg:px-12 lg:py-2.5">
        {/* Glow effect */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-pink/10 via-transparent to-pink/10 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />

        {/* Border glow */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-pink/20 to-transparent opacity-0 blur-lg transition duration-500 group-hover:opacity-50" />

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-6 lg:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const featureText = t.footer[feature.key as keyof typeof t.footer];

            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.7 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group/item flex flex-col items-center gap-1.5 text-center transition duration-300 hover:scale-105"
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-pink/10 opacity-0 blur-xl transition duration-300 group-hover/item:opacity-100" />
                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.05] transition duration-300 group-hover/item:bg-pink/15 sm:h-8 sm:w-8">
                    <Icon className="h-3.5 w-3.5 text-pink drop-shadow-[0_0_8px_rgba(255,79,163,0.4)] transition duration-300 group-hover/item:drop-shadow-[0_0_12px_rgba(255,79,163,0.6)] sm:h-4 sm:w-4" />
                  </div>
                </div>

                <p className="font-body text-[0.55rem] font-bold uppercase leading-none tracking-[0.08em] text-white/75 transition duration-300 group-hover/item:text-white/95 sm:text-[0.6rem] lg:text-[0.58rem]">
                  {featureText}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
