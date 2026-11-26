import React, { useEffect, useState } from 'react';
import { CONTACT_EMAIL, CONTACT_PHONE, LOCATION_CITY } from '../data/content';
import { Lock, X } from 'lucide-react';
import { MilkyBossLogo } from './MilkyBossLogo';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import { EditableText } from './EditableText';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'imprint' | 'privacy' | null>(null);
  const { dict, language } = useLanguage();
  const { getText, openAdminModal } = useCms();
  const f = dict.footer;

  const email = getText('contact.email', CONTACT_EMAIL, true);
  const phone = getText('contact.phone', CONTACT_PHONE, true);
  const addressDefault = LOCATION_CITY;

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  return (
    <footer className="bg-[#07080c] border-t border-white/10 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="inline-flex items-center group" aria-label="Milky BOSS Agency Home">
              <MilkyBossLogo size="md" />
            </a>
            <EditableText
              as="p"
              contentKey="footer.desc"
              defaultValue={f.desc}
              multiline
              label="Описание в футере"
              className="text-zinc-400 max-w-sm leading-relaxed block"
            />
            <div className="text-zinc-400">
              {language === 'de' ? 'Standort:' : 'Region:'}{' '}
              <EditableText
                contentKey="contact.footerRegion"
                defaultValue={addressDefault}
                shared
                label="Регион работы"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-white font-semibold uppercase tracking-wider text-[11px]">
              {f.services_title}
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Websites & Landingpages' : 'Websites & Landing Pages'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Shopify Onlineshops' : 'Shopify Online Stores'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Foto & Video vor Ort (NRW)' : 'On-Site Photo & Video (NRW)'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Google & Meta Ads Lokal' : 'Local Google & Meta Ads'}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {language === 'de' ? 'Über uns (Team Köln)' : 'About Us (Cologne Team)'}
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation & Contact */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-white font-semibold uppercase tracking-wider text-[11px]">
              {language === 'de' ? 'Direkter Kontakt' : 'Direct Contact'}
            </div>
            <div className="space-y-2 text-zinc-300">
              <div>
                {language === 'de' ? 'E-Mail:' : 'Email:'}{' '}
                <a href={`mailto:${email}`} className="text-white hover:underline">
                  <EditableText
                    contentKey="contact.email"
                    defaultValue={CONTACT_EMAIL}
                    shared
                    label="Email агентства"
                  />
                </a>
              </div>
              <div>
                {language === 'de' ? 'Telefon & WhatsApp:' : 'Phone & WhatsApp:'}{' '}
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="text-white hover:underline">
                  <EditableText
                    contentKey="contact.phone"
                    defaultValue={CONTACT_PHONE}
                    shared
                    label="Телефон агентства"
                  />
                </a>
              </div>
              <div className="text-zinc-400 text-[11px] pt-1">
                {language === 'de'
                  ? 'Kostenlose Erstberatung (ca. 20 Min. per Telefon oder WhatsApp)'
                  : 'Free discovery consultation (approx. 20 min via Phone or WhatsApp)'}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 space-y-5">
          <p className="text-zinc-400 text-[11px] leading-relaxed">
            {f.tax_notice}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-zinc-400 text-[11px] text-center sm:text-left">
              &copy; {new Date().getFullYear()} Milky BOSS Agency · Yevhen Bondar.{' '}
              <EditableText contentKey="footer.rights" defaultValue={f.rights} label="Права в футере" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-[11px]">
              <button
                type="button"
                onClick={() => setLegalModal('imprint')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {f.imprint}
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {f.privacy}
              </button>
              <a href="#" className="hover:text-white transition-colors">
                {language === 'de' ? 'Nach oben ↑' : 'Back to top ↑'}
              </a>
              <button
                type="button"
                onClick={() => openAdminModal('leads')}
                aria-label="Admin"
                title="Admin (#admin)"
                className="p-1 text-zinc-600 hover:text-zinc-300 opacity-60 hover:opacity-100 transition-all cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#11141c] border border-white/10 rounded-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <h3 id="legal-modal-title" className="text-lg font-bold text-white font-display">
                {legalModal === 'imprint'
                  ? language === 'de'
                    ? 'Impressum (Angaben gemäß § 5 DDG)'
                    : 'Imprint / Legal Notice (§ 5 DDG)'
                  : language === 'de'
                    ? 'Datenschutzerklärung (DSGVO)'
                    : 'Privacy Policy (GDPR)'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={language === 'de' ? 'Modal schließen' : 'Close modal'}
                className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 text-xs sm:text-[13px] text-zinc-300 space-y-5 leading-relaxed">
              {legalModal === 'imprint' ? (
                <>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Angaben gemäß § 5 DDG</h4>
                    <p>
                      Milky BOSS Agency<br />
                      Inhaber: Yevhen Bondar<br />
                      Hirtsieferstraße 11<br />
                      51067 Köln<br />
                      Deutschland
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">Kontakt</h4>
                    <p>
                      Telefon / WhatsApp:{' '}
                      <a href="tel:+4915730225786" className="text-white hover:underline">
                        +49 157 302 257 86
                      </a>
                      <br />
                      E-Mail:{' '}
                      <a href="mailto:yevhen.bondar.2023@gmail.com" className="text-white hover:underline">
                        yevhen.bondar.2023@gmail.com
                      </a>
                      <br />
                      Website: https://agency.milkyboss.de/
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">Umsatzsteuer-Hinweis (§ 19 UStG)</h4>
                    <p>
                      Kleinunternehmer gemäß § 19 UStG (es wird keine Umsatzsteuer berechnet).<br />
                      Alle angegebenen Preise sind Endpreise. Aufgrund des Kleinunternehmerstatus gemäß § 19 UStG wird keine Umsatzsteuer erhoben und daher auch nicht ausgewiesen.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h4>
                    <p>
                      Yevhen Bondar<br />
                      Hirtsieferstraße 11<br />
                      51067 Köln, Deutschland
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">Verbraucherstreitbeilegung / Universalschlichtungsstelle</h4>
                    <p className="text-zinc-400">
                      Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Unsere Angebote richten sich vorrangig an gewerbliche Kunden, Selbstständige und Unternehmen.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h4 className="text-white font-semibold mb-1">1. Verantwortlicher im Sinne der DSGVO</h4>
                    <p>
                      Yevhen Bondar (Milky BOSS Agency)<br />
                      Hirtsieferstraße 11, 51067 Köln, Deutschland<br />
                      Telefon / WhatsApp: +49 157 302 257 86<br />
                      E-Mail:{' '}
                      <a href="mailto:yevhen.bondar.2023@gmail.com" className="text-white hover:underline">
                        yevhen.bondar.2023@gmail.com
                      </a>
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">2. Hosting über Netlify</h4>
                    <p>
                      Diese Website wird bei dem Cloud-Hosting-Anbieter Netlify, Inc. (512 2nd Street, Suite 350, San Francisco, CA 94107, USA) gehostet. Beim Aufruf unserer Seiten erfasst der Webserver automatisch technische Zugriffsdaten in Server-Logfiles (z. B. IP-Adresse, Datum und Uhrzeit des Zugriffs, Browsertyp und Betriebssystem), um einen sicheren und stabilen Betrieb zu gewährleisten. Rechtsgrundlage ist unser berechtigtes Interesse an einer fehlerfreien Bereitstellung gemäß Art. 6 Abs. 1 lit. f DSGVO.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">3. Kontaktaufnahme per Formular, E-Mail &amp; WhatsApp</h4>
                    <p>
                      Wenn Sie uns über das Kontaktformular, per E-Mail oder telefonisch kontaktieren, werden Ihre angegebenen Daten (Name, E-Mail-Adresse, Telefonnummer, Unternehmensname und Projektbeschreibung) ausschließlich zur Bearbeitung Ihrer Anfrage und zur Angebotserstellung gespeichert (Art. 6 Abs. 1 lit. b DSGVO). Eine Weitergabe an unbefugte Dritte erfolgt nicht.
                    </p>
                    <p className="mt-2">
                      Bei Nutzung der optionalen WhatsApp-Links verlassen Sie unsere Website und kommunizieren direkt über den Dienst WhatsApp (WhatsApp Ireland Limited). Die Nutzung von WhatsApp erfolgt freiwillig auf Basis Ihrer Einwilligung bzw. Anfrageinitiierung (Art. 6 Abs. 1 lit. a / b DSGVO). Alternativ erreichen Sie uns jederzeit per E-Mail oder Telefon.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">4. Lokale Speicherung im Browser (localStorage)</h4>
                    <p>
                      Wir verwenden keine unnötigen Werbe- oder Tracking-Cookies. Zur Speicherung Ihrer gewählten Anzeigesprache (Deutsch / Englisch) nutzt Ihr Browser ausschließlich die lokale Speicherfunktion (<code className="text-zinc-200">localStorage</code>). Diese Einstellung bleibt rein lokal auf Ihrem Endgerät und wird nicht an Werbenetzwerke übertragen.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-1">5. Ihre Rechte als betroffene Person</h4>
                    <p>
                      Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten (Art. 15 DSGVO), deren Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde (Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen – LDI NRW) zu.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
