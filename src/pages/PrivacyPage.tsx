import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { getRouteMeta } from '../seo/routesMeta';

interface PrivacyPageProps {
  onOpenCookieSettings: () => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onOpenCookieSettings }) => {
  const { language } = useLanguage();
  const routeMeta = getRouteMeta('/datenschutz/');

  return (
    <div className="bg-[#090a0f] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {routeMeta && <Breadcrumb items={routeMeta.breadcrumbs} className="mb-6" />}

        <div className="rounded-2xl border border-white/10 bg-[#11141c] p-6 sm:p-10 shadow-2xl space-y-8">
          <header className="pb-6 border-b border-white/10 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
              {language === 'de' ? 'DSGVO & § 25 TDDDG' : 'GDPR & § 25 TDDDG'}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold font-display text-white">
              {language === 'de' ? 'Datenschutzerklärung (DSGVO)' : 'Privacy Policy (GDPR)'}
            </h1>
            {language === 'en' && (
              <p className="text-xs text-zinc-400">
                German privacy notice provided in its legally binding German version.
              </p>
            )}
          </header>

          <div className="text-sm text-zinc-300 space-y-6 leading-relaxed">
            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                1. Verantwortlicher im Sinne der DSGVO
              </h2>
              <p>
                Yevhen Bondar (Milky BOSS Agency)
                <br />
                Hirtsieferstraße 11, 51067 Köln, Deutschland
                <br />
                Telefon / WhatsApp:{' '}
                <a href="tel:+4915730225786" className="text-white hover:underline">
                  +49 157 302 257 86
                </a>
                <br />
                E-Mail:{' '}
                <a href="mailto:agency@milkyboss.de" className="text-white hover:underline">
                  agency@milkyboss.de
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                2. Hosting &amp; technische Bereitstellung (Cloudflare Workers)
              </h2>
              <p>
                Diese Website wird über Cloudflare (Cloudflare, Inc., 101 Townsend St, San
                Francisco, CA 94107, USA / Cloudflare Germany GmbH) bereitgestellt. Beim Aufruf
                unserer Seiten verarbeitet die Infrastruktur automatisch technische Zugriffsdaten
                (z. B. IP-Adresse, Datum und Uhrzeit des Zugriffs, Browsertyp und Betriebssystem),
                um einen sicheren, schnellen und stabilen Betrieb zu gewährleisten. Rechtsgrundlage
                ist unser berechtigtes Interesse gemäß Art. 6 Abs. 1 lit. f DSGVO.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                3. Kontaktaufnahme per Formular, E-Mail &amp; WhatsApp
              </h2>
              <p>
                Wenn Sie uns über das Kontaktformular, den Kalkulator, per E-Mail oder telefonisch
                kontaktieren, werden Ihre angegebenen Daten (Name, E-Mail-Adresse, Telefonnummer,
                Unternehmensname und Projektbeschreibung) ausschließlich zur Bearbeitung Ihrer
                Anfrage und zur Angebotserstellung verarbeitet (Art. 6 Abs. 1 lit. b DSGVO). Eine
                Weitergabe an unbefugte Dritte erfolgt nicht.
              </p>
              <p className="mt-2">
                Bei Nutzung der optionalen WhatsApp-Links verlassen Sie unsere Website und
                kommunizieren direkt über den Dienst WhatsApp (WhatsApp Ireland Limited). Die
                Nutzung von WhatsApp erfolgt freiwillig auf Basis Ihrer Einwilligung bzw.
                Anfrageinitiierung (Art. 6 Abs. 1 lit. a / b DSGVO). Alternativ erreichen Sie uns
                jederzeit per E-Mail oder Telefon.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                4. Lokale Speicherung im Browser (localStorage)
              </h2>
              <p>
                Zur Speicherung Ihrer gewählten Anzeigesprache (Deutsch / Englisch) sowie Ihrer
                Datenschutz-Auswahl (<code className="text-zinc-100">mb_cookie_consent</code>) nutzt
                Ihr Browser die lokale Speicherfunktion (<code className="text-zinc-100">localStorage</code>).
                Diese technisch erforderlichen Einstellungen bleiben lokal auf Ihrem Endgerät und
                werden nicht ohne Ihre Einwilligung an Drittanbieter übertragen.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                5. Google Tag Manager &amp; Google Analytics 4 (G-38PVK9VT6H)
              </h2>
              <p>
                Sofern Sie über unseren Cookie-Banner ausdrücklich einwilligen (Rechtsgrundlage:
                Art. 6 Abs. 1 lit. a DSGVO i. V. m. § 25 Abs. 1 TDDDG), setzen wir den Google Tag
                Manager (<code className="text-zinc-100">GTM-MX2ZFWZN</code>) sowie Google Analytics
                4 (<code className="text-zinc-100">G-38PVK9VT6H</code>) der Google Ireland Limited
                (Gordon House, Barrow Street, Dublin 4, Irland) ein, um Seitenaufrufe sowie
                Interaktionen (z. B. Klicks auf WhatsApp-Buttons oder Formularanfragen) statistisch
                auszuwerten.
              </p>
              <p className="mt-2">
                Wir nutzen den <strong>Google Consent Mode v2</strong> im strikten Opt-In-Modus:
                Solange Sie nicht auf „Alle akzeptieren“ klicken, bleiben alle Signale (
                <code className="text-zinc-100">analytics_storage</code>,{' '}
                <code className="text-zinc-100">ad_storage</code>,{' '}
                <code className="text-zinc-100">ad_user_data</code>,{' '}
                <code className="text-zinc-100">ad_personalization</code>) auf{' '}
                <code className="text-zinc-100">denied</code> gesetzt und es werden keinerlei
                Google-Tag-Manager- oder Analytics-Skripte geladen.
              </p>
              <p className="mt-2">
                <strong>Widerruf jederzeit möglich:</strong> Sie können Ihre Einwilligung jederzeit
                mit Wirkung für die Zukunft über die Schaltfläche „Cookie-Einstellungen“ unten auf
                dieser Seite oder im Footer widerrufen oder anpassen. Bei einem Widerruf auf „Nur
                notwendige“ werden gesetzte Google-Analytics-Cookies (
                <code className="text-zinc-100">_ga*</code>) automatisch gelöscht.
              </p>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={onOpenCookieSettings}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#c81e32] hover:bg-[#b01829] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'de' ? 'Cookie-Einstellungen öffnen' : 'Open Cookie Settings'}
                  </span>
                </button>
              </div>
            </section>

            <section>
              <h2 className="text-base font-semibold text-white mb-2">
                6. Ihre Rechte als betroffene Person
              </h2>
              <p>
                Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre bei uns
                gespeicherten personenbezogenen Daten (Art. 15 DSGVO), deren Berichtigung (Art. 16
                DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO),
                Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung (Art.
                21 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde
                (Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen –
                LDI NRW) zu.
              </p>
            </section>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs">
            <Link to="/impressum/" className="text-zinc-200 underline underline-offset-4 hover:text-white">
              {language === 'de' ? 'Impressum' : 'Imprint'}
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

export default PrivacyPage;
