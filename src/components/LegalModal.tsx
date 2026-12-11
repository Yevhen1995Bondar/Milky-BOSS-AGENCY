import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  legalModal: 'imprint' | 'privacy';
  language: 'de' | 'en';
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ legalModal, language, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/85"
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
            onClick={onClose}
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
                  <a href="mailto:agency@milkyboss.de" className="text-white hover:underline">
                    agency@milkyboss.de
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
                  <a href="mailto:agency@milkyboss.de" className="text-white hover:underline">
                    agency@milkyboss.de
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
                  Wenn Sie uns über das Kontaktformular, den Kalkulator, per E-Mail oder telefonisch kontaktieren, werden Ihre angegebenen Daten (Name, E-Mail-Adresse, Telefonnummer, Unternehmensname und Projektbeschreibung) ausschließlich zur Bearbeitung Ihrer Anfrage und zur Angebotserstellung verarbeitet (Art. 6 Abs. 1 lit. b DSGVO). Eine Weitergabe an unbefugte Dritte erfolgt nicht.
                </p>
                <p className="mt-2">
                  Bei Nutzung der optionalen WhatsApp-Links verlassen Sie unsere Website und kommunizieren direkt über den Dienst WhatsApp (WhatsApp Ireland Limited). Die Nutzung von WhatsApp erfolgt freiwillig auf Basis Ihrer Einwilligung bzw. Anfrageinitiierung (Art. 6 Abs. 1 lit. a / b DSGVO). Alternativ erreichen Sie uns jederzeit per E-Mail oder Telefon.
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-1">4. Lokale Speicherung im Browser (localStorage)</h4>
                <p>
                  Zur Speicherung Ihrer gewählten Anzeigesprache (Deutsch / Englisch) sowie Ihrer Datenschutz-Auswahl (<code className="text-zinc-200">mb_cookie_consent</code>) nutzt Ihr Browser die lokale Speicherfunktion (<code className="text-zinc-200">localStorage</code>). Diese technisch erforderlichen Einstellungen bleiben lokal auf Ihrem Endgerät und werden nicht ohne Ihre Einwilligung an Drittanbieter übertragen.
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-1">5. Google Tag Manager &amp; Google Analytics 4 (G-38PVK9VT6H)</h4>
                <p>
                  Sofern Sie über unseren Cookie-Banner ausdrücklich einwilligen (Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO i. V. m. § 25 Abs. 1 TDDDG), setzen wir den Google Tag Manager (<code className="text-zinc-200">GTM-MX2ZFWZN</code>) sowie Google Analytics 4 (<code className="text-zinc-200">G-38PVK9VT6H</code>) der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland) ein, um Seitenaufrufe sowie Interaktionen (z. B. Klicks auf WhatsApp-Buttons oder Formularanfragen) statistisch auszuwerten.
                </p>
                <p className="mt-2">
                  Wir nutzen den <strong>Google Consent Mode v2</strong> im strikten Opt-In-Modus: Solange Sie nicht auf „Alle akzeptieren“ klicken, bleiben alle Signale (<code className="text-zinc-200">analytics_storage</code>, <code className="text-zinc-200">ad_storage</code>, <code className="text-zinc-200">ad_user_data</code>, <code className="text-zinc-200">ad_personalization</code>) auf <code className="text-zinc-200">denied</code> gesetzt und es werden keinerlei Google-Tag-Manager- oder Analytics-Skripte geladen.
                </p>
                <p className="mt-2">
                  <strong>Widerruf jederzeit möglich:</strong> Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über den Link <strong>„Cookie-Einstellungen“</strong> im Footer dieser Website widerrufen oder anpassen. Bei einem Widerruf auf „Nur notwendige“ werden gesetzte Google-Analytics-Cookies (<code className="text-zinc-200">_ga*</code>) automatisch gelöscht.
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-1">6. Ihre Rechte als betroffene Person</h4>
                <p>
                  Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten (Art. 15 DSGVO), deren Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde (Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen – LDI NRW) zu.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
