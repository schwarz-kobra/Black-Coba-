import React, { useState } from 'react';
import { 
  INITIAL_CATEGORIES, 
  INITIAL_MODS, 
  INITIAL_ROBLOX_CODES, 
  INITIAL_USERS, 
  INITIAL_COMMENTS 
} from './mockData';
import { 
  User, 
  ModItem, 
  RobloxCode, 
  CommentItem, 
  BrevoEmailLog, 
  DiscordWebhookLog 
} from './types';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { HeroBentoGrid } from './components/HeroBentoGrid';
import { ModCard } from './components/ModCard';
import { ModDetailModal } from './components/ModDetailModal';
import { RobloxCodesSection } from './components/RobloxCodesSection';
import { GuidesSection } from './components/GuidesSection';
import { Sidebar } from './components/Sidebar';
import { AuthModal } from './components/AuthModal';
import { ModSubmitModal } from './components/ModSubmitModal';
import { AdminModal } from './components/AdminModal';
import { UserProfileModal } from './components/UserProfileModal';
import { NewsletterModal } from './components/NewsletterModal';
import { LegalModals } from './components/LegalModals';
import { CookieBanner } from './components/CookieBanner';
import { Check, Mail, BellRing } from 'lucide-react';

export default function App() {
  // Authentication & Core Data State
  const [currentUser, setCurrentUser] = useState<User | null>(null); // Starts unauthenticated so user immediately sees the prominent Anmelden / Registrieren button!
  const [mods, setMods] = useState<ModItem[]>(INITIAL_MODS);
  const [categories] = useState(INITIAL_CATEGORIES);
  const [robloxCodes, setRobloxCodes] = useState<RobloxCode[]>(INITIAL_ROBLOX_CODES);
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [likedModIds, setLikedModIds] = useState<number[]>([1, 2]);

  // Brevo & Discord Logs (maintained internally for simulated email/webhook dispatches)
  const [brevoLogs, setBrevoLogs] = useState<BrevoEmailLog[]>([]);
  const [discordLogs, setDiscordLogs] = useState<DiscordWebhookLog[]>([]);

  // Navigation & Filtering State
  const [activeMainTab, setActiveMainTab] = useState<'mods' | 'roblox'>('mods');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'downloads' | 'likes'>('newest');

  // Modals state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [selectedModDetail, setSelectedModDetail] = useState<ModItem | null>(null);
  const [modSubmitModalOpen, setModSubmitModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [userProfileModalOpen, setUserProfileModalOpen] = useState(false);
  const [newsletterModalOpen, setNewsletterModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'impressum' | 'agb' | 'datenschutz' | null>(null);

  // Global Settings
  const [globalCommentsEnabled, setGlobalCommentsEnabled] = useState(true);
  const [globalLikesEnabled, setGlobalLikesEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Helper getters
  const approvedMods = mods.filter((m) => m.status === 'approved');
  const pendingMods = mods.filter((m) => m.status === 'pending');
  const userSubmissions = currentUser ? mods.filter((m) => m.user_id === currentUser.id) : [];

  // Filter approved mods for main directory
  const filteredMods = approvedMods.filter((m) => {
    const matchCategory = selectedCategory === 'all' || m.category_slug === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      m.author_name.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  // Sort
  const sortedMods = [...filteredMods].sort((a, b) => {
    if (sortBy === 'downloads') return b.downloads_count - a.downloads_count;
    if (sortBy === 'likes') return b.likes_count - a.likes_count;
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  // Handlers
  const handleLike = (modId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!globalLikesEnabled) {
      showToast('Likes sind momentan global deaktiviert.');
      return;
    }

    if (likedModIds.includes(modId)) {
      setLikedModIds(likedModIds.filter((id) => id !== modId));
      setMods(
        mods.map((m) =>
          m.id === modId ? { ...m, likes_count: Math.max(0, m.likes_count - 1) } : m
        )
      );
    } else {
      setLikedModIds([...likedModIds, modId]);
      setMods(
        mods.map((m) => (m.id === modId ? { ...m, likes_count: m.likes_count + 1 } : m))
      );
      showToast('Danke für deine Mod-Bewertung!');
    }
  };

  const handleAddComment = (modId: number, content: string) => {
    if (!currentUser) return;
    const newComment: CommentItem = {
      id: Date.now(),
      mod_id: modId,
      username: currentUser.username,
      avatar_url: currentUser.avatar_url,
      content,
      created_at: 'Gerade eben'
    };
    setComments([newComment, ...comments]);
    showToast('Kommentar erfolgreich gepostet!');
  };

  const handleSubmitMod = (
    newModData: Omit<ModItem, 'id' | 'created_at' | 'downloads_count' | 'likes_count'>
  ) => {
    const newMod: ModItem = {
      ...newModData,
      id: Date.now(),
      downloads_count: 0,
      likes_count: 0,
      created_at: new Date().toISOString()
    };
    setMods([newMod, ...mods]);
    showToast('Mod-Anfrage eingereicht! Sie befindet sich nun in der Admin-Prüfung.');
  };

  const handleApproveMod = (modId: number) => {
    const targetMod = mods.find((m) => m.id === modId);
    if (!targetMod) return;

    setMods(
      mods.map((m) => (m.id === modId ? { ...m, status: 'approved' } : m))
    );

    const discordPayload: DiscordWebhookLog = {
      id: `discord_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('de-DE'),
      title: `🚀 Neuer LS25 Mod verfügbar: ${targetMod.title}`,
      description: targetMod.description.slice(0, 180) + '...',
      modUrl: `https://deine-domain.de/#mod-${targetMod.id}`,
      imageUrl: targetMod.banner_url,
      fields: [
        { name: 'Kategorie', value: targetMod.category_name || 'Mods', inline: true },
        { name: 'Version', value: targetMod.version, inline: true },
        { name: 'Modder', value: targetMod.author_name, inline: true }
      ]
    };
    setDiscordLogs([discordPayload, ...discordLogs]);

    const brevoPayload: BrevoEmailLog = {
      id: `brevo_appr_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('de-DE'),
      recipientEmail: targetMod.submitter_email || 'modder@gamergrid.at',
      recipientName: targetMod.submitter_username || targetMod.author_name,
      subject: `✅ Deine Mod "${targetMod.title}" wurde freigegeben!`,
      type: 'mod_approved',
      htmlPreview: `<p>Glückwunsch! Deine Mod ist ab sofort auf GAMERGRID live.</p>`
    };
    setBrevoLogs([brevoPayload, ...brevoLogs]);

    showToast(`Mod "${targetMod.title}" erfolgreich freigegeben!`);
  };

  const handleRejectMod = (modId: number, reason: string) => {
    const targetMod = mods.find((m) => m.id === modId);
    if (!targetMod) return;

    setMods(
      mods.map((m) =>
        m.id === modId ? { ...m, status: 'rejected', rejection_reason: reason } : m
      )
    );

    const brevoPayload: BrevoEmailLog = {
      id: `brevo_rej_${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('de-DE'),
      recipientEmail: targetMod.submitter_email || 'modder@gamergrid.at',
      recipientName: targetMod.submitter_username || targetMod.author_name,
      subject: `Status deiner Mod-Anfrage für "${targetMod.title}"`,
      type: 'mod_rejected',
      htmlPreview: `<p>Mod-Anfrage abgelehnt. Begründung: ${reason}</p>`
    };
    setBrevoLogs([brevoPayload, ...brevoLogs]);

    showToast(`Mod abgelehnt. Begründung per E-Mail an den Einreicher gesendet.`);
  };

  const handleDeleteMod = (modId: number) => {
    setMods(mods.filter((m) => m.id !== modId));
    showToast('Mod erfolgreich aus dem Portal gelöscht.');
  };

  const handleAddRobloxCode = (newCode: Omit<RobloxCode, 'id'>) => {
    const codeObj: RobloxCode = {
      ...newCode,
      id: Date.now()
    };
    setRobloxCodes([codeObj, ...robloxCodes]);
    showToast(`Roblox Code "${newCode.code}" veröffentlicht!`);
  };

  const handleDeleteRobloxCode = (codeId: number) => {
    setRobloxCodes(robloxCodes.filter((c) => c.id !== codeId));
    showToast('Roblox Code entfernt.');
  };

  const handleToggleModComments = (modId: number, enabled: boolean) => {
    setMods(
      mods.map((m) => (m.id === modId ? { ...m, comments_enabled: enabled } : m))
    );
    showToast(`Kommentare für Mod #${modId} ${enabled ? 'aktiviert' : 'gesperrt'}.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500 selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg border border-slate-700 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header with Prominent Anmelden/Registrieren and Newsletter */}
      <Header
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeMainTab}
        onTabChange={(tab) => {
          setActiveMainTab(tab);
          if (tab === 'mods') setSelectedCategory('all');
        }}
        onOpenAuth={(m = 'login') => {
          setAuthModalMode(m);
          setAuthModalOpen(true);
        }}
        onOpenProfile={() => setUserProfileModalOpen(true)}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onOpenSubmit={() => setModSubmitModalOpen(true)}
        onOpenNewsletter={() => setNewsletterModalOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Erfolgreich abgemeldet.');
        }}
        pendingCount={pendingMods.length}
      />

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">

        {/* Category Quick-Nav */}
        <section aria-label="Kategorien Schnellnavigation">
          <CategoryNav
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={(slug) => {
              setActiveMainTab('mods');
              setSelectedCategory(slug);
            }}
            activeMainTab={activeMainTab}
            onSelectRobloxTab={() => setActiveMainTab('roblox')}
          />
        </section>

        {/* Hero Featured Grid (Only on main mods view) */}
        {activeMainTab === 'mods' && selectedCategory === 'all' && !searchQuery && (
          <HeroBentoGrid
            featuredMods={approvedMods.filter((m) => m.is_featured)}
            onSelectMod={(m) => setSelectedModDetail(m)}
          />
        )}

        {/* Strict Content Tabs Selector Bar */}
        <section className="border-b border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setActiveMainTab('mods');
                  setSelectedCategory('all');
                }}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                  activeMainTab === 'mods'
                    ? 'border-emerald-600 text-emerald-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <i className="fa-solid fa-tractor"></i>
                <span>LS25 Mods Verzeichnis</span>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-mono tabular-nums">
                  {approvedMods.length}
                </span>
              </button>

              <button
                onClick={() => setActiveMainTab('roblox')}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                  activeMainTab === 'roblox'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <i className="fa-solid fa-cube text-orange-500"></i>
                <span>Roblox Scripts & Codes</span>
                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full font-mono tabular-nums">
                  {robloxCodes.length}
                </span>
              </button>
            </div>

            {/* Sub-Actions: Newsletter & Mod Einreichen */}
            <div className="flex items-center gap-2.5 pb-2 sm:pb-0">
              <button
                onClick={() => setNewsletterModalOpen(true)}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-600" />
                <span>Newsletter</span>
              </button>

              <button
                onClick={() => setModSubmitModalOpen(true)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
              >
                <span>+ Mod Einreichen ("Mod-Anfrage")</span>
              </button>
            </div>

          </div>
        </section>

        {/* TAB 1: LS25 MODS VIEW */}
        {activeMainTab === 'mods' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Main Mods Grid (Col 8) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Filter bar */}
              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <div>
                  Zeige {sortedMods.length} von {approvedMods.length} freigegebenen Mods
                  {selectedCategory !== 'all' && (
                    <span className="ml-1 text-slate-700 font-semibold">
                      in Kategorie "{categories.find((c) => c.slug === selectedCategory)?.name}"
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Sortierung:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-white border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    <option value="newest">Neueste zuerst</option>
                    <option value="downloads">Meiste Downloads</option>
                    <option value="likes">Beliebteste</option>
                  </select>
                </div>
              </div>

              {/* Grid Cards Container */}
              {sortedMods.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {sortedMods.map((mod) => (
                    <ModCard
                      key={mod.id}
                      mod={mod}
                      onSelect={(m) => setSelectedModDetail(m)}
                      onLike={handleLike}
                      isLiked={likedModIds.includes(mod.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300 p-8 space-y-3">
                  <i className="fa-solid fa-wheat-awn-circle-exclamation text-4xl text-slate-300"></i>
                  <h3 className="text-base font-bold text-slate-700">Keine Mods gefunden</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Es gibt aktuell keine freigegebenen Mods für diesen Suchbegriff oder diese Kategorie.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl hover:bg-emerald-100"
                  >
                    Alle Filter zurücksetzen
                  </button>
                </div>
              )}

            </div>

            {/* Sidebar (Col 4) */}
            <div className="lg:col-span-4">
              <Sidebar
                categories={categories}
                mods={approvedMods}
                selectedCategory={selectedCategory}
                onSelectCategory={(slug) => setSelectedCategory(slug)}
                onSelectMod={(m) => setSelectedModDetail(m)}
              />
            </div>

          </div>
        )}

        {/* TAB 2: ROBLOX SCRIPTS & CODES VIEW */}
        {activeMainTab === 'roblox' && (
          <RobloxCodesSection codes={robloxCodes} />
        )}

        {/* GUIDES & NEWS SECTION */}
        <GuidesSection />

      </main>

      {/* FOOTER - COMPLIANT WITH AUSTRIAN LEGAL REQUIREMENTS */}
      <footer className="bg-white border-t border-slate-200 mt-16 py-12 text-slate-600 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-xs font-bold">
                <i className="fa-solid fa-gamepad"></i>
              </div>
              <span className="font-bold text-base text-slate-900 tracking-tight">
                GAMER<span className="text-emerald-600">GRID</span>
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              GAMERGRID Media e.U. · Das führende Community-Portal für Farming Simulator 25 (LS25) Mods, Traktoren, Scripte und Roblox Promo-Codes in Österreich & DACH.
            </p>
            <div className="pt-1 text-[11px] text-slate-400">
              Wien, Österreich · FN 598432 x · ATU78945612
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-sm">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => { setActiveMainTab('mods'); setSelectedCategory('all'); }} className="hover:text-emerald-600">
                  LS25 Mods Verzeichnis
                </button>
              </li>
              <li>
                <button onClick={() => setActiveMainTab('roblox')} className="hover:text-emerald-600">
                  Roblox Codes & Scripts
                </button>
              </li>
              <li>
                <a href="#guidesSection" className="hover:text-emerald-600">Tutorials & Anleitungen</a>
              </li>
              <li>
                <button onClick={() => setModSubmitModalOpen(true)} className="hover:text-emerald-600">
                  Mod Einreichen ("Mod-Anfrage")
                </button>
              </li>
              <li>
                <button onClick={() => setNewsletterModalOpen(true)} className="text-emerald-700 font-bold hover:underline flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Newsletter Abonnieren
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-sm">Rechtliches & Österreich (ECG/MedienG)</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setLegalModalType('impressum')} className="hover:text-emerald-600 font-medium">
                  Impressum (§ 5 ECG & § 25 MedienG)
                </button>
              </li>
              <li>
                <button onClick={() => setLegalModalType('datenschutz')} className="hover:text-emerald-600 font-medium">
                  Datenschutzerklärung (DSGVO & TKG)
                </button>
              </li>
              <li>
                <button onClick={() => setLegalModalType('agb')} className="hover:text-emerald-600 font-medium">
                  AGB & Nutzungsbedingungen
                </button>
              </li>
              <li>
                <button 
                  onClick={() => localStorage.removeItem('gamergrid_cookie_consent')}
                  className="hover:text-emerald-600 text-slate-400"
                >
                  Cookie-Einstellungen erneuern
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-sm flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-emerald-600" /> Newsletter
            </h4>
            <p className="text-slate-500 mb-3 leading-relaxed">
              Erhalte wöchentlich die besten neuen Mods direkt per Brevo E-Mail.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                showToast('Danke für deine Newsletter-Anmeldung!');
              }}
              className="space-y-2"
            >
              <input
                type="email"
                placeholder="Deine E-Mail..."
                required
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
              />
              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors shadow-xs"
              >
                Kostenlos Abonnieren
              </button>
            </form>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            © 2026 GAMERGRID Media e.U. · Alle Rechte vorbehalten. Landwirtschafts-Simulator 25 ist ein eingetragenes Markenzeichen der Giants Software GmbH.
          </div>
          <div className="flex items-center gap-4">
            <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 flex items-center gap-1">
              <i className="fa-brands fa-discord text-sm"></i> Discord Community
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 flex items-center gap-1">
              <i className="fa-brands fa-youtube text-sm"></i> YouTube
            </a>
          </div>
        </div>
      </footer>

      {/* AUTH MODAL */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Willkommen, ${user.username}!`);
        }}
        onLogBrevoEmail={(log) => setBrevoLogs([log, ...brevoLogs])}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* MOD DETAIL MODAL */}
      <ModDetailModal
        mod={selectedModDetail}
        currentUser={currentUser}
        comments={comments}
        onClose={() => setSelectedModDetail(null)}
        onAddComment={handleAddComment}
        onLike={handleLike}
        isLiked={selectedModDetail ? likedModIds.includes(selectedModDetail.id) : false}
        onOpenAuth={() => {
          setAuthModalMode('login');
          setAuthModalOpen(true);
        }}
      />

      {/* MOD SUBMISSION MODAL */}
      <ModSubmitModal
        isOpen={modSubmitModalOpen}
        onClose={() => setModSubmitModalOpen(false)}
        categories={categories}
        currentUser={currentUser}
        onSubmitMod={handleSubmitMod}
        onLogBrevoEmail={(log) => setBrevoLogs([log, ...brevoLogs])}
        onOpenAuth={() => {
          setAuthModalMode('login');
          setAuthModalOpen(true);
        }}
      />

      {/* PASSWORD- AND EMAIL-PROTECTED ADMIN MODAL */}
      <AdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        pendingMods={pendingMods}
        allMods={mods}
        robloxCodes={robloxCodes}
        onApproveMod={handleApproveMod}
        onRejectMod={handleRejectMod}
        onDeleteMod={handleDeleteMod}
        onAddRobloxCode={handleAddRobloxCode}
        onDeleteRobloxCode={handleDeleteRobloxCode}
        globalCommentsEnabled={globalCommentsEnabled}
        onToggleGlobalComments={setGlobalCommentsEnabled}
        globalLikesEnabled={globalLikesEnabled}
        onToggleGlobalLikes={setGlobalLikesEnabled}
        onToggleModComments={handleToggleModComments}
        onLogBrevoEmail={(log) => setBrevoLogs([log, ...brevoLogs])}
      />

      {/* USER PROFILE MODAL */}
      <UserProfileModal
        isOpen={userProfileModalOpen}
        onClose={() => setUserProfileModalOpen(false)}
        currentUser={currentUser}
        userMods={userSubmissions}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Erfolgreich abgemeldet.');
        }}
        onOpenSubmit={() => setModSubmitModalOpen(true)}
      />

      {/* NEWSLETTER MODAL */}
      <NewsletterModal
        isOpen={newsletterModalOpen}
        onClose={() => setNewsletterModalOpen(false)}
        onSuccess={(email) => showToast(`Newsletter-Bestätigung an ${email} gesendet!`)}
      />

      {/* AUSTRIAN LEGAL MODALS (IMPRESSUM / AGB / DATENSCHUTZ) */}
      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* GDPR & TKG COOKIE BANNER */}
      <CookieBanner />

    </div>
  );
}
