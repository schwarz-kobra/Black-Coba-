import React, { useState } from 'react';
import { User, BrevoEmailLog } from '../types';
import { X, Mail, Lock, ShieldCheck, ArrowRight, CheckCircle2, User as UserIcon, AlertCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register';
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  onLogBrevoEmail: (emailLog: BrevoEmailLog) => void;
  onOpenLegal: (type: 'agb' | 'datenschutz') => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
  onLoginSuccess,
  onLogBrevoEmail,
  onOpenLegal
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register form state (Brevo OTP flow with mandatory AGB & DSGVO)
  const [regStep, setRegStep] = useState<1 | 2>(1);
  const [regEmail, setRegEmail] = useState('');
  const [regOtp, setRegOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regAgbAccepted, setRegAgbAccepted] = useState(false);
  const [regBotCheck, setRegBotCheck] = useState(false);
  const [regError, setRegError] = useState('');

  if (!isOpen) return null;

  // Handle Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail || !loginPassword) {
      setLoginError('Bitte gib deine E-Mail-Adresse und dein Passwort ein.');
      return;
    }

    const isAdmin = loginEmail.toLowerCase().includes('admin');
    const username = loginEmail.split('@')[0];
    const user: User = {
      id: isAdmin ? 1 : Date.now(),
      username: isAdmin ? 'GamerGridAdmin' : username,
      email: loginEmail,
      is_admin: isAdmin ? 1 : 0,
      avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`,
      created_at: new Date().toISOString()
    };

    onLoginSuccess(user);
    onClose();
  };

  // Step 1: Request Brevo 6-digit OTP
  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regEmail || !regEmail.includes('@')) {
      setRegError('Bitte gib eine gültige E-Mail-Adresse ein.');
      return;
    }

    // Generate random 6 digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setRegOtp(code); // Pre-fill in demo so user can test effortlessly

    // Trigger simulated Brevo transactional email
    const emailLog: BrevoEmailLog = {
      id: `brevo_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('de-DE'),
      recipientEmail: regEmail,
      recipientName: 'Neuer GAMERGRID Nutzer',
      subject: `Dein GAMERGRID Bestätigungscode: ${code}`,
      type: 'otp',
      htmlPreview: `
        <div style="font-family: sans-serif; padding: 16px;">
          <h3 style="color: #16a34a;">GAMERGRID Registrierung (Österreich & DACH)</h3>
          <p>Dein 6-stelliger Einmal-Sicherheitscode lautet:</p>
          <div style="font-size: 28px; font-weight: bold; letter-spacing: 4px; color: #16a34a; margin: 16px 0;">${code}</div>
          <p style="color: #64748b; font-size: 12px;">Gültig für 15 Minuten. Versendet via Brevo API v3.</p>
        </div>
      `
    };
    onLogBrevoEmail(emailLog);

    setRegStep(2);
  };

  // Step 2: Verify OTP and validate AGB & Bot Check
  const handleCompleteRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    if (!regAgbAccepted) {
      setRegError('Bitte akzeptiere die AGB und die Datenschutzerklärung (DSGVO / Österreich), um fortzufahren.');
      return;
    }

    if (!regBotCheck) {
      setRegError('Bitte bestätige die Bot-Sicherheitsabfrage ("Ich bin kein Bot").');
      return;
    }

    if (regOtp !== generatedOtp) {
      setRegError('Ungültiger Bestätigungscode. Bitte prüfe deine E-Mail.');
      return;
    }

    if (!regUsername || regPassword.length < 6) {
      setRegError('Bitte wähle einen Benutzernamen und ein sicheres Passwort mit min. 6 Zeichen.');
      return;
    }

    const newUser: User = {
      id: Date.now(),
      username: regUsername.trim(),
      email: regEmail.trim(),
      is_admin: 0,
      avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(regUsername)}`,
      created_at: new Date().toISOString()
    };

    onLoginSuccess(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative border border-slate-100 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Title */}
        <div className="mb-5 text-center">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2 font-black text-lg">
            <i className="fa-solid fa-gamepad"></i>
          </div>
          <h2 className="text-xl font-black text-slate-900">
            GAMER<span className="text-emerald-600">GRID</span> Konto
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Melde dich an oder registriere dich kostenlos in wenigen Sekunden
          </p>
        </div>

        {/* Direct OAuth Buttons at Top */}
        <div className="space-y-2 mb-6">
          <button
            type="button"
            onClick={() => {
              const user: User = {
                id: Date.now(),
                username: 'DiscordUser_' + Math.floor(100 + Math.random() * 900),
                email: 'discord.user@gamergrid.at',
                is_admin: 0,
                avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=DiscordUser'
              };
              onLoginSuccess(user);
              onClose();
            }}
            className="w-full py-2.5 px-3 rounded-xl border border-slate-200 hover:border-indigo-400 bg-white hover:bg-indigo-50/40 text-slate-700 text-xs font-bold flex items-center justify-center gap-2.5 transition-colors shadow-xs"
          >
            <i className="fa-brands fa-discord text-indigo-600 text-base"></i>
            <span>Mit Discord anmelden / registrieren</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const user: User = {
                id: Date.now(),
                username: 'GoogleGamer_' + Math.floor(100 + Math.random() * 900),
                email: 'google.user@gamergrid.at',
                is_admin: 0,
                avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=GoogleUser'
              };
              onLoginSuccess(user);
              onClose();
            }}
            className="w-full py-2.5 px-3 rounded-xl border border-slate-200 hover:border-red-400 bg-white hover:bg-red-50/40 text-slate-700 text-xs font-bold flex items-center justify-center gap-2.5 transition-colors shadow-xs"
          >
            <i className="fa-brands fa-google text-red-500 text-base"></i>
            <span>Mit Google anmelden / registrieren</span>
          </button>
        </div>

        <div className="relative flex items-center justify-center mb-6">
          <div className="border-t border-slate-200 w-full"></div>
          <span className="bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 absolute">
            Oder mit E-Mail
          </span>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-200 mb-5">
          <button 
            onClick={() => { setMode('login'); setLoginError(''); }}
            className={`flex-1 pb-3 text-xs font-extrabold border-b-2 text-center transition-colors ${
              mode === 'login'
                ? 'border-emerald-600 text-emerald-600'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Anmelden (Login)
          </button>
          <button 
            onClick={() => { setMode('register'); setRegError(''); }}
            className={`flex-1 pb-3 text-xs font-extrabold border-b-2 text-center transition-colors ${
              mode === 'register'
                ? 'border-emerald-600 text-emerald-600'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Kostenlos Registrieren (E-Mail OTP)
          </button>
        </div>

        {/* TAB 1: LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {loginError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                E-Mail-Adresse
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@beispiel.at"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Tipp für Admin: <code>admin@gamergrid.de</code>
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Passwort
                </label>
                <button
                  type="button"
                  onClick={() => alert("Passwort-Reset-Link wurde per Brevo E-Mail an dich gesendet!")}
                  className="text-[11px] text-emerald-600 hover:underline"
                >
                  Passwort vergessen?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-xs transition-colors"
            >
              Jetzt Einloggen
            </button>
          </form>
        )}

        {/* TAB 2: REGISTER FORM WITH BREVO OTP & MANDATORY AGB */}
        {mode === 'register' && (
          <div className="space-y-4">
            {regError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{regError}</span>
              </div>
            )}

            {regStep === 1 ? (
              <form onSubmit={handleRequestOtp} className="space-y-3.5">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Wir senden dir zur Sicherheitsüberprüfung einen <strong>6-stelligen OTP-Code per E-Mail</strong> (Brevo REST API).
                </p>
                
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Deine E-Mail-Adresse *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="name@beispiel.at"
                      required
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>6-stelligen E-Mail Code anfordern</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleCompleteRegister} className="space-y-3.5">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Sicherheitscode per E-Mail gesendet an: <strong>{regEmail}</strong></span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    6-stelliger Bestätigungscode (E-Mail OTP) *
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={regOtp}
                    onChange={(e) => setRegOtp(e.target.value)}
                    placeholder="123456"
                    className="w-full text-center tracking-widest font-mono text-lg font-black px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 bg-slate-50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Dein Benutzername *
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      placeholder="z.B. BauerWien_25"
                      required
                      className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Passwort (min. 6 Zeichen) *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                {/* MANDATORY AGB & DSGVO CHECKBOX AS REQUESTED */}
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="agbCheckbox"
                      checked={regAgbAccepted}
                      onChange={(e) => setRegAgbAccepted(e.target.checked)}
                      className="w-4 h-4 mt-0.5 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
                    />
                    <label htmlFor="agbCheckbox" className="text-slate-700 font-medium leading-tight cursor-pointer">
                      Ich akzeptiere ausdrücklich die{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('agb')}
                        className="text-emerald-700 font-bold underline hover:text-emerald-800"
                      >
                        AGB
                      </button>{' '}
                      und die{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('datenschutz')}
                        className="text-emerald-700 font-bold underline hover:text-emerald-800"
                      >
                        Datenschutzerklärung (DSGVO / Österreich)
                      </button>
                      . *
                    </label>
                  </div>

                  {/* MANDATORY BOT CHECKBOX */}
                  <div className="flex items-center gap-2.5 pt-1 border-t border-slate-200">
                    <input
                      type="checkbox"
                      id="botCheckbox"
                      checked={regBotCheck}
                      onChange={(e) => setRegBotCheck(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
                    />
                    <label htmlFor="botCheckbox" className="text-slate-700 font-medium cursor-pointer">
                      Ich bin kein Bot (Spam-Schutz) *
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl transition-colors shadow-xs"
                >
                  Registrierung verbindlich abschließen
                </button>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
