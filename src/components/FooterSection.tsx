import { MessageCircle, Send, Camera, Music } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { LucideIcon } from 'lucide-react';

function ContactCard({
  href,
  label,
  value,
  helper,
  accentClass,
  icon: Icon,
}: {
  href: string;
  label: string;
  value: string;
  helper: string;
  accentClass: string;
  icon: LucideIcon;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="footer-contact group relative block overflow-hidden rounded-[1.35rem] bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1"
    >
      <div className={`absolute inset-x-0 top-0 h-px ${accentClass}`} />
      <div className="flex items-start gap-4">
        <div className={`footer-contact-icon relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${accentClass}`}>
          <Icon className="h-5 w-5 text-pink drop-shadow-[0_0_8px_rgba(255,79,163,0.4)]" />
        </div>
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-[0.26em] text-white/52">
            {label}
          </p>
          <p className="mt-2 font-body text-xl font-bold text-white">{value}</p>
          <p className="mt-1 font-body text-sm text-white/64">{helper}</p>
        </div>
      </div>
    </a>
  );
}

export function FooterSection() {
  const { t } = useLanguage();

  return (
    <footer className="footer-shell relative overflow-hidden px-5 pb-12 pt-24 sm:px-6 lg:px-8">
      <div className="footer-corner-glow-left pointer-events-none absolute left-0 top-0 h-56 w-56" />
      <div className="footer-corner-glow-right pointer-events-none absolute right-0 top-10 h-64 w-64" />
      <div className="footer-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="footer-vignette pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr]">
          <section className="footer-panel rounded-[1.9rem] p-6 sm:p-8">
            <div className="footer-title-line mb-6 flex items-center gap-4">
              <h3 className="font-display text-xl uppercase tracking-[0.24em] text-white">
                {t.footer.contactUs}
              </h3>
              <span className="h-px flex-1 bg-gradient-to-r from-brand/70 to-transparent" />
            </div>

            <div className="space-y-4">
              <ContactCard
                href="https://wa.me/6285117269508?text=Hi%20admin%2C%20saya%20ingin%20membeli%20cheat%20game.%20Produk%20yang%20tersedia%20apa%20saja%20ya%3F"
                label="WhatsApp"
                value="+62 851-1726-9508"
                helper={t.footer.clickChat}
                accentClass="border-pink/40 bg-pink/8 text-pink shadow-[0_0_24px_rgba(255,79,163,0.28)]"
                icon={MessageCircle}
              />
              <ContactCard
                href="https://t.me/gomziestore"
                label="Telegram"
                value="@gomziestore"
                helper={t.footer.clickMessage}
                accentClass="border-pink/40 bg-pink/8 text-pink shadow-[0_0_24px_rgba(255,79,163,0.28)]"
                icon={Send}
              />
            </div>

            <div className="mt-8">
              <p className="font-body text-sm font-bold uppercase tracking-[0.24em] text-white/74 text-center">
                {t.footer.followUs}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.tiktok.com/@helpmestore?_r=1&_t=ZS-96BTA7cXsym"
                  target="_blank"
                  rel="noreferrer"
                  className="social-bubble-btn group relative inline-flex items-center gap-2 rounded-full border border-pink/40 bg-pink/8 px-6 py-3 backdrop-blur-xl transition duration-300 hover:-translate-y-1"
                >
                  <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-pink/20 to-transparent opacity-0 blur-lg transition duration-300 group-hover:opacity-100" />
                  <Music className="relative h-4 w-4 text-pink drop-shadow-[0_0_8px_rgba(255,79,163,0.4)] transition duration-300 group-hover:drop-shadow-[0_0_12px_rgba(255,79,163,0.6)]" />
                  <span className="relative font-body text-xs font-bold uppercase tracking-[0.24em] text-white">
                    TikTok
                  </span>
                </a>

                <a
                  href="https://www.instagram.com/gomziestore/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-bubble-btn group relative inline-flex items-center gap-2 rounded-full border border-pink/40 bg-pink/8 px-6 py-3 backdrop-blur-xl transition duration-300 hover:-translate-y-1"
                >
                  <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-pink/20 to-transparent opacity-0 blur-lg transition duration-300 group-hover:opacity-100" />
                  <Camera className="relative h-4 w-4 text-pink drop-shadow-[0_0_8px_rgba(255,79,163,0.4)] transition duration-300 group-hover:drop-shadow-[0_0_12px_rgba(255,79,163,0.6)]" />
                  <span className="relative font-body text-xs font-bold uppercase tracking-[0.24em] text-white">
                    Instagram
                  </span>
                </a>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-10 pt-6">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 text-center">
            <span className="footer-emblem flex h-10 w-10 items-center justify-center rounded-full text-sm font-display text-brand">
              G
            </span>
            <p className="font-body text-xs font-medium uppercase tracking-[0.22em] text-white/48">
              {t.footer.rights}
            </p>
            <p className="font-body text-sm font-bold uppercase tracking-[0.32em] text-white/72">
              {t.footer.taglineStart}{' '}
              <span className="text-brand">{t.footer.taglineHighlight}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
