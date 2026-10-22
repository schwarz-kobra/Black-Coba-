import React from 'react';
import { User } from '../types';
import { Search, Shield, User as UserIcon, LogIn, Crown, Mail, LogOut } from 'lucide-react';

interface HeaderProps {
  currentUser: User | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeTab: 'mods' | 'roblox';
  onTabChange: (tab: 'mods' | 'roblox') => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onOpenProfile: () => void;
  onOpenAdmin: () => void;
  onOpenSubmit: () => void;
  onOpenNewsletter: () => void;
  onLogout: () => void;
  pendingCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  onOpenAuth,
  onOpenProfile,
  onOpenAdmin,
  onOpenSubmit,
  onOpenNewsletter,
  onLogout,
  pendingCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onTabChange('mods'); }} 
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 to-green-500 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
              <i className="fa-solid fa-gamepad text-lg"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-emerald-600 transition-colors">
                GAMER<span className="text-emerald-600">GRID</span>
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider -mt-1 hidden sm:block">
                LS25 & Roblox Portal
              </span>
            </div>
          </a>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600">
          <button 
            onClick={() => onTabChange('mods')}
            className={`whitespace-nowrap shrink-0 transition-colors ${activeTab === 'mods' ? 'text-emerald-600 font-bold' : 'hover:text-slate-900'}`}
          >
            LS25 Mods
          </button>
          <button 
            onClick={() => onTabChange('roblox')}
            className={`whitespace-nowrap shrink-0 transition-colors ${activeTab === 'roblox' ? 'text-orange-600 font-bold' : 'hover:text-slate-900'}`}
          >
            Roblox Codes
          </button>
          <a 
            href="#guidesSection" 
            className="whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors"
          >
            Tutorials & Guides
          </a>
          
          {/* Dedicated Newsletter Button in Nav */}
          <button
            onClick={onOpenNewsletter}
            className="whitespace-nowrap shrink-0 hover:text-emerald-600 transition-colors flex items-center gap-1.5 text-slate-600 font-semibold"
          >
            <Mail className="w-3.5 h-3.5 text-emerald-600" />
            <span>Newsletter</span>
          </button>

          <a 
            href="https://discord.gg" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="whitespace-nowrap shrink-0 hover:text-indigo-600 transition-colors flex items-center gap-1.5"
          >
            <i className="fa-brands fa-discord text-indigo-500"></i> Discord Community
          </a>
          <a 
            href="https://patreon.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="whitespace-nowrap shrink-0 text-amber-600 hover:text-amber-700 transition-colors flex items-center gap-1"
          >
            <Crown className="w-3.5 h-3.5 text-amber-500" /> VIP
          </a>
        </nav>

        {/* Action Group: Search + Submit + Very Prominent Auth Button */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Quick Search */}
          <div className="relative hidden xl:block w-52">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Mods, Traktoren..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-100 hover:bg-slate-200/60 focus:bg-white text-xs rounded-xl border border-transparent focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Dedicated Newsletter Button on Mobile/Tablet */}
          <button
            onClick={onOpenNewsletter}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            title="Newsletter abonnieren"
          >
            <Mail className="w-4 h-4 text-emerald-600" />
          </button>

          {/* Submit Mod Button */}
          <button
            onClick={onOpenSubmit}
            className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold transition-colors whitespace-nowrap hidden sm:flex items-center gap-1.5"
          >
            <span className="text-emerald-600 font-extrabold">+</span> Mod Einreichen
          </button>

          {/* Zone 3: PROMINENT ANMELDEN / REGISTRIEREN BUTTON */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              {currentUser.is_admin === 1 && (
                <button
                  onClick={onOpenAdmin}
                  className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                  title="Admin Moderation Dashboard (Passwort & E-Mail OTP geschützt)"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin Bereich</span>
                  {pendingCount > 0 && (
                    <span className="w-4 h-4 rounded-full bg-white text-red-700 text-[10px] flex items-center justify-center font-mono font-bold">
                      {pendingCount}
                    </span>
                  )}
                </button>
              )}

              <button
                onClick={onOpenProfile}
                className="flex items-center gap-2 p-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                title="Mein Profil anzeigen"
              >
                <img
                  src={currentUser.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${currentUser.username}`}
                  alt={currentUser.username}
                  className="w-7 h-7 rounded-lg bg-white border border-slate-200"
                />
                <span className="text-xs font-bold text-slate-800 hidden md:inline">{currentUser.username}</span>
              </button>

              <button
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                title="Abmelden"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onOpenAuth('login')}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-extrabold rounded-xl shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02] whitespace-nowrap flex items-center gap-2 ring-2 ring-emerald-600/30"
              id="mainHeaderAuthButton"
            >
              <LogIn className="w-4 h-4 stroke-[2.5]" />
              <span className="tracking-wide">Anmelden / Registrieren</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
