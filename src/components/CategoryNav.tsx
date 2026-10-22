import React from 'react';
import { Category } from '../types';

interface CategoryNavProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
  activeMainTab: 'mods' | 'roblox';
  onSelectRobloxTab: () => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  activeMainTab,
  onSelectRobloxTab
}) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => onSelectCategory('all')}
        className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
          activeMainTab === 'mods' && selectedCategory === 'all'
            ? 'bg-emerald-600 text-white shadow-xs'
            : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600'
        }`}
      >
        <i className="fa-solid fa-border-all mr-1.5"></i> Alle Mods
      </button>

      {categories
        .filter((cat) => cat.slug !== 'roblox')
        .map((cat) => {
          const isActive = activeMainTab === 'mods' && selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600'
              }`}
            >
              <i className={`${cat.icon} mr-1.5 ${isActive ? 'text-white' : 'text-emerald-600'}`}></i>
              {cat.name}
            </button>
          );
        })}

      <button
        onClick={onSelectRobloxTab}
        className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
          activeMainTab === 'roblox'
            ? 'bg-orange-600 text-white shadow-xs'
            : 'bg-white border border-slate-200 text-slate-700 hover:border-orange-500 hover:text-orange-600'
        }`}
      >
        <i className={`fa-solid fa-cube mr-1.5 ${activeMainTab === 'roblox' ? 'text-white' : 'text-orange-500'}`}></i>
        Roblox Codes
      </button>
    </div>
  );
};
