import React from 'react';
import { ModItem } from '../types';
import { Download, Heart } from 'lucide-react';

interface ModCardProps {
  mod: ModItem;
  onSelect: (mod: ModItem) => void;
  onLike: (modId: number, e: React.MouseEvent) => void;
  isLiked?: boolean;
}

export const ModCard: React.FC<ModCardProps> = ({ mod, onSelect, onLike, isLiked }) => {
  return (
    <div 
      onClick={() => onSelect(mod)}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col group cursor-pointer"
    >
      <div className="relative h-48 w-full overflow-hidden bg-slate-900">
        <img 
          src={mod.banner_url} 
          alt={mod.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/src/assets/images/hero_ls25_harvester_1792430747159.jpg';
          }}
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2 py-0.5 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold rounded-md">
            {mod.category_name}
          </span>
          {mod.is_featured && (
            <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-md">
              TIPP
            </span>
          )}
        </div>
        <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-950/70 backdrop-blur-xs text-white text-[10px] rounded font-mono">
          v{mod.version}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
            <span>Modder: <strong className="text-slate-600 font-semibold">{mod.author_name}</strong></span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors line-clamp-1">
            {mod.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
            {mod.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Download className="w-3.5 h-3.5 text-emerald-600" />
              <span className="tabular-nums font-mono">{mod.downloads_count.toLocaleString()}</span>
            </span>
            <button 
              onClick={(e) => onLike(mod.id, e)}
              className={`flex items-center gap-1 transition-colors ${isLiked ? 'text-rose-600 font-bold' : 'hover:text-rose-500'}`}
              title="Gefällt mir"
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current text-rose-500' : 'text-slate-400 hover:text-rose-500'}`} />
              <span className="tabular-nums font-mono">{mod.likes_count}</span>
            </button>
          </div>
          
          <a 
            href={mod.download_url} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3 h-3" /> Download
          </a>
        </div>
      </div>
    </div>
  );
};
