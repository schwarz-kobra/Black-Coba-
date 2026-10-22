import React, { useState } from 'react';
import { RobloxCode } from '../types';
import { Copy, Check, CheckCircle2, Clock, Sparkles } from 'lucide-react';

interface RobloxCodesSectionProps {
  codes: RobloxCode[];
}

export const RobloxCodesSection: React.FC<RobloxCodesSectionProps> = ({ codes }) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [filterGame, setFilterGame] = useState<string>('all');

  const games = Array.from(new Set(codes.map((c) => c.game_title)));

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  const filteredCodes = codes.filter((c) => {
    if (filterGame === 'all') return true;
    return c.game_title === filterGame;
  });

  return (
    <div className="space-y-6">
      
      {/* Banner / Info Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
            <Sparkles className="w-4 h-4" /> Täglich verifiziert
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            Roblox Redeem-Codes & Promo-Scripts
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Kostenlose In-Game Beli, Boosts, Gems und Items für Blox Fruits, Blade Ball, Pet Simulator 99 und mehr. Klicke auf den Code, um ihn sofort zu kopieren.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setFilterGame('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              filterGame === 'all'
                ? 'bg-orange-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Alle Spiele
          </button>
          {games.map((g) => (
            <button
              key={g}
              onClick={() => setFilterGame(g)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filterGame === g
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-5">Spiel / Game</th>
                <th className="py-3.5 px-5">Redeem Code</th>
                <th className="py-3.5 px-5">Belohnung / Reward</th>
                <th className="py-3.5 px-5">Geprüft am</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Aktion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredCodes.map((c) => {
                const isCopied = copiedCode === c.code;
                return (
                  <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5 font-bold text-slate-900">
                      {c.game_title}
                    </td>
                    <td className="py-3.5 px-5">
                      <button
                        onClick={() => handleCopy(c.code)}
                        className={`px-3 py-1.5 rounded-lg border font-mono font-bold text-xs flex items-center gap-2 transition-all ${
                          isCopied
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-orange-400 hover:bg-orange-50/50'
                        }`}
                        title="Klicken zum Kopieren"
                      >
                        <span>{c.code}</span>
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </button>
                    </td>
                    <td className="py-3.5 px-5 text-slate-600">
                      {c.reward}
                    </td>
                    <td className="py-3.5 px-5 text-slate-400 font-mono text-[11px]">
                      {c.verified_at}
                    </td>
                    <td className="py-3.5 px-5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          c.status === 'active'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}
                      >
                        {c.status === 'active' ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Aktiv
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3 text-slate-400" /> Abgelaufen
                          </>
                        )}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        onClick={() => handleCopy(c.code)}
                        className="text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors"
                      >
                        {isCopied ? 'Kopiert!' : 'Kopieren'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
