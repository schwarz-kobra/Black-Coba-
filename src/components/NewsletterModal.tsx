import React, { useState } from 'react';
import { X, Mail, CheckCircle2, BellRing, Sparkles } from 'lucide-react';

interface NewsletterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string) => void;
}

export const NewsletterModal: React.FC<NewsletterModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [topicLs25, setTopicLs25] = useState(true);
  const [topicRoblox, setTopicRoblox] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
    onSuccess(email);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative border border-slate-100">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Erfolgreich angemeldet!</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              Vielen Dank! Wir haben deine E-Mail-Adresse <strong>{email}</strong> für den GAMERGRID Newsletter (Österreich & DACH) vorgemerkt.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600">
              <BellRing className="w-4 h-4" /> GAMERGRID Newsletter
            </div>
            
            <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
              Bleibe immer über die besten LS25 Mods & neue Roblox Codes informiert
            </h2>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              Erhalte wöchentlich die top-bewerteten Modifikationen für Landwirtschafts-Simulator 25 sowie frisch verifizierte Aktionscodes direkt in dein Postfach.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deine E-Mail-Adresse *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@beispiel.at"
                    required
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Topics Selection */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-2 text-xs">
                <span className="font-semibold text-slate-700 block text-[11px] uppercase tracking-wider">
                  Themenauswahl:
                </span>
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={topicLs25}
                    onChange={(e) => setTopicLs25(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="text-slate-700">Farming Simulator 25 Mods & Tutorials</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={topicRoblox}
                    onChange={(e) => setTopicRoblox(e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <span className="text-slate-700">Roblox Promo-Codes & Scripts</span>
                </label>
              </div>

              <p className="text-[11px] text-slate-400 leading-tight">
                Abmeldung jederzeit mit 1 Klick möglich. Datenschutzhinweise nach DSGVO (Österreich) im Footer.
              </p>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kostenlos für Newsletter eintragen</span>
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
