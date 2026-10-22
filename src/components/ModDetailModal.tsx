import React, { useState } from 'react';
import { ModItem, CommentItem, User } from '../types';
import { X, Download, Heart, MessageSquare, Send, Calendar, CheckCircle } from 'lucide-react';

interface ModDetailModalProps {
  mod: ModItem | null;
  currentUser: User | null;
  comments: CommentItem[];
  onClose: () => void;
  onAddComment: (modId: number, content: string) => void;
  onLike: (modId: number, e: React.MouseEvent) => void;
  isLiked: boolean;
  onOpenAuth: () => void;
}

export const ModDetailModal: React.FC<ModDetailModalProps> = ({
  mod,
  currentUser,
  comments,
  onClose,
  onAddComment,
  onLike,
  isLiked,
  onOpenAuth
}) => {
  const [commentText, setCommentText] = useState('');

  if (!mod) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(mod.id, commentText.trim());
    setCommentText('');
  };

  const modComments = comments.filter((c) => c.mod_id === mod.id);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative border border-slate-100 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-5">
          
          {/* Header Banner */}
          <div className="rounded-xl overflow-hidden h-64 bg-slate-900 relative">
            <img 
              src={mod.banner_url} 
              alt={mod.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/src/assets/images/hero_ls25_harvester_1792430747159.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="px-3 py-1 bg-emerald-600 text-white font-bold text-xs rounded-lg shadow-sm">
                {mod.category_name}
              </span>
              <span className="px-2.5 py-1 bg-slate-900/80 backdrop-blur-xs text-slate-200 text-xs font-mono rounded-lg">
                LS25 v{mod.version}
              </span>
            </div>
            <div className="absolute bottom-3 left-4 text-white">
              <div className="text-xs text-emerald-300 font-semibold mb-1">
                Geprüft & Freigegeben · {mod.author_name}
              </div>
              <h2 className="text-xl font-bold text-white drop-shadow-sm">
                {mod.title}
              </h2>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="flex items-center gap-1.5">
                <Download className="w-4 h-4 text-emerald-600" />
                <strong className="font-mono tabular-nums text-slate-900">{mod.downloads_count.toLocaleString()}</strong> Downloads
              </span>
              <button 
                onClick={(e) => onLike(mod.id, e)}
                className={`flex items-center gap-1.5 transition-colors ${isLiked ? 'text-rose-600 font-bold' : 'hover:text-rose-600'}`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-rose-500' : 'text-slate-400'}`} />
                <span className="font-mono tabular-nums text-slate-900">{mod.likes_count}</span> Gefällt mir
              </button>
            </div>

            <a 
              href={mod.download_url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Jetzt Downloaden (.ZIP)
            </a>
          </div>

          {/* Description Section */}
          <div className="p-4 bg-white rounded-xl border border-slate-200 text-xs text-slate-700 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">Mod-Beschreibung & Technische Details</h4>
            <p className="leading-relaxed whitespace-pre-line text-slate-600">
              {mod.description}
            </p>
            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-500 text-[11px]">
              <div>Kategorie: <strong className="text-slate-800">{mod.category_name}</strong></div>
              <div>Version: <strong className="text-slate-800 font-mono">v{mod.version}</strong></div>
              <div>Ersteller: <strong className="text-slate-800">{mod.author_name}</strong></div>
              <div>Status: <strong className="text-emerald-700">Verifiziert</strong></div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" /> Kommentare & Feedback ({modComments.length})
            </h4>

            {currentUser ? (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input 
                  type="text" 
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Hinterlasse Feedback zu diesem Mod..." 
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600 transition-colors"
                />
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Senden
                </button>
              </form>
            ) : (
              <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-500 flex items-center justify-between">
                <span>Melde dich an, um einen Kommentar zu hinterlassen.</span>
                <button onClick={onOpenAuth} className="text-emerald-600 font-bold hover:underline">
                  Anmelden &rarr;
                </button>
              </div>
            )}

            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {modComments.length > 0 ? (
                modComments.map((c) => (
                  <div key={c.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <img 
                          src={c.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${c.username}`} 
                          alt={c.username}
                          className="w-4 h-4 rounded-full"
                        />
                        <strong className="text-slate-800">{c.username}</strong>
                      </div>
                      <span>{c.created_at}</span>
                    </div>
                    <p className="text-slate-600 pl-5.5">{c.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 py-3 text-center">
                  Noch keine Kommentare vorhanden. Schreibe das erste Feedback!
                </p>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
