import React from 'react';
import { User, ModItem } from '../types';
import { X, LogOut, CheckCircle, Clock, XCircle, Upload } from 'lucide-react';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  userMods: ModItem[];
  onLogout: () => void;
  onOpenSubmit: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  userMods,
  onLogout,
  onOpenSubmit
}) => {
  if (!isOpen || !currentUser) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-100 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* User Profile Header */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src={currentUser.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${currentUser.username}`}
            alt={currentUser.username}
            className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 p-1"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900">{currentUser.username}</h3>
              {currentUser.is_admin === 1 && (
                <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded">
                  ADMIN
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">{currentUser.email}</p>
            <span className="text-[11px] text-emerald-600 font-medium">Verifizierter GAMERGRID Account</span>
          </div>
        </div>

        {/* Section: Submissions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Deine eingereichten Mods ({userMods.length})
            </h4>
            <button
              onClick={() => { onClose(); onOpenSubmit(); }}
              className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
            >
              <Upload className="w-3 h-3" /> Neue Mod einreichen
            </button>
          </div>

          {userMods.length === 0 ? (
            <div className="p-6 bg-slate-50 rounded-xl text-center text-xs text-slate-500 space-y-2 border border-slate-100">
              <p>Du hast bisher noch keine Mod-Anfragen eingereicht.</p>
              <button
                onClick={() => { onClose(); onOpenSubmit(); }}
                className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-bold text-xs"
              >
                Erste Mod einreichen
              </button>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {userMods.map((m) => (
                <div
                  key={m.id}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs"
                >
                  <div>
                    <h5 className="font-bold text-slate-900">{m.title}</h5>
                    <div className="text-[11px] text-slate-400">
                      {m.category_name} · v{m.version}
                    </div>
                  </div>

                  <div>
                    {m.status === 'approved' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-[10px] font-bold">
                        <CheckCircle className="w-3 h-3 text-emerald-600" /> Live / Approved
                      </span>
                    )}
                    {m.status === 'pending' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 text-amber-800 rounded-lg text-[10px] font-bold">
                        <Clock className="w-3 h-3 text-amber-600" /> In Prüfung (Pending)
                      </span>
                    )}
                    {m.status === 'rejected' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-100 text-red-800 rounded-lg text-[10px] font-bold" title={m.rejection_reason || 'Abgelehnt'}>
                        <XCircle className="w-3 h-3 text-red-600" /> Abgelehnt
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Logout */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-400">Host: CloudPit easyname Starter Kit</span>
          <button
            onClick={() => { onLogout(); onClose(); }}
            className="px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" /> Abmelden
          </button>
        </div>

      </div>
    </div>
  );
};
