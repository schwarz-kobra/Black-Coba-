import React, { useState } from 'react';
import { ModItem, RobloxCode, BrevoEmailLog } from '../types';
import { 
  X, 
  ShieldAlert, 
  CheckCircle, 
  XCircle, 
  Trash2, 
  Plus, 
  Lock, 
  KeyRound, 
  Mail, 
  ShieldCheck, 
  ExternalLink,
  AlertCircle
} from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  pendingMods: ModItem[];
  allMods: ModItem[];
  robloxCodes: RobloxCode[];
  onApproveMod: (modId: number) => void;
  onRejectMod: (modId: number, reason: string) => void;
  onDeleteMod: (modId: number) => void;
  onAddRobloxCode: (code: Omit<RobloxCode, 'id'>) => void;
  onDeleteRobloxCode: (codeId: number) => void;
  globalCommentsEnabled: boolean;
  onToggleGlobalComments: (enabled: boolean) => void;
  globalLikesEnabled: boolean;
  onToggleGlobalLikes: (enabled: boolean) => void;
  onToggleModComments: (modId: number, enabled: boolean) => void;
  onLogBrevoEmail: (emailLog: BrevoEmailLog) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  pendingMods,
  allMods,
  robloxCodes,
  onApproveMod,
  onRejectMod,
  onDeleteMod,
  onAddRobloxCode,
  onDeleteRobloxCode,
  globalCommentsEnabled,
  onToggleGlobalComments,
  globalLikesEnabled,
  onToggleGlobalLikes,
  onToggleModComments,
  onLogBrevoEmail
}) => {
  // Security Gate State (Password + E-Mail OTP 2FA)
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminOtp, setAdminOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [securityError, setSecurityError] = useState('');

  const [activeTab, setActiveTab] = useState<'queue' | 'allMods' | 'codes' | 'settings'>('queue');

  // Roblox code form
  const [newGame, setNewGame] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newReward, setNewReward] = useState('');

  if (!isOpen) return null;

  // Request Admin 2FA Code via E-Mail
  const handleRequestAdminOtp = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setAdminOtp(code); // Pre-filled for convenience in demo
    setOtpSent(true);

    onLogBrevoEmail({
      id: `admin_otp_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('de-DE'),
      recipientEmail: 'admin@gamergrid.de',
      recipientName: 'GamerGrid Administrator',
      subject: `🚨 GAMERGRID Admin-Sicherheitscode: ${code}`,
      type: 'otp',
      htmlPreview: `
        <div style="font-family: sans-serif; padding: 16px;">
          <h3 style="color: #dc2626;">GAMERGRID Admin 2FA Zugriff</h3>
          <p>Ein Administrator-Login wurde angefordert. Dein Einmalcode lautet:</p>
          <div style="font-size: 28px; font-weight: bold; letter-spacing: 4px; color: #dc2626; margin: 16px 0;">${code}</div>
          <p style="color: #64748b; font-size: 12px;">Wenn du diese Anfrage nicht initiiert hast, ändere sofort dein Admin-Passwort.</p>
        </div>
      `
    });
  };

  // Verify Admin credentials
  const handleUnlockAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError('');

    // Default admin password 'admin123'
    if (adminPassword !== 'admin123') {
      setSecurityError('Falsches Admin-Passwort. (Standard: admin123)');
      return;
    }

    if (!otpSent) {
      setSecurityError('Bitte fordere zuerst den 6-stelligen E-Mail-Sicherheitscode an.');
      return;
    }

    if (adminOtp !== generatedOtp) {
      setSecurityError('Ungültiger E-Mail-Sicherheitscode.');
      return;
    }

    setIsUnlocked(true);
  };

  const handleAddCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGame || !newCode || !newReward) return;

    onAddRobloxCode({
      game_title: newGame.trim(),
      code: newCode.trim(),
      reward: newReward.trim(),
      status: 'active',
      verified_at: new Date().toISOString().split('T')[0]
    });

    setNewGame('');
    setNewCode('');
    setNewReward('');
  };

  const handleRejectPrompt = (modId: number) => {
    const reason = prompt('Ablehnungsgrund eingeben (wird per Brevo-E-Mail an den Einreicher gesendet):');
    if (reason !== null) {
      onRejectMod(modId, reason || 'Entspricht nicht den Qualitätsrichtlinien.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-6 sm:p-7 shadow-2xl relative border border-slate-100 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* SECURITY GATE: PASSWORD + E-MAIL OTP */}
        {!isUnlocked ? (
          <div className="max-w-md mx-auto py-6 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto shadow-xs">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-black text-slate-900">
                Geschützter Admin-Bereich
              </h2>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Der Zugang zum Moderations- und Managementsystem erfordert das <strong>Admin-Passwort</strong> und eine <strong>E-Mail 2FA Verifizierung</strong>.
              </p>
            </div>

            <form onSubmit={handleUnlockAdmin} className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
              {securityError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{securityError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  1. Admin Master-Passwort *
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Standard: admin123"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700">
                    2. E-Mail 2FA-Code (an admin@gamergrid.de) *
                  </label>
                  <button
                    type="button"
                    onClick={handleRequestAdminOtp}
                    className="text-[11px] font-bold text-emerald-700 hover:underline flex items-center gap-1"
                  >
                    <Mail className="w-3 h-3" />
                    <span>{otpSent ? 'Code erneut senden' : 'Code jetzt anfordern'}</span>
                  </button>
                </div>
                
                <input
                  type="text"
                  maxLength={6}
                  value={adminOtp}
                  onChange={(e) => setAdminOtp(e.target.value)}
                  placeholder={otpSent ? "6-stelligen Code eingeben" : "Zuerst oben Code anfordern"}
                  required
                  className="w-full text-center font-mono tracking-widest text-base font-black px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs focus:outline-none focus:border-red-600"
                />
              </div>

              {otpSent && (
                <p className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Sicherheitscode wurde per Brevo E-Mail an admin@gamergrid.de geschickt!</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Dashboard entsperren</span>
              </button>
            </form>
          </div>
        ) : (
          /* UNLOCKED ADMIN DASHBOARD */
          <div className="space-y-5">
            {/* Title & Lock Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-1 bg-red-100 text-red-700 font-extrabold text-xs rounded-lg flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> 2FA ENTSPERRT
                </span>
                <h2 className="text-lg font-bold text-slate-900">
                  Moderationsbereich & Portalkontrolle
                </h2>
              </div>

              <button
                onClick={() => setIsUnlocked(false)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto"
              >
                <Lock className="w-3 h-3 text-slate-500" />
                <span>Bereich wieder sperren</span>
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap border-b border-slate-200 mb-6 text-xs font-bold gap-6">
              <button
                onClick={() => setActiveTab('queue')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'queue'
                    ? 'border-emerald-600 text-emerald-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>Warteschlange ("Mod-Anfragen")</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-mono font-bold">
                  {pendingMods.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('allMods')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'allMods'
                    ? 'border-emerald-600 text-emerald-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>Alle Posts & Mods ({allMods.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('codes')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'codes'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>Roblox Codes Manager ({robloxCodes.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === 'settings'
                    ? 'border-emerald-600 text-emerald-600'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <span>Globale Einstellungen</span>
              </button>
            </div>

            {/* TAB 1: MODERATION QUEUE */}
            {activeTab === 'queue' && (
              <div className="space-y-4">
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-center justify-between">
                  <div>
                    <strong>Prüfpflicht:</strong> Eingereichte Mods sind öffentlich unsichtbar, bis sie freigegeben werden.
                  </div>
                  <span className="text-[11px] text-amber-700">Brevo E-Mail & Discord Webhook aktiv</span>
                </div>

                {pendingMods.length === 0 ? (
                  <div className="py-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-6">
                    <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                    <h4 className="text-sm font-bold text-slate-800">Keine ausstehenden Einreichungen</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Alle Mod-Anfragen wurden moderiert und freigeschaltet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingMods.map((m) => (
                      <div 
                        key={m.id}
                        className="p-4 bg-white border border-slate-200 rounded-xl shadow-xs space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">
                                PENDING APPROVAL
                              </span>
                              <span className="text-xs text-slate-400">
                                Kategorie: <strong className="text-slate-700">{m.category_name}</strong>
                              </span>
                            </div>
                            <h4 className="text-base font-bold text-slate-900 mt-1">{m.title}</h4>
                            <div className="text-xs text-slate-500 mt-0.5">
                              Einreicher: <strong className="text-slate-800">{m.submitter_username || m.author_name}</strong> ({m.submitter_email}) · Version: {m.version}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => handleRejectPrompt(m.id)}
                              className="px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-lg border border-red-200 transition-colors"
                            >
                              Ablehnen
                            </button>
                            <button
                              onClick={() => onApproveMod(m.id)}
                              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>Freigeben & Discord Webhook</span>
                            </button>
                          </div>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-600 leading-relaxed border border-slate-100">
                          {m.description}
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1">
                          <a
                            href={m.download_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" /> Download Link prüfen
                          </a>
                          <span className="text-slate-400 font-mono text-[11px]">
                            Eingereicht am: {new Date(m.created_at).toLocaleString('de-DE')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: ALL MODS */}
            {activeTab === 'allMods' && (
              <div className="space-y-4">
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 text-[11px]">
                      <tr>
                        <th className="py-2.5 px-4">Titel</th>
                        <th className="py-2.5 px-4">Kategorie</th>
                        <th className="py-2.5 px-4">Downloads</th>
                        <th className="py-2.5 px-4">Status</th>
                        <th className="py-2.5 px-4">Kommentare</th>
                        <th className="py-2.5 px-4 text-right">Löschen</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {allMods.map((m) => (
                        <tr key={m.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-4 font-semibold text-slate-900">{m.title}</td>
                          <td className="py-2.5 px-4 text-slate-500">{m.category_name}</td>
                          <td className="py-2.5 px-4 font-mono">{m.downloads_count}</td>
                          <td className="py-2.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              m.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {m.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-4">
                            <button
                              onClick={() => onToggleModComments(m.id, !m.comments_enabled)}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                m.comments_enabled !== false ? 'bg-slate-100 text-slate-700' : 'bg-red-50 text-red-700'
                              }`}
                            >
                              {m.comments_enabled !== false ? 'Aktiv' : 'Gesperrt'}
                            </button>
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              onClick={() => {
                                if (confirm(`Mod "${m.title}" wirklich löschen?`)) {
                                  onDeleteMod(m.id);
                                }
                              }}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: ROBLOX CODES */}
            {activeTab === 'codes' && (
              <div className="space-y-6">
                <form onSubmit={handleAddCodeSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Spielname</label>
                    <input
                      type="text"
                      value={newGame}
                      onChange={(e) => setNewGame(e.target.value)}
                      placeholder="z.B. Blox Fruits"
                      required
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Code</label>
                    <input
                      type="text"
                      value={newCode}
                      onChange={(e) => setNewCode(e.target.value)}
                      placeholder="PROMO2026"
                      required
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 font-mono focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Belohnung</label>
                    <input
                      type="text"
                      value={newReward}
                      onChange={(e) => setNewReward(e.target.value)}
                      placeholder="z.B. 25.000 Beli"
                      required
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="w-full py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" /> Code Hinzufügen
                    </button>
                  </div>
                </form>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 text-[11px]">
                      <tr>
                        <th className="py-2.5 px-4">Spiel</th>
                        <th className="py-2.5 px-4">Code</th>
                        <th className="py-2.5 px-4">Belohnung</th>
                        <th className="py-2.5 px-4">Status</th>
                        <th className="py-2.5 px-4 text-right">Löschen</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {robloxCodes.map((c) => (
                        <tr key={c.id}>
                          <td className="py-2.5 px-4 font-bold text-slate-900">{c.game_title}</td>
                          <td className="py-2.5 px-4 font-mono font-bold text-orange-600">{c.code}</td>
                          <td className="py-2.5 px-4 text-slate-600">{c.reward}</td>
                          <td className="py-2.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              c.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                            }`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              onClick={() => onDeleteRobloxCode(c.id)}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: SETTINGS */}
            {activeTab === 'settings' && (
              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-800">Globale Kommentarfunktion</div>
                      <div className="text-slate-500 text-[11px]">
                        Wenn deaktiviert, können auf keinen Mods neue Kommentare hinterlassen werden.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={globalCommentsEnabled}
                      onChange={(e) => onToggleGlobalComments(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                    <div>
                      <div className="font-bold text-slate-800">Globale Mod-Bewertung & Likes</div>
                      <div className="text-slate-500 text-[11px]">
                        Erlaubt Besuchern das Vergeben von Herzen / Upvotes für Mods.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={globalLikesEnabled}
                      onChange={(e) => onToggleGlobalLikes(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
