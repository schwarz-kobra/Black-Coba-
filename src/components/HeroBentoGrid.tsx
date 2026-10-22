import React from 'react';
import { ModItem } from '../types';
import { Download, ArrowRight, Star } from 'lucide-react';

interface HeroBentoGridProps {
  featuredMods: ModItem[];
  onSelectMod: (mod: ModItem) => void;
}

export const HeroBentoGrid: React.FC<HeroBentoGridProps> = ({ featuredMods, onSelectMod }) => {
  const mainMod = featuredMods[0];
  const stackedMod1 = featuredMods[1] || featuredMods[0];
  const stackedMod2 = featuredMods[2] || featuredMods[0];

  if (!mainMod) return null;

  return (
    <section aria-label="Empfohlene Mods">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Large Main Card Left (Col 8) */}
        <div 
          onClick={() => onSelectMod(mainMod)}
          className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow relative flex flex-col group cursor-pointer"
        >
          <div className="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-900">
            <img 
              src={mainMod.banner_url} 
              alt={mainMod.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Measured contrast scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>
            
            {/* Featured badge */}
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider rounded-lg shadow-sm">
                <Star className="w-3 h-3 fill-current" /> MOD-VORSTELLUNG
              </span>
            </div>

            {/* Content overlay */}
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold mb-2">
                <span>{mainMod.category_name}</span>
                <span aria-hidden="true">·</span>
                <span>LS25 v{mainMod.version}</span>
                <span aria-hidden="true">·</span>
                <span>{mainMod.author_name}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2 text-balance">
                {mainMod.title}
              </h2>
              <p className="text-sm text-slate-300 line-clamp-2 mb-4 max-w-2xl leading-relaxed">
                {mainMod.description}
              </p>
              
              <div className="flex items-center gap-3">
                <a 
                  href={mainMod.download_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl transition-colors shadow-sm flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" /> Direkt Downloaden
                </a>
                <button 
                  onClick={() => onSelectMod(mainMod)}
                  className="px-4 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-semibold text-xs rounded-xl transition-colors"
                >
                  Details ansehen
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2 Stacked Cards Right (Col 4) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Card Top */}
          <div 
            onClick={() => onSelectMod(stackedMod1)}
            className="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow relative flex flex-col group cursor-pointer"
          >
            <div className="relative h-44 w-full overflow-hidden bg-slate-900">
              <img 
                src={stackedMod1.banner_url} 
                alt={stackedMod1.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-0.5 bg-orange-600 text-white text-[10px] font-bold uppercase rounded-md shadow-xs">
                  MOD-VORSTELLUNG
                </span>
              </div>
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold mb-0.5">
                  <span>{stackedMod1.category_name}</span>
                  <span aria-hidden="true">·</span>
                  <span>v{stackedMod1.version}</span>
                </div>
                <h3 className="text-base font-bold text-white leading-tight truncate">
                  {stackedMod1.title}
                </h3>
              </div>
            </div>
            <div className="p-3.5 flex items-center justify-between bg-white text-xs text-slate-600">
              <span className="flex items-center gap-1.5 font-medium">
                <Download className="w-3.5 h-3.5 text-emerald-600" />
                <span className="tabular-nums font-mono">{stackedMod1.downloads_count.toLocaleString()}</span> Downloads
              </span>
              <span className="font-semibold text-emerald-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Ansehen <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Card Bottom */}
          <div 
            onClick={() => onSelectMod(stackedMod2)}
            className="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow relative flex flex-col group cursor-pointer"
          >
            <div className="relative h-44 w-full overflow-hidden bg-slate-900">
              <img 
                src={stackedMod2.banner_url} 
                alt={stackedMod2.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-0.5 bg-emerald-700 text-white text-[10px] font-bold uppercase rounded-md shadow-xs">
                  HOT SPOTLIGHT
                </span>
              </div>
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-300 font-semibold mb-0.5">
                  <span>{stackedMod2.category_name}</span>
                  <span aria-hidden="true">·</span>
                  <span>v{stackedMod2.version}</span>
                </div>
                <h3 className="text-base font-bold text-white leading-tight truncate">
                  {stackedMod2.title}
                </h3>
              </div>
            </div>
            <div className="p-3.5 flex items-center justify-between bg-white text-xs text-slate-600">
              <span className="flex items-center gap-1.5 font-medium">
                <Download className="w-3.5 h-3.5 text-emerald-600" />
                <span className="tabular-nums font-mono">{stackedMod2.downloads_count.toLocaleString()}</span> Downloads
              </span>
              <span className="font-semibold text-emerald-600 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Ansehen <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
