import React, { useState, useEffect } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('gamergrid_cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('gamergrid_cookie_consent', 'all');
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('gamergrid_cookie_consent', 'essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-8 md:max-w-md z-50 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-slate-200 shadow-xl text-xs space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <Cookie className="w-4 h-4 text-amber-500" />
          <span>Cookie & Datenschutz Einstellungen</span>
        </div>
        <button
          onClick={handleEssentialOnly}
          className="text-slate-400 hover:text-slate-600 p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-slate-500 leading-relaxed">
        Wir nutzen funktionale Cookies, um dein Login-Erlebnis und Präferenzen im GAMERGRID Portal zu sichern. Gemäß DSGVO kannst du jederzeit deine Einwilligung anpassen.
      </p>

      <div className="flex items-center gap-2 pt-1">
        <button
          onClick={handleAcceptAll}
          className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors shadow-xs"
        >
          Alle Akzeptieren
        </button>
        <button
          onClick={handleEssentialOnly}
          className="px-3.5 py-2 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
        >
          Nur Notwendige
        </button>
      </div>
    </div>
  );
};
