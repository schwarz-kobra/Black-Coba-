import React from 'react';
import { Category, ModItem } from '../types';
import { Layers, Flame, ChevronRight, Download } from 'lucide-react';
import { NitradoBanner } from './NitradoBanner';

interface SidebarProps {
  categories: Category[];
  mods: ModItem[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  onSelectMod: (mod: ModItem) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  categories,
  mods,
  selectedCategory,
  onSelectCategory,
  onSelectMod
}) => {
  const trendingMods = [...mods]
    .sort((a, b) => b.downloads_count - a.downloads_count)
    .slice(0, 4);

  return (
    <aside className="space-y-6">
      
      {/* Popular Categories Widget */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <i className="fa-solid fa-layer-group text-emerald-600 text-xs"></i>
          <span>Beliebte Kategorien</span>
        </h3>
        
        <ul className="space-y-1.5 text-xs font-medium text-slate-600">
          {categories
            .filter((c) => c.slug !== 'roblox')
            .map((cat) => {
              const count = mods.filter((m) => m.category_slug === cat.slug).length;
              const isActive = selectedCategory === cat.slug;
              return (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.slug)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl transition-colors text-left ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-800 font-bold'
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <i className={`${cat.icon} text-slate-400 text-xs`}></i>
                      <span>{cat.name}</span>
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
        </ul>
      </div>

      {/* Trending Mods Widget */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-3.5 flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-500" />
          <span>Trending Mods</span>
        </h3>
        
        <div className="space-y-3">
          {trendingMods.map((m) => (
            <div
              key={m.id}
              onClick={() => onSelectMod(m)}
              className="flex items-center gap-3 cursor-pointer group p-1.5 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <img
                src={m.banner_url}
                alt={m.title}
                className="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/src/assets/images/hero_ls25_harvester_1792430747159.jpg';
                }}
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 transition-colors truncate">
                  {m.title}
                </h4>
                <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                  <span className="flex items-center gap-1">
                    <Download className="w-3 h-3 text-emerald-600" />
                    <span className="font-mono tabular-nums">{m.downloads_count.toLocaleString()}</span>
                  </span>
                  <span>·</span>
                  <span className="font-mono">v{m.version}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nitrado Ad Banner */}
      <NitradoBanner />

    </aside>
  );
};
