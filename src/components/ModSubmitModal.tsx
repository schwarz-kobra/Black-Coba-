import React, { useState } from 'react';
import { Category, ModItem, User, BrevoEmailLog } from '../types';
import { X, Upload, CheckCircle2 } from 'lucide-react';

interface ModSubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  currentUser: User | null;
  onSubmitMod: (mod: Omit<ModItem, 'id' | 'created_at' | 'downloads_count' | 'likes_count'>) => void;
  onLogBrevoEmail: (emailLog: BrevoEmailLog) => void;
  onOpenAuth: () => void;
}

export const ModSubmitModal: React.FC<ModSubmitModalProps> = ({
  isOpen,
  onClose,
  categories,
  currentUser,
  onSubmitMod,
  onLogBrevoEmail,
  onOpenAuth
}) => {
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(1);
  const [version, setVersion] = useState('1.0.0.0');
  const [bannerUrl, setBannerUrl] = useState('/src/assets/images/mod_ls25_tractor_1792430762829.jpg');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [description, setDescription] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  if (!currentUser) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 border border-slate-100 shadow-2xl">
          <h3 className="text-base font-bold text-slate-900">Anmeldung erforderlich</h3>
          <p className="text-xs text-slate-500">
            Bitte logge dich ein, um eine Mod-Anfrage zur Prüfung einzureichen.
          </p>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold"
            >
              Schließen
            </button>
            <button
              onClick={() => { onClose(); onOpenAuth(); }}
              className="flex-1 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
            >
              Jetzt Einloggen
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !downloadUrl || !description) return;

    const cat = categories.find((c) => c.id === Number(categoryId));

    onSubmitMod({
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now(),
      category_id: Number(categoryId),
      category_slug: cat?.slug || 'traktoren',
      category_name: cat?.name || 'Traktoren',
      user_id: currentUser.id,
      submitter_username: currentUser.username,
      submitter_email: currentUser.email,
      author_name: currentUser.username,
      banner_url: bannerUrl,
      description,
      version,
      download_url: downloadUrl,
      status: 'pending', // explicitly pending!
      is_featured: false,
      comments_enabled: true,
      likes_enabled: true
    });

    // Brevo notification email log
    onLogBrevoEmail({
      id: `brevo_submit_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('de-DE'),
      recipientEmail: currentUser.email,
      recipientName: currentUser.username,
      subject: `GAMERGRID: Mod-Anfrage für "${title}" eingegangen`,
      type: 'mod_submitted',
      htmlPreview: `
        <div style="font-family: sans-serif; padding: 16px;">
          <h3 style="color: #16a34a;">Mod-Einreichung erhalten</h3>
          <p>Hallo <strong>${currentUser.username}</strong>,</p>
          <p>Deine Mod-Anfrage für <strong>${title}</strong> (v${version}) wurde eingereicht.</p>
          <p>Status: <span style="background: #fef3c7; color: #b45309; padding: 2px 6px; border-radius: 4px;">Ausstehend (Pending)</span></p>
          <p>Ein Moderator prüft die Datei kurzfristig.</p>
        </div>
      `
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-100 max-h-[90vh] overflow-y-auto">
        
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="py-12 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Mod-Anfrage erfolgreich eingereicht!</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              Deine Mod befindet sich nun im Zustand <strong>Pending</strong> und wird von den Moderatoren geprüft. Eine Bestätigung wurde per Brevo gesendet.
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Upload className="w-4 h-4 text-emerald-600" /> Mod Einreichen ("Mod-Anfrage")
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Eingereichte Mods werden nicht sofort öffentlich angezeigt, sondern zuerst in der Admin-Warteschlange moderiert.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Titel der Mod *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="z.B. Fendt 900 Vario S4 Black Edition"
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kategorie *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600 bg-white"
                  >
                    {categories.filter(c => c.slug !== 'roblox').map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Version *
                  </label>
                  <input
                    type="text"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    placeholder="1.0.0.0"
                    required
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Banner Bild URL *
                </label>
                <input
                  type="text"
                  value={bannerUrl}
                  onChange={(e) => setBannerUrl(e.target.value)}
                  placeholder="https://deine-domain.de/mod.jpg"
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Download Link (Sharemods, ModHost, Direct) *
                </label>
                <input
                  type="url"
                  value={downloadUrl}
                  onChange={(e) => setDownloadUrl(e.target.value)}
                  placeholder="https://sharemods.com/..."
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Beschreibung & Ausstattungsmerkmale *
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detaillierte Angaben zu PS, Reifenkonfigurationen, IC-Steuerung, Animationen..."
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600 leading-relaxed"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-slate-200 text-slate-600 text-xs font-semibold rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                >
                  Mod-Anfrage absenden
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
