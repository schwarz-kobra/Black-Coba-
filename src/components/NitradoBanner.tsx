import React from 'react';
import { Server, ExternalLink, Zap, ShieldCheck } from 'lucide-react';

export const NitradoBanner: React.FC = () => {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 p-6 text-white shadow-sm relative overflow-hidden">
      {/* Background aesthetic decorative shapes */}
      <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
      
      <div className="relative z-10 space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider font-extrabold bg-white/20 px-2 py-0.5 rounded text-white">
            Offizieller Hosting-Partner
          </span>
          <span className="text-[11px] text-amber-200 font-medium">LS25 Ready</span>
        </div>

        <h4 className="text-xl font-extrabold text-white leading-snug">
          Nitrado Gameserver für Farming Simulator 25
        </h4>

        <p className="text-xs text-amber-100 leading-relaxed max-w-sm">
          Erstelle deinen eigenen Multiplayer-Server mit unbegrenzten Mod-Speicherplätzen, modernem Web-Interface und extrem niedrigen Pings.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] text-amber-100">
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-300" /> Sofort online
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" /> SteelShield DDoS Schutz
          </span>
        </div>

        <div className="pt-2">
          <a
            href="https://nitrado.net"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-orange-700 font-bold text-xs rounded-xl shadow-xs hover:bg-amber-50 transition-colors"
          >
            <Server className="w-3.5 h-3.5 text-orange-600" />
            <span>Server jetzt mieten</span>
            <ExternalLink className="w-3 h-3 text-orange-500" />
          </a>
        </div>
      </div>
    </div>
  );
};
