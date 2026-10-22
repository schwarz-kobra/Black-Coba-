import React from 'react';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';

export const GuidesSection: React.FC = () => {
  const guides = [
    {
      id: 1,
      tag: 'TUTORIAL',
      date: '19. Oktober 2026',
      readTime: '5 Min Lesezeit',
      title: 'Wie installiere ich Mods in LS25 richtig? (PC & Mac)',
      excerpt: 'Schritt-für-Schritt Anleitung zur manuellen Installation von .zip Mod-Dateien im mods-Ordner ohne Spielabstürze oder Multi-Player Desync.',
      image: '/src/assets/images/hero_ls25_harvester_1792430747159.jpg'
    },
    {
      id: 2,
      tag: 'MODDING TIPPS',
      date: '18. Oktober 2026',
      readTime: '8 Min Lesezeit',
      title: 'GPS & Autodrive Setup: Maximale Feldeffizienz',
      excerpt: 'Die besten Tastatur-Belegungen, Spuranreißer-Optionen und Vorgewende-Einstellungen für automatisiertes Arbeiten auf Großschlägen.',
      image: '/src/assets/images/mod_ls25_tractor_1792430762829.jpg'
    },
    {
      id: 3,
      tag: 'WIRTSCHAFT',
      date: '16. Oktober 2026',
      readTime: '6 Min Lesezeit',
      title: 'Die lukrativsten Produktionsketten im Überblick',
      excerpt: 'Welche Fabriken wie Bäckerei, Spinnerei und Ölmühle die höchsten Gewinne pro Hektar erwirtschaften und wie du den Fuhrpark optimierst.',
      image: '/src/assets/images/mod_ls25_map_1792430776396.jpg'
    }
  ];

  return (
    <section id="guidesSection" className="pt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4" /> Wissen & Anleitungen
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            LS25 Tutorials, Guides & News
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Praktische Anleitungen und technische Optimierungen für deinen Farming Simulator 25 Spielstand.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guides.map((g) => (
          <article 
            key={g.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col group cursor-pointer"
          >
            <div className="h-40 bg-slate-100 overflow-hidden relative">
              <img 
                src={g.image} 
                alt={g.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">
                {g.tag}
              </span>
            </div>
            
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                  <span>{g.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {g.readTime}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mt-1.5 mb-2 leading-snug">
                  {g.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {g.excerpt}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
                <span>Vollständigen Guide lesen</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
