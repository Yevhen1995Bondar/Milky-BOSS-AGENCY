import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { getRouteMeta } from '../seo/routesMeta';

export const ImprintPage: React.FC = () => {
  const { language } = useLanguage();
  const routeMeta = getRouteMeta('/impressum/');

  return (
    <div className="bg-[#090a0f] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} className="mb-6" />}

        <div className="rounded-2xl border border-white/10 bg-[#11141c] p-6 sm:p-10 shadow-2xl space-y-8">
          <header className="pb-6 border-b border-white/10 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
              {language === 'de' ? 'RECHTLICHE ANGABEN' : 'LEGAL NOTICE'}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold font-display text-white">
              {language === 'de'
                ? 'Impressum (Angaben gemäß § 5 DDG)'
                : 'Imprint / Legal Notice (§ 5 DDG)'}
            </h1>
            {language === 'en' && (
              <p className="text-xs text-zinc-400">
                German legal notice provided in its legally binding German version.
              </p>
            )}
          </header>

          <div className="text-sm text-zinc-300 space-y-6 leading-relaxed">
            <section>
              <h2 className="text-base font-semibold text-white mb-2">Angaben gemäß § 5 DDG</h2>
              <p>
                Milky BOSS Agency
                <br />
                Inhaber: Yevhen Bondar
                <br />
                Hirtsieferstraße 11
                <br />
                51067 Köln
                <br />
                Deutschland
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">Kontakt</h2>
              <p>
                Telefon / WhatsApp:{' '}
                <a href="tel:+4915730225786" className="text-white hover:underline">
                  +49 157 302 257 86
                </a>
                <br />
                E-Mail:{' '}
                <a href="mailto:agency@milkyboss.de" className="text-white hover:underline">
                  agency@milkyboss.de
                </a>
                <br />
                Website:{' '}
                <a href="https://agency.milkyboss.de/" className="text-white hover:underline">
                  https://agency.milkyboss.de/
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                Umsatzsteuer-Hinweis (§ 19 UStG)
              </h2>
              <p>
                Kleinunternehmer gemäß § 19 UStG (es wird keine Umsatzsteuer berechnet).
                <br />
                Alle angegebenen Preise sind Endpreise. Aufgrund des Kleinunternehmerstatus gemäß
                § 19 UStG wird keine Umsatzsteuer erhoben und daher auch nicht ausgewiesen.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </h2>
              <p>
                Yevhen Bondar
                <br />
                Hirtsieferstraße 11
                <br />
                51067 Köln, Deutschland
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                Verbraucherstreitbeilegung / Universalschlichtungsstelle
              </h2>
              <p className="text-zinc-400">
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen. Unsere Angebote richten sich vorrangig
                an gewerbliche Kunden, Selbstständige und Unternehmen.
              </p>
            </section>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs">
            <Link to="/datenschutz/" className="text-zinc-200 underline underline-offset-4 hover:text-white">
              {language === 'de' ? 'Datenschutzerklärung' : 'Privacy Policy'}
            </Link>
            <Link to="/kontakt/" className="text-zinc-200 underline underline-offset-4 hover:text-white">
              {language === 'de' ? 'Kontakt' : 'Contact'}
            </Link>
            <Link to="/" className="text-zinc-400 hover:text-white">
              {language === 'de' ? 'Zurück zur Startseite' : 'Back to home'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImprintPage;
