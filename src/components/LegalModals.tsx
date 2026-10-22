import React from 'react';
import { X, ShieldCheck, Scale, FileText } from 'lucide-react';

interface LegalModalsProps {
  type: 'impressum' | 'agb' | 'datenschutz' | null;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-100 max-h-[88vh] overflow-y-auto text-xs text-slate-700 space-y-4">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* IMPRESSUM (ÖSTERREICH / ECG & MEDIENGESETZ) */}
        {type === 'impressum' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 font-bold uppercase tracking-wider text-[11px]">
              <Scale className="w-4 h-4" /> Gesetzliche Anbieterkennzeichnung (Österreich)
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Impressum & Offenlegung gem. § 25 Mediengesetz und § 5 E-Commerce-Gesetz (ECG)
            </h2>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">Medieninhaber & Betreiber:</h3>
              <p className="font-semibold text-slate-800">GAMERGRID Media e.U.</p>
              <p>Inhaber: Mag. Alexander Brandstätter</p>
              <p>Mariahilfer Straße 101 / Top 14<br />1060 Wien, Österreich</p>
              <p>E-Mail: <a href="mailto:support@gamergrid.at" className="text-emerald-600 font-semibold underline">support@gamergrid.at</a></p>
              <p>Telefon: +43 1 9876543 (Mo-Fr: 09:00 - 17:00 Uhr MEZ)</p>
            </div>

            <div className="space-y-2 leading-relaxed">
              <h4 className="font-bold text-slate-900">Unternehmensdaten & Register:</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Rechtsform:</strong> Eingetragenes Einzelunternehmen (e.U.)</li>
                <li><strong>Firmenbuchnummer:</strong> FN 598432 x</li>
                <li><strong>Firmenbuchgericht:</strong> Handelsgericht Wien</li>
                <li><strong>UID-Nummer:</strong> ATU78945612</li>
                <li><strong>Kammerorganisation:</strong> Wirtschaftskammer Österreich (WKÖ), Wirtschaftskammer Wien, Fachgruppe Werbung und Marktkommunikation / Fachverband UBIT</li>
                <li><strong>Aufsichtsbehörde:</strong> Magistratisches Bezirksamt des VI. Bezirkes (Wien)</li>
                <li><strong>Gewerbeordnung:</strong> Vorschriften abrufbar unter <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer" className="text-emerald-600 underline">www.ris.bka.gv.at</a></li>
              </ul>
            </div>

            <div className="space-y-2 leading-relaxed pt-2 border-t border-slate-100">
              <h4 className="font-bold text-slate-900">Grundlegende Richtung des Mediums (Blattlinie):</h4>
              <p>
                GAMERGRID ist ein unabhängiges redaktionelles Webportal mit Informationen, Tests, Vorstellungen und Download-Verweisen zu Modifikationen für den Landwirtschafts-Simulator 25 (LS25) sowie geprüften Aktionscodes für Roblox. Wir stehen in keiner offiziellen geschäftlichen Verbindung zu Giants Software GmbH oder Roblox Corporation.
              </p>
            </div>

            <div className="space-y-2 leading-relaxed pt-2 border-t border-slate-100">
              <h4 className="font-bold text-slate-900">Haftung für Inhalte und Links:</h4>
              <p>
                Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter im Sinne des § 16 ECG sind wir für fremde Inhalte auf verlinkten Websites nicht verantwortlich, sofern wir keine tatsächliche Kenntnis von rechtswidrigen Tätigkeiten haben. Bei Bekanntwerden von Rechtsverletzungen werden derartige Links oder Mod-Einträge unverzüglich entfernt.
              </p>
            </div>
          </div>
        )}

        {/* AGB (ALLGEMEINE GESCHÄFTSBEDINGUNGEN - ÖSTERREICH) */}
        {type === 'agb' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 font-bold uppercase tracking-wider text-[11px]">
              <FileText className="w-4 h-4" /> Vertragsbedingungen (Österreichisches Recht)
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Allgemeine Nutzungs- & Geschäftsbedingungen (AGB)
            </h2>
            <p className="text-slate-500">Stand: Oktober 2026 · Geltung für GAMERGRID Plattform</p>

            <div className="space-y-3 leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 mb-1">1. Geltungsbereich & Registrierung</h4>
                <p>
                  Diese AGB gelten für die Nutzung der Plattform GAMERGRID. Die Registrierung erfordert die Bestätigung einer gültigen E-Mail-Adresse mittels 6-stelligem Einmalkennwort (OTP-Code) und die Akzeptanz dieser AGB sowie der DSGVO-Datenschutzerklärung.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">2. Mod-Einreichung ("Mod-Anfrage") & Urheberrecht</h4>
                <p>
                  Nutzer, die Modifikationen zur Veröffentlichung einreichen, garantieren, dass sie die alleinigen Urheber sind oder über ausdrückliche Nutzungs- und Weiterverbreitungsrechte des Originalautors verfügen. Jede Einreichung unterliegt einem redaktionellen Prüfverfahren (Moderation) durch GAMERGRID und kann ohne Angabe von Gründen abgelehnt werden.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">3. Haftungsausschluss für Downloads & Spieldateien</h4>
                <p>
                  Das Herunterladen und Installieren von Modifikationen (.zip-Dateien, Skripte) erfolgt stets auf eigene Verantwortung und Gefahr des Nutzers. GAMERGRID haftet nicht für Inkompatibilitäten, Spielabstürze oder Datenverlust im Landwirtschafts-Simulator 25 oder Roblox.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">4. Verhaltensregeln & Moderation</h4>
                <p>
                  Spam, rassistische, hetzerische oder rechtswidrige Kommentare führen zur sofortigen Löschung des Beitrags und Sperrung des GAMERGRID-Benutzerkontos.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">5. Anwendbares Recht & Gerichtsstand</h4>
                <p>
                  Es gilt ausschließlich österreichisches materielles Recht unter Ausschluss des UN-Kaufrechts (CISG). Für Streitigkeiten gilt, soweit gesetzlich zulässig, das sachlich zuständige Gericht in Wien als Gerichtsstand vereinbart.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* DATENSCHUTZERKLÄRUNG (DSGVO & TKG 2021 ÖSTERREICH) */}
        {type === 'datenschutz' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 font-bold uppercase tracking-wider text-[11px]">
              <ShieldCheck className="w-4 h-4" /> Datenschutz nach EU-DSGVO & TKG 2021
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Datenschutzerklärung (Österreich & EU)
            </h2>
            <p className="text-slate-500">Informationen zur Verarbeitung personenbezogener Daten</p>

            <div className="space-y-3 leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 mb-1">1. Verantwortlicher gem. Art. 4 Abs. 7 DSGVO</h4>
                <p>
                  GAMERGRID Media e.U., Mariahilfer Straße 101, 1060 Wien, Österreich. E-Mail: datenschutz@gamergrid.at.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">2. Zwecke der Datenverarbeitung & E-Mail-OTP (Brevo)</h4>
                <p>
                  Zur Bereitstellung unseres Portals, Authentifizierung und Verhinderung von Spam verarbeiten wir deine E-Mail-Adresse und den gewählten Benutzernamen. Der Versand von Bestätigungscodes (6-stelliger OTP-Code), Statusmeldungen zu deinen Mod-Anfragen sowie des Newsletters erfolgt über den europäischen Dienstleister <strong>Brevo (Sendinblue SAS, Paris, Frankreich)</strong> auf Basis eines Auftragsverarbeitungsvertrages (AVV gem. Art. 28 DSGVO).
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">3. Cookies & Technische Session-Daten</h4>
                <p>
                  Wir setzen ausschließlich technisch notwendige Session-Cookies zur Aufrechterhaltung deines Logins sowie zur Speicherung deiner Cookie-Einwilligung ein (§ 165 Abs. 3 TKG 2021). Es findet kein Tracking über Drittanbieter-Werbenetzwerke ohne deine ausdrückliche Zustimmung statt.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-1">4. Deine Rechte nach der DSGVO</h4>
                <p>
                  Dir stehen nach der DSGVO die Rechte auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21) zu. Wende dich hierzu an support@gamergrid.at. Zudem steht dir ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu: <strong>Österreichische Datenschutzbehörde (DSB), Barichgasse 40-42, 1030 Wien (<a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer" className="text-emerald-600 underline">www.dsb.gv.at</a>)</strong>.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors"
          >
            Schließen
          </button>
        </div>

      </div>
    </div>
  );
};
