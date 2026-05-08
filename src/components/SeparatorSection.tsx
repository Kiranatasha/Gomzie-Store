import { useLanguage } from '../context/LanguageContext';

export function SeparatorSection() {
  const { t } = useLanguage();

  return (
    <section className="gomzie-separator" aria-labelledby="gomzie-separator-title">
      <div className="gomzie-separator__inner">
        <div className="gomzie-separator__line gomzie-separator__line--top" />

        <div className="gomzie-separator__heading-wrap">
          <h2 id="gomzie-separator-title" className="gomzie-separator__heading">
            {t.separator.heading}
          </h2>
        </div>

        <div className="gomzie-separator__line gomzie-separator__line--bottom" />

        <p className="gomzie-separator__subheading">
          {t.separator.subheading}
        </p>
      </div>
    </section>
  );
}
