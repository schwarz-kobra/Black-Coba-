<?php
/**
 * GAMERGRID - Main Portal Entry Point (PHP 8.x)
 * Compatible with CloudPit easyname Shared Hosting
 */
require_once __DIR__ . '/config.php';
$currentUser = getCurrentUser();
?>
<!DOCTYPE html>
<html lang="de" class="h-full bg-slate-50">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GAMERGRID - LS25 Mods & Roblox Codes Portal</title>
    <meta name="description" content="GAMERGRID ist dein Portal für Farming Simulator 25 (LS25) Mods, Traktoren, Maps, Scripte sowie tagesaktuelle Roblox Codes.">
    <meta property="og:title" content="GAMERGRID - LS25 Mods & Roblox Codes Portal">
    <meta property="og:description" content="Kostenlose LS25 Mods, Scripte, Maps und geprüfte Roblox Codes direkt downloaden.">
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                        mono: ['"JetBrains Mono"', 'monospace'],
                    },
                    colors: {
                        lsGreen: {
                            50: '#f0fdf4',
                            100: '#dcfce7',
                            500: '#22c55e',
                            600: '#16a34a',
                            700: '#15803d',
                        },
                        lsOrange: {
                            500: '#f97316',
                            600: '#ea580c',
                        }
                    }
                }
            }
        }
    </script>

    <!-- FontAwesome 6 -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
    </style>
</head>
<body class="min-h-full flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-emerald-500 selection:text-white">

    <!-- TOP HEADER -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
            
            <!-- Brand Wordmark -->
            <div class="flex items-center gap-3">
                <a href="index.php" class="flex items-center gap-2 group">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                        <i class="fa-solid fa-gamepad text-lg"></i>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-600 transition-colors">
                            GAMER<span class="text-emerald-600">GRID</span>
                        </span>
                    </div>
                </a>
            </div>

            <!-- Global Search Bar -->
            <div class="hidden md:flex flex-1 max-w-md relative">
                <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                <input 
                    type="text" 
                    id="globalSearchInput" 
                    placeholder="Suche nach LS25 Mods, Traktoren, Roblox..." 
                    class="w-full pl-10 pr-4 py-2 bg-slate-100 hover:bg-slate-200/60 focus:bg-white text-sm rounded-xl border border-transparent focus:border-emerald-500 focus:outline-none transition-all placeholder:text-slate-400"
                />
            </div>

            <!-- Navigation Links & User Action -->
            <div class="flex items-center gap-4">
                <nav class="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
                    <button onclick="switchMainTab('mods')" id="navTabMods" class="text-emerald-600 hover:text-emerald-700 transition-colors">LS25 Mods</button>
                    <button onclick="switchMainTab('roblox')" id="navTabRoblox" class="hover:text-emerald-600 transition-colors">Roblox Codes</button>
                    <button onclick="scrollToSection('guides')" class="hover:text-emerald-600 transition-colors">Guides & News</button>
                    <a href="<?= htmlspecialchars(COMMUNITY_FORUM_URL) ?>" target="_blank" rel="noopener" class="hover:text-emerald-600 transition-colors flex items-center gap-1.5">
                        <i class="fa-brands fa-discord text-indigo-500"></i> Forum
                    </a>
                    <a href="<?= htmlspecialchars(VIP_URL) ?>" target="_blank" rel="noopener" class="text-amber-600 hover:text-amber-700 transition-colors flex items-center gap-1">
                        <i class="fa-solid fa-crown text-amber-500"></i> VIP
                    </a>
                </nav>

                <div class="h-6 w-px bg-slate-200 hidden lg:block"></div>

                <!-- User Auth Area -->
                <div id="authHeaderArea" class="flex items-center gap-2">
                    <!-- Populated dynamically via JS -->
                </div>
            </div>
        </div>
    </header>

    <!-- MAIN BODY WRAPPER -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">

        <!-- CATEGORY QUICK-NAV PILLS -->
        <section aria-label="Kategorien Schnellnavigation">
            <div class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none" id="categoryQuickNav">
                <button onclick="filterCategory('all')" data-cat="all" class="cat-pill active px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white shadow-sm whitespace-nowrap transition-all">
                    <i class="fa-solid fa-border-all mr-1.5"></i> Alle Mods
                </button>
                <button onclick="filterCategory('traktoren')" data-cat="traktoren" class="cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 whitespace-nowrap transition-all">
                    <i class="fa-solid fa-tractor mr-1.5 text-emerald-600"></i> Traktoren
                </button>
                <button onclick="filterCategory('maps')" data-cat="maps" class="cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 whitespace-nowrap transition-all">
                    <i class="fa-solid fa-map-location-dot mr-1.5 text-emerald-600"></i> Maps & Karten
                </button>
                <button onclick="filterCategory('drescher')" data-cat="drescher" class="cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 whitespace-nowrap transition-all">
                    <i class="fa-solid fa-wheat-awn mr-1.5 text-emerald-600"></i> Drescher
                </button>
                <button onclick="filterCategory('autos')" data-cat="autos" class="cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 whitespace-nowrap transition-all">
                    <i class="fa-solid fa-truck-pickup mr-1.5 text-emerald-600"></i> Autos & LKWs
                </button>
                <button onclick="filterCategory('scripte')" data-cat="scripte" class="cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 whitespace-nowrap transition-all">
                    <i class="fa-solid fa-code mr-1.5 text-emerald-600"></i> Scripte & GPS
                </button>
                <button onclick="switchMainTab('roblox')" class="cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-orange-500 hover:text-orange-600 whitespace-nowrap transition-all">
                    <i class="fa-solid fa-cube mr-1.5 text-orange-500"></i> Roblox Codes
                </button>
            </div>
        </section>

        <!-- HERO FEATURED BENTO GRID -->
        <section aria-label="Empfohlene Mods">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                <!-- Large Main Card Left (Col 8) -->
                <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow relative flex flex-col group">
                    <div class="relative h-80 sm:h-96 w-full overflow-hidden bg-slate-900">
                        <img 
                            id="heroMainImage" 
                            src="/src/assets/images/hero_ls25_harvester_1792430747159.jpg" 
                            alt="Case IH Axial-Flow 9250" 
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>
                        <div class="absolute top-4 left-4">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm">
                                <i class="fa-solid fa-star"></i> MOD-VORSTELLUNG
                            </span>
                        </div>
                        <div class="absolute bottom-6 left-6 right-6 text-white">
                            <div class="flex items-center gap-2 text-xs text-emerald-300 font-semibold mb-2">
                                <span>Drescher & Erntetechnik</span>
                                <span>·</span>
                                <span>LS25 Version 1.2.0.0</span>
                            </div>
                            <h2 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight text-balance mb-2">
                                Case IH Axial-Flow 9250 Heritage Edition
                            </h2>
                            <p class="text-sm text-slate-300 line-clamp-2 mb-4 max-w-2xl">
                                High-End Mähdrescher mit originalem Motorsound, 14.500L Korntank, animiertem Abtankrohr und innovativer Schneidwerksführung für Farming Simulator 25.
                            </p>
                            <div class="flex items-center gap-4">
                                <a href="https://sharemods.com" target="_blank" rel="noopener" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl transition-colors shadow-sm flex items-center gap-2">
                                    <i class="fa-solid fa-download"></i> Jetzt Downloaden
                                </a>
                                <button onclick="openModDetail(1)" class="px-4 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-semibold text-xs rounded-xl transition-colors">
                                    Details ansehen
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 2 Stacked Cards Right (Col 4) -->
                <div class="lg:col-span-4 flex flex-col gap-6">
                    
                    <!-- Card Top -->
                    <div class="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow relative flex flex-col group">
                        <div class="relative h-44 w-full overflow-hidden bg-slate-900">
                            <img 
                                src="/src/assets/images/mod_ls25_tractor_1792430762829.jpg" 
                                alt="Fendt 1050 Vario Gen 4" 
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
                            <div class="absolute top-3 left-3">
                                <span class="px-2.5 py-0.5 bg-orange-600 text-white text-[11px] font-bold uppercase rounded-md shadow-xs">
                                    MOD-VORSTELLUNG
                                </span>
                            </div>
                            <div class="absolute bottom-3 left-4 right-4 text-white">
                                <p class="text-[11px] text-emerald-300 font-semibold mb-0.5">Traktoren · 517 PS</p>
                                <h3 class="text-base font-bold text-white leading-tight">Fendt 1050 Vario Gen 4 Pro</h3>
                            </div>
                        </div>
                        <div class="p-4 flex items-center justify-between bg-white text-xs text-slate-600">
                            <span class="flex items-center gap-1.5"><i class="fa-solid fa-download text-emerald-600"></i> 8.930 DLs</span>
                            <button onclick="openModDetail(2)" class="font-semibold text-emerald-600 hover:text-emerald-700">Ansehen &rarr;</button>
                        </div>
                    </div>

                    <!-- Card Bottom -->
                    <div class="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow relative flex flex-col group">
                        <div class="relative h-44 w-full overflow-hidden bg-slate-900">
                            <img 
                                src="/src/assets/images/mod_ls25_map_1792430776396.jpg" 
                                alt="Oberbayern V2 Map" 
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
                            <div class="absolute top-3 left-3">
                                <span class="px-2.5 py-0.5 bg-emerald-700 text-white text-[11px] font-bold uppercase rounded-md shadow-xs">
                                    HOT MAP
                                </span>
                            </div>
                            <div class="absolute bottom-3 left-4 right-4 text-white">
                                <p class="text-[11px] text-emerald-300 font-semibold mb-0.5">Maps & Karten · 4-fach</p>
                                <h3 class="text-base font-bold text-white leading-tight">Oberbayern V2 Real Terrain</h3>
                            </div>
                        </div>
                        <div class="p-4 flex items-center justify-between bg-white text-xs text-slate-600">
                            <span class="flex items-center gap-1.5"><i class="fa-solid fa-download text-emerald-600"></i> 12.450 DLs</span>
                            <button onclick="openModDetail(3)" class="font-semibold text-emerald-600 hover:text-emerald-700">Ansehen &rarr;</button>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <!-- CONTENT TABS HEADER (STRICT SEPARATION) -->
        <section class="border-b border-slate-200">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                    <button 
                        onclick="switchMainTab('mods')" 
                        id="tabButtonMods" 
                        class="pb-3 text-sm font-bold border-b-2 border-emerald-600 text-emerald-600 transition-colors flex items-center gap-2"
                    >
                        <i class="fa-solid fa-tractor"></i> LS25 Mods Verzeichnis
                        <span id="modsBadgeCount" class="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-mono">0</span>
                    </button>
                    <button 
                        onclick="switchMainTab('roblox')" 
                        id="tabButtonRoblox" 
                        class="pb-3 text-sm font-bold border-b-2 border-transparent text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-2"
                    >
                        <i class="fa-solid fa-cube text-orange-500"></i> Roblox Scripts & Codes
                        <span id="robloxBadgeCount" class="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-mono">0</span>
                    </button>
                </div>

                <!-- Submit Mod Action Button -->
                <div>
                    <button 
                        onclick="openModSubmitModal()" 
                        class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs flex items-center gap-2"
                    >
                        <i class="fa-solid fa-plus"></i> Mod Einreichen ("Mod-Anfrage")
                    </button>
                </div>
            </div>
        </section>

        <!-- VIEW: LS25 MODS TAB -->
        <div id="viewModsTab" class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <!-- Main Mods Grid (Col 8) -->
            <div class="lg:col-span-8 space-y-6">
                
                <!-- Filter Status Bar -->
                <div class="flex items-center justify-between text-xs text-slate-500 px-1">
                    <div id="filterStatusText">Alle freigegebenen Mods</div>
                    <div class="flex items-center gap-2">
                        <span>Sortierung:</span>
                        <select id="sortSelect" onchange="applySorting()" class="bg-white border border-slate-200 text-slate-700 rounded-lg px-2 py-1 text-xs focus:outline-none">
                            <option value="newest">Neueste zuerst</option>
                            <option value="downloads">Meiste Downloads</option>
                            <option value="likes">Beliebteste</option>
                        </select>
                    </div>
                </div>

                <!-- Grid Cards Container -->
                <div id="modsGridContainer" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <!-- Populated dynamically via JS -->
                </div>

                <!-- Empty State Placeholder -->
                <div id="modsEmptyState" class="hidden py-16 text-center bg-white rounded-2xl border border-dashed border-slate-300 p-8">
                    <i class="fa-solid fa-wheat-awn-circle-exclamation text-4xl text-slate-300 mb-3"></i>
                    <h3 class="text-base font-semibold text-slate-700">Keine Mods gefunden</h3>
                    <p class="text-xs text-slate-500 mt-1">Versuche andere Suchbegriffe oder wähle eine andere Kategorie.</p>
                </div>
            </div>

            <!-- Sidebar (Col 4) -->
            <aside class="lg:col-span-4 space-y-6">
                
                <!-- Popular Categories Widget -->
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                    <h3 class="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <i class="fa-solid fa-layer-group text-emerald-600"></i> Beliebte Kategorien
                    </h3>
                    <ul class="space-y-2 text-xs font-medium text-slate-600" id="sidebarCategoriesList">
                        <!-- Populated dynamically -->
                    </ul>
                </div>

                <!-- Trending LS25 Mods Widget -->
                <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                    <h3 class="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                        <i class="fa-solid fa-fire text-orange-500"></i> Trending Mods
                    </h3>
                    <div class="space-y-3" id="sidebarTrendingMods">
                        <!-- Populated dynamically -->
                    </div>
                </div>

                <!-- Nitrado Server Ad Banner Placeholder -->
                <div class="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-5 text-white shadow-sm relative overflow-hidden">
                    <div class="relative z-10">
                        <span class="text-[10px] uppercase tracking-wider font-extrabold bg-white/20 px-2 py-0.5 rounded text-white">
                            Partner Server
                        </span>
                        <h4 class="text-lg font-black mt-2 leading-tight">Nitrado LS25 Gameserver</h4>
                        <p class="text-xs text-amber-100 mt-1 mb-4">
                            Starte deinen eigenen Farming Simulator 25 Dedicated Server mit 100% DDoS-Schutz und sofortiger Mod-Installation.
                        </p>
                        <a href="https://nitrado.net" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-4 py-2 bg-white text-orange-700 font-bold text-xs rounded-xl shadow-xs hover:bg-amber-50 transition-colors">
                            Server jetzt mieten <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                        </a>
                    </div>
                </div>

            </aside>
        </div>

        <!-- VIEW: ROBLOX SCRIPTS & CODES TAB -->
        <div id="viewRobloxTab" class="hidden space-y-6">
            <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                    <h2 class="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <i class="fa-solid fa-cube text-orange-500"></i> Aktuelle Roblox Redeem-Codes & Scripte
                    </h2>
                    <p class="text-xs text-slate-500 mt-1">
                        Täglich geprüft vom GAMERGRID-Team. Klicke auf den Code, um ihn direkt in deine Zwischenablage zu kopieren.
                    </p>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-xs text-slate-500">Status-Prüfung:</span>
                    <span class="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                        <i class="fa-solid fa-circle-check text-emerald-500"></i> Live Verifiziert
                    </span>
                </div>
            </div>

            <!-- Codes List Table -->
            <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs">
                        <thead class="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                            <tr>
                                <th class="py-3 px-5">Spiel / Game</th>
                                <th class="py-3 px-5">Redeem Code</th>
                                <th class="py-3 px-5">Belohnung / Reward</th>
                                <th class="py-3 px-5">Status</th>
                                <th class="py-3 px-5 text-right">Aktion</th>
                            </tr>
                        </thead>
                        <tbody id="robloxCodesTableBody" class="divide-y divide-slate-100 font-medium text-slate-700">
                            <!-- Populated dynamically via JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- GUIDES & NEWS SECTION -->
        <section id="guidesSection" class="pt-6">
            <div class="flex items-center justify-between mb-6">
                <div>
                    <h2 class="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <i class="fa-solid fa-book-open text-emerald-600"></i> LS25 Tutorials, Guides & News
                    </h2>
                    <p class="text-xs text-slate-500 mt-0.5">Praktische Anleitungen und Optimierungen für deinen Farming Simulator 25 Spielstand.</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <!-- Guide 1 -->
                <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
                    <div class="h-40 bg-slate-100 overflow-hidden relative">
                        <img src="/src/assets/images/hero_ls25_harvester_1792430747159.jpg" alt="Mod Guide" class="w-full h-full object-cover">
                        <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded">TUTORIAL</span>
                    </div>
                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <span class="text-[11px] text-slate-400 font-medium">19. Oktober 2026 · 5 Min Lesezeit</span>
                            <h3 class="text-base font-bold text-slate-900 mt-1 mb-2">Wie installiere ich Mods in LS25 richtig? (PC & Mac)</h3>
                            <p class="text-xs text-slate-500 line-clamp-2">Schritt-für-Schritt Anleitung zur manuellen Installation von .zip Mod-Dateien im mods-Ordner ohne Spielabstürze.</p>
                        </div>
                        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
                            <span>Vollständigen Guide lesen</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </div>
                    </div>
                </article>

                <!-- Guide 2 -->
                <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
                    <div class="h-40 bg-slate-100 overflow-hidden relative">
                        <img src="/src/assets/images/mod_ls25_tractor_1792430762829.jpg" alt="GPS Guide" class="w-full h-full object-cover">
                        <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded">MODDING TIPPS</span>
                    </div>
                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <span class="text-[11px] text-slate-400 font-medium">18. Oktober 2026 · 8 Min Lesezeit</span>
                            <h3 class="text-base font-bold text-slate-900 mt-1 mb-2">GPS & Autodrive Setup: Maximale Feldeffizienz</h3>
                            <p class="text-xs text-slate-500 line-clamp-2">Die besten Tastatur-Belegungen und Vorgewende-Einstellungen für automatisches Pflügen und Grubbern in LS25.</p>
                        </div>
                        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
                            <span>Vollständigen Guide lesen</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </div>
                    </div>
                </article>

                <!-- Guide 3 -->
                <article class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col">
                    <div class="h-40 bg-slate-100 overflow-hidden relative">
                        <img src="/src/assets/images/mod_ls25_map_1792430776396.jpg" alt="Produktion Guide" class="w-full h-full object-cover">
                        <span class="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded">WIRTSCHAFT</span>
                    </div>
                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <span class="text-[11px] text-slate-400 font-medium">16. Oktober 2026 · 6 Min Lesezeit</span>
                            <h3 class="text-base font-bold text-slate-900 mt-1 mb-2">Die lukrativsten Produktionsketten im Überblick</h3>
                            <p class="text-xs text-slate-500 line-clamp-2">Welche Fabriken wie Bäckerei, Spinnerei und Ölmühle die höchsten Gewinne pro Hektar erwirtschaften.</p>
                        </div>
                        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-600">
                            <span>Vollständigen Guide lesen</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </div>
                    </div>
                </article>
            </div>
        </section>

    </main>

    <!-- FOOTER -->
    <footer class="bg-white border-t border-slate-200 mt-16 py-12 text-slate-600 text-xs">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="space-y-3">
                <div class="flex items-center gap-2">
                    <div class="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-xs">
                        <i class="fa-solid fa-gamepad"></i>
                    </div>
                    <span class="font-bold text-base text-slate-900">GAMERGRID</span>
                </div>
                <p class="text-slate-500 leading-relaxed">
                    Das moderne Community-Portal für Farming Simulator 25 Mods, Traktoren, Scripte und Roblox Redeem-Codes.
                </p>
                <p class="text-[11px] text-slate-400">
                    Host: CloudPit easyname Shared Hosting (PHP 8.x)
                </p>
            </div>

            <div>
                <h4 class="font-bold text-slate-900 mb-3 text-sm">Navigation</h4>
                <ul class="space-y-2">
                    <li><a href="#" onclick="switchMainTab('mods')" class="hover:text-emerald-600">LS25 Mods Verzeichnis</a></li>
                    <li><a href="#" onclick="switchMainTab('roblox')" class="hover:text-emerald-600">Roblox Codes & Scripts</a></li>
                    <li><a href="#guidesSection" class="hover:text-emerald-600">Tutorials & Anleitungen</a></li>
                    <li><a href="#" onclick="openModSubmitModal()" class="hover:text-emerald-600">Mod Einreichen</a></li>
                </ul>
            </div>

            <div>
                <h4 class="font-bold text-slate-900 mb-3 text-sm">Rechtliches & Österreich (ECG/MedienG)</h4>
                <ul class="space-y-2">
                    <li><a href="#impressum" onclick="alert('GAMERGRID Media e.U.\nInhaber: Mag. Alexander Brandstätter\nMariahilfer Straße 101, 1060 Wien, Österreich\nFN: 598432 x | HG Wien\nUID: ATU78945612\nWKÖ Fachgruppe UBIT\nE-Mail: support@gamergrid.at\nOffenlegung gem. § 25 MedienG & § 5 ECG')" class="hover:text-emerald-600">Impressum (§ 5 ECG & § 25 MedienG)</a></li>
                    <li><a href="#datenschutz" onclick="alert('Datenschutzerklärung (DSGVO & TKG 2021 Österreich)\nVerantwortlicher: GAMERGRID Media e.U., Wien.\nRechte gem. Art 15-21 DSGVO. Beschwerdestelle: Österreichische Datenschutzbehörde (DSB).')" class="hover:text-emerald-600">Datenschutzerklärung (DSGVO)</a></li>
                    <li><a href="#agb" onclick="alert('AGB & Nutzungsbedingungen (Österreichisches Recht)\nGerichtsstand: Wien, Österreich.\nMod-Downloads erfolgen auf eigene Verantwortung.')" class="hover:text-emerald-600">AGB & Nutzungsbedingungen</a></li>
                    <li><button onclick="showCookieBanner()" class="hover:text-emerald-600">Cookie-Einstellungen öffnen</button></li>
                </ul>
            </div>

            <div>
                <h4 class="font-bold text-slate-900 mb-3 text-sm">Community & Newsletter</h4>
                <p class="text-slate-500 mb-3">Erhalte wöchentlich die besten neuen Mods direkt per Brevo E-Mail.</p>
                <form onsubmit="handleNewsletterSubmit(event)" class="space-y-2">
                    <input 
                        type="email" 
                        id="newsletterEmail" 
                        placeholder="Deine E-Mail..." 
                        required 
                        class="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-600"
                    />
                    <button type="submit" class="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-colors">
                        Abonnieren
                    </button>
                </form>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
            <div>© <?= date('Y') ?> GAMERGRID Portal. Alle Marken & Logos gehören den jeweiligen Eigentümern (Giants Software / Roblox Corp).</div>
            <div class="flex items-center gap-4">
                <a href="<?= htmlspecialchars(COMMUNITY_FORUM_URL) ?>" target="_blank" rel="noopener" class="hover:text-indigo-600"><i class="fa-brands fa-discord text-sm"></i> Discord</a>
                <a href="https://youtube.com" target="_blank" rel="noopener" class="hover:text-red-600"><i class="fa-brands fa-youtube text-sm"></i> YouTube</a>
            </div>
        </div>
    </footer>

    <!-- MODAL: AUTHENTICATION (LOGIN & BREVO OTP REGISTER) -->
    <div id="authModal" class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative border border-slate-100">
            <button onclick="closeAuthModal()" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                <i class="fa-solid fa-xmark text-lg"></i>
            </button>

            <!-- Tabs: Login vs Register -->
            <div class="flex border-b border-slate-100 mb-6">
                <button onclick="switchAuthTab('login')" id="authTabLoginBtn" class="flex-1 pb-3 text-sm font-bold border-b-2 border-emerald-600 text-emerald-600 text-center">
                    Anmelden
                </button>
                <button onclick="switchAuthTab('register')" id="authTabRegisterBtn" class="flex-1 pb-3 text-sm font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-700 text-center">
                    Registrieren (Brevo OTP)
                </button>
            </div>

            <!-- TAB 1: LOGIN FORM -->
            <form id="loginForm" onsubmit="handleLogin(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">E-Mail-Adresse</label>
                    <input type="email" id="loginEmail" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600" placeholder="name@beispiel.de">
                </div>
                <div>
                    <div class="flex items-center justify-between mb-1">
                        <label class="block text-xs font-semibold text-slate-700">Passwort</label>
                        <a href="javascript:alert('Passwort-Reset-Link wurde per Brevo gesendet!')" class="text-[11px] text-emerald-600 hover:underline">Passwort vergessen?</a>
                    </div>
                    <input type="password" id="loginPassword" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600" placeholder="••••••••">
                </div>
                <button type="submit" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors">
                    Einloggen
                </button>
            </form>

            <!-- TAB 2: REGISTER FORM (BREVO OTP FLOW) -->
            <div id="registerFormContainer" class="hidden space-y-4">
                
                <!-- STEP A: REQUEST 6-DIGIT OTP -->
                <div id="registerStep1" class="space-y-3">
                    <p class="text-xs text-slate-500">Wir senden dir zur E-Mail-Verifizierung einen 6-stelligen Code via Brevo API.</p>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Deine E-Mail</label>
                        <input type="email" id="regEmail" required class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600" placeholder="name@beispiel.de">
                    </div>
                    <button onclick="requestRegisterOtp()" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors">
                        6-stelligen Code anfordern
                    </button>
                </div>

                <!-- STEP B: VERIFY OTP, USERNAME, PASSWORD & BOT CHECK -->
                <div id="registerStep2" class="hidden space-y-3">
                    <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs">
                        <i class="fa-solid fa-paper-plane mr-1 text-emerald-600"></i> Code gesendet an <strong id="regDisplayEmail"></strong>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">6-stelliger Bestätigungscode</label>
                        <input type="text" id="regOtp" maxlength="6" class="w-full text-center tracking-widest font-mono text-lg font-bold px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600" placeholder="123456">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Gewünschter Benutzername</label>
                        <input type="text" id="regUsername" required class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600" placeholder="z.B. AgrarGamer">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Passwort festlegen (min. 6 Zeichen)</label>
                        <input type="password" id="regPassword" required class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600" placeholder="••••••••">
                    </div>
                    <div class="flex items-center gap-2 pt-1">
                        <input type="checkbox" id="regBotCheck" class="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500">
                        <label for="regBotCheck" class="text-xs text-slate-700 font-medium">Ich bin kein Bot</label>
                    </div>
                    <button onclick="completeRegistration()" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors">
                        Registrierung abschließen
                    </button>
                </div>

            </div>

            <!-- OAUTH DIVIDER & BUTTONS -->
            <div class="mt-6 pt-6 border-t border-slate-100 space-y-2">
                <span class="block text-center text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-3">Oder weitermachen mit</span>
                
                <a href="api.php?action=oauth_discord" class="w-full py-2 px-3 rounded-xl border border-slate-200 hover:border-indigo-400 bg-white hover:bg-indigo-50/30 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
                    <i class="fa-brands fa-discord text-indigo-600 text-sm"></i> Login mit Discord
                </a>
                
                <a href="api.php?action=oauth_google" class="w-full py-2 px-3 rounded-xl border border-slate-200 hover:border-red-400 bg-white hover:bg-red-50/30 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
                    <i class="fa-brands fa-google text-red-500 text-sm"></i> Login mit Google
                </a>
            </div>
        </div>
    </div>

    <!-- MODAL: MOD SUBMISSION ("Mod-Anfrage") -->
    <div id="modSubmitModal" class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl relative border border-slate-100 max-h-[90vh] overflow-y-auto">
            <button onclick="closeModSubmitModal()" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                <i class="fa-solid fa-xmark text-lg"></i>
            </button>
            <h3 class="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                <i class="fa-solid fa-upload text-emerald-600"></i> Mod Einreichen ("Mod-Anfrage")
            </h3>
            <p class="text-xs text-slate-500 mb-5">
                Reiche deine Mod zur Prüfung ein. Nach Freigabe durch Moderatoren erscheint sie automatisch im Portal.
            </p>

            <form id="modSubmitForm" onsubmit="handleModSubmit(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Titel der Mod *</label>
                    <input type="text" id="subTitle" required placeholder="z.B. John Deere 8R Series US/EU" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600">
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Kategorie *</label>
                        <select id="subCategory" required class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600">
                            <option value="1">Traktoren</option>
                            <option value="2">Maps & Karten</option>
                            <option value="3">Autos & LKWs</option>
                            <option value="4">Scripte & Tools</option>
                            <option value="5">Drescher & Erntetechnik</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-slate-700 mb-1">Mod-Version *</label>
                        <input type="text" id="subVersion" value="1.0.0.0" required class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600">
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Banner Bild URL *</label>
                    <input type="url" id="subBannerUrl" required placeholder="https://beispiel.de/mod-bild.jpg" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Download Link (Direct oder Sharemods) *</label>
                    <input type="url" id="subDownloadUrl" required placeholder="https://sharemods.com/..." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600">
                </div>

                <div>
                    <label class="block text-xs font-semibold text-slate-700 mb-1">Beschreibung & Features *</label>
                    <textarea id="subDescription" rows="4" required placeholder="Beschreibe Konfigurationen, Leistungsdaten, Neuerungen..." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-600"></textarea>
                </div>

                <div class="pt-2 flex items-center justify-end gap-3">
                    <button type="button" onclick="closeModSubmitModal()" class="px-4 py-2 border border-slate-200 text-slate-600 text-xs font-semibold rounded-xl hover:bg-slate-50">
                        Abbrechen
                    </button>
                    <button type="submit" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs">
                        Mod-Anfrage absenden
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- MODAL: MOD DETAIL VIEW WITH COMMENTS & DOWNLOAD -->
    <div id="modDetailModal" class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl relative border border-slate-100 max-h-[92vh] overflow-y-auto">
            <button onclick="closeModDetail()" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                <i class="fa-solid fa-xmark text-lg"></i>
            </button>
            <div id="modDetailContent">
                <!-- Dynamically loaded -->
            </div>
        </div>
    </div>

    <!-- MODAL: ADMIN MODERATION PANEL -->
    <div id="adminModal" class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-xl relative border border-slate-100 max-h-[92vh] overflow-y-auto">
            <button onclick="closeAdminModal()" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                <i class="fa-solid fa-xmark text-lg"></i>
            </button>
            
            <div class="flex items-center gap-2 mb-4">
                <span class="px-2.5 py-1 bg-red-100 text-red-700 font-bold text-xs rounded-lg">ADMIN DASHBOARD</span>
                <h3 class="text-lg font-bold text-slate-900">Moderationsbereich & Content-Verwaltung</h3>
            </div>

            <!-- Admin Section Tabs -->
            <div class="flex border-b border-slate-200 mb-6 text-xs font-bold">
                <button onclick="switchAdminTab('queue')" id="adminTabQueueBtn" class="pb-3 border-b-2 border-emerald-600 text-emerald-600 mr-6">
                    Warteschlange: Ausstehende Mods (<span id="adminPendingCount">0</span>)
                </button>
                <button onclick="switchAdminTab('codes')" id="adminTabCodesBtn" class="pb-3 border-b-2 border-transparent text-slate-500 hover:text-slate-800 mr-6">
                    Roblox Codes Manager
                </button>
                <button onclick="switchAdminTab('settings')" id="adminTabSettingsBtn" class="pb-3 border-b-2 border-transparent text-slate-500 hover:text-slate-800">
                    Globale Einstellungen
                </button>
            </div>

            <!-- ADMIN TAB 1: MODERATION QUEUE -->
            <div id="adminTabQueue" class="space-y-4">
                <p class="text-xs text-slate-500">
                    Neu eingereichte Mods befinden sich im Zustand <code>pending</code>. Beim Klick auf <strong>Freigeben</strong> wird die Mod sofort live geschaltet, eine E-Mail via Brevo an den Modder gesendet und ein Embed im Discord-Kanal gepostet.
                </p>
                <div id="adminPendingList" class="space-y-3">
                    <!-- Populated dynamically via JS -->
                </div>
            </div>

            <!-- ADMIN TAB 2: ROBLOX CODES MANAGER -->
            <div id="adminTabCodes" class="hidden space-y-4">
                <form onsubmit="handleAdminAddCode(event)" class="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div>
                        <label class="block text-[11px] font-bold text-slate-600 mb-1">Spielname</label>
                        <input type="text" id="admGame" placeholder="Blox Fruits" required class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200">
                    </div>
                    <div>
                        <label class="block text-[11px] font-bold text-slate-600 mb-1">Code</label>
                        <input type="text" id="admCode" placeholder="AUTUMN2026" required class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200">
                    </div>
                    <div>
                        <label class="block text-[11px] font-bold text-slate-600 mb-1">Belohnung</label>
                        <input type="text" id="admReward" placeholder="50.000 Coins" required class="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200">
                    </div>
                    <div class="flex items-end">
                        <button type="submit" class="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors">
                            Code Hinzufügen
                        </button>
                    </div>
                </form>
            </div>

            <!-- ADMIN TAB 3: GLOBAL SETTINGS -->
            <div id="adminTabSettings" class="hidden space-y-4">
                <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs">
                    <div class="flex items-center justify-between">
                        <div>
                            <div class="font-bold text-slate-800">Kommentare Global Erlauben</div>
                            <div class="text-slate-500">Aktiviert oder sperrt Kommentarfunktionen auf allen Mod-Seiten.</div>
                        </div>
                        <input type="checkbox" id="admToggleComments" checked onchange="handleAdminToggleFeature('global_comments', this.checked)" class="w-4 h-4 text-emerald-600">
                    </div>
                    <div class="flex items-center justify-between pt-2 border-t border-slate-200">
                        <div>
                            <div class="font-bold text-slate-800">Likes / Voting Erlauben</div>
                            <div class="text-slate-500">Erlaubt Besuchern, Mods positiv zu bewerten.</div>
                        </div>
                        <input type="checkbox" id="admToggleLikes" checked onchange="handleAdminToggleFeature('global_likes', this.checked)" class="w-4 h-4 text-emerald-600">
                    </div>
                </div>
            </div>

        </div>
    </div>

    <!-- MODAL: USER PROFILE -->
    <div id="userProfileModal" class="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs hidden flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl relative border border-slate-100 max-h-[90vh] overflow-y-auto">
            <button onclick="closeUserProfile()" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                <i class="fa-solid fa-xmark text-lg"></i>
            </button>
            <div class="flex items-center gap-3 mb-6">
                <img id="profileAvatar" src="" class="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 p-1">
                <div>
                    <h3 id="profileUsername" class="text-base font-bold text-slate-900"></h3>
                    <p id="profileEmail" class="text-xs text-slate-500"></p>
                </div>
            </div>

            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Deine eingereichten Mods</h4>
            <div id="userSubmissionsList" class="space-y-2">
                <!-- Populated dynamically via JS -->
            </div>

            <div class="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                <button onclick="handleLogout()" class="px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                    Abmelden
                </button>
            </div>
        </div>
    </div>

    <!-- GDPR COOKIE BANNER -->
    <div id="cookieBanner" class="fixed bottom-4 left-4 right-4 md:left-8 md:max-w-md z-50 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-slate-200 shadow-xl text-xs space-y-3">
        <div class="flex items-center gap-2 font-bold text-slate-900">
            <i class="fa-solid fa-cookie-bite text-amber-500 text-sm"></i> Cookie & Datenschutz Einstellungen
        </div>
        <p class="text-slate-500 leading-relaxed">
            Wir nutzen funktionale Cookies, um dein Login-Erlebnis und Präferenzen im GAMERGRID Portal zu sichern. Gemäß DSGVO kannst du jederzeit deine Einwilligung widerrufen.
        </p>
        <div class="flex items-center gap-2 pt-1">
            <button onclick="acceptCookies()" class="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors">
                Alle Akzeptieren
            </button>
            <button onclick="dismissCookies()" class="px-3 py-2 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50">
                Nur Notwendige
            </button>
        </div>
    </div>

    <!-- VANILLA ES6 CLIENT APPLICATION LOGIC -->
    <script>
        // State
        const STATE = {
            currentUser: <?= json_encode($currentUser) ?>,
            mods: [],
            categories: [],
            robloxCodes: [],
            currentCategory: 'all',
            searchQuery: '',
            sortBy: 'newest',
            currentTab: 'mods',
            pendingMods: []
        };

        // Initialize App on DOM Ready
        document.addEventListener('DOMContentLoaded', () => {
            initAuthUI();
            fetchCategories();
            fetchMods();
            fetchRobloxCodes();
            checkCookieConsent();
            setupSearchListener();
        });

        // Setup live search
        function setupSearchListener() {
            const searchInput = document.getElementById('globalSearchInput');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    STATE.searchQuery = e.target.value.toLowerCase().trim();
                    renderMods();
                });
            }
        }

        // Render Auth Button or Profile Dropdown
        function initAuthUI() {
            const container = document.getElementById('authHeaderArea');
            if (!container) return;

            if (STATE.currentUser) {
                container.innerHTML = `
                    <div class="flex items-center gap-3">
                        ${STATE.currentUser.is_admin === 1 ? `
                            <button onclick="openAdminModal()" class="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors">
                                <i class="fa-solid fa-shield-halved"></i> Admin
                            </button>
                        ` : ''}
                        <button onclick="openUserProfile()" class="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-xl transition-colors">
                            <img src="${STATE.currentUser.avatar_url || 'https://api.dicebear.com/7.x/bottts/svg?seed=' + STATE.currentUser.username}" class="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200">
                            <span class="text-xs font-bold text-slate-800 hidden sm:inline">${STATE.currentUser.username}</span>
                        </button>
                    </div>
                `;
            } else {
                container.innerHTML = `
                    <button onclick="openAuthModal('login')" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs flex items-center gap-2">
                        <i class="fa-solid fa-user"></i> Anmelden
                    </button>
                `;
            }
        }

        // Fetch categories from api.php
        async function fetchCategories() {
            try {
                const res = await fetch('api.php?action=get_categories');
                const data = await res.json();
                if (data.success && data.categories) {
                    STATE.categories = data.categories;
                    renderSidebarCategories();
                }
            } catch (err) {
                console.error("Categories fetch error:", err);
            }
        }

        // Fetch mods from api.php
        async function fetchMods() {
            try {
                const res = await fetch('api.php?action=get_mods');
                const data = await res.json();
                if (data.success && data.mods) {
                    STATE.mods = data.mods;
                    renderMods();
                    renderSidebarTrending();
                    document.getElementById('modsBadgeCount').textContent = STATE.mods.length;
                }
            } catch (err) {
                console.error("Mods fetch error:", err);
            }
        }

        // Fetch Roblox codes from api.php
        async function fetchRobloxCodes() {
            try {
                const res = await fetch('api.php?action=get_roblox_codes');
                const data = await res.json();
                if (data.success && data.codes) {
                    STATE.robloxCodes = data.codes;
                    renderRobloxCodes();
                    document.getElementById('robloxBadgeCount').textContent = STATE.robloxCodes.length;
                }
            } catch (err) {
                console.error("Roblox codes fetch error:", err);
            }
        }

        // Render Mods with filtering & sorting
        function renderMods() {
            const container = document.getElementById('modsGridContainer');
            const emptyState = document.getElementById('modsEmptyState');
            if (!container) return;

            let filtered = STATE.mods.filter(m => {
                const matchCat = (STATE.currentCategory === 'all' || m.category_slug === STATE.currentCategory);
                const matchSearch = (!STATE.searchQuery || 
                    m.title.toLowerCase().includes(STATE.searchQuery) || 
                    m.description.toLowerCase().includes(STATE.searchQuery) ||
                    m.author_name.toLowerCase().includes(STATE.searchQuery)
                );
                return matchCat && matchSearch;
            });

            // Sort
            if (STATE.sortBy === 'downloads') {
                filtered.sort((a, b) => b.downloads_count - a.downloads_count);
            } else if (STATE.sortBy === 'likes') {
                filtered.sort((a, b) => b.likes_count - a.likes_count);
            } else {
                filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            }

            if (filtered.length === 0) {
                container.innerHTML = '';
                emptyState.classList.remove('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            container.innerHTML = filtered.map(m => `
                <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col group">
                    <div class="relative h-48 w-full overflow-hidden bg-slate-900 cursor-pointer" onclick="openModDetail(${m.id})">
                        <img src="${m.banner_url}" alt="${m.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.src='/src/assets/images/hero_ls25_harvester_1792430747159.jpg'">
                        <div class="absolute top-3 left-3 flex items-center gap-1.5">
                            <span class="px-2 py-0.5 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-semibold rounded-md">
                                ${m.category_name}
                            </span>
                            ${m.is_featured == 1 ? '<span class="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-bold rounded-md">MOD-TIPP</span>' : ''}
                        </div>
                        <div class="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-950/70 backdrop-blur-xs text-white text-[11px] rounded font-mono">
                            v${m.version}
                        </div>
                    </div>
                    
                    <div class="p-4 flex-1 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
                                <span>Modder: <strong class="text-slate-600">${m.author_name}</strong></span>
                            </div>
                            <h3 class="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors cursor-pointer" onclick="openModDetail(${m.id})">
                                ${m.title}
                            </h3>
                            <p class="text-xs text-slate-500 line-clamp-2 mt-1.5">
                                ${m.description}
                            </p>
                        </div>

                        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                            <div class="flex items-center gap-3 text-xs text-slate-400">
                                <span class="flex items-center gap-1"><i class="fa-solid fa-download text-emerald-600"></i> ${m.downloads_count}</span>
                                <button onclick="likeMod(${m.id}, event)" class="flex items-center gap-1 hover:text-red-500 transition-colors">
                                    <i class="fa-solid fa-heart text-red-500"></i> ${m.likes_count}
                                </button>
                            </div>
                            <a href="${m.download_url}" target="_blank" rel="noopener" class="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-semibold rounded-lg transition-colors">
                                Download
                            </a>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Render Roblox Codes Table
        function renderRobloxCodes() {
            const tbody = document.getElementById('robloxCodesTableBody');
            if (!tbody) return;

            tbody.innerHTML = STATE.robloxCodes.map(c => `
                <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="py-3 px-5 font-bold text-slate-900">${c.game_title}</td>
                    <td class="py-3 px-5">
                        <button onclick="copyToClipboard('${c.code}')" class="px-3 py-1 bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 font-mono font-bold rounded-lg border border-slate-200 transition-colors flex items-center gap-1.5 group">
                            <span>${c.code}</span>
                            <i class="fa-regular fa-copy text-slate-400 group-hover:text-emerald-600"></i>
                        </button>
                    </td>
                    <td class="py-3 px-5 text-slate-600">${c.reward}</td>
                    <td class="py-3 px-5">
                        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${c.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}">
                            <i class="fa-solid ${c.status === 'active' ? 'fa-check' : 'fa-xmark'}"></i>
                            ${c.status === 'active' ? 'Aktiv' : 'Abgelaufen'}
                        </span>
                    </td>
                    <td class="py-3 px-5 text-right">
                        <button onclick="copyToClipboard('${c.code}')" class="text-xs font-bold text-emerald-600 hover:underline">
                            Kopieren
                        </button>
                    </td>
                </tr>
            `).join('');
        }

        // Render Sidebar
        function renderSidebarCategories() {
            const list = document.getElementById('sidebarCategoriesList');
            if (!list) return;

            list.innerHTML = STATE.categories.map(c => `
                <li>
                    <button onclick="filterCategory('${c.slug}')" class="w-full flex items-center justify-between p-1.5 hover:bg-slate-50 rounded-lg transition-colors text-left">
                        <span class="flex items-center gap-2">
                            <i class="${c.icon} text-slate-400 text-xs"></i>
                            <span>${c.name}</span>
                        </span>
                        <i class="fa-solid fa-angle-right text-[10px] text-slate-300"></i>
                    </button>
                </li>
            `).join('');
        }

        function renderSidebarTrending() {
            const container = document.getElementById('sidebarTrendingMods');
            if (!container) return;

            const trending = [...STATE.mods].sort((a,b) => b.downloads_count - a.downloads_count).slice(0, 4);
            container.innerHTML = trending.map(m => `
                <div class="flex items-center gap-3 cursor-pointer group" onclick="openModDetail(${m.id})">
                    <img src="${m.banner_url}" class="w-12 h-12 rounded-xl object-cover bg-slate-100 border border-slate-200">
                    <div class="flex-1 min-w-0">
                        <h4 class="text-xs font-bold text-slate-900 group-hover:text-emerald-600 truncate">${m.title}</h4>
                        <div class="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                            <span><i class="fa-solid fa-download text-emerald-600"></i> ${m.downloads_count}</span>
                            <span>·</span>
                            <span>v${m.version}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Category Filter
        function filterCategory(catSlug) {
            STATE.currentCategory = catSlug;
            document.querySelectorAll('.cat-pill').forEach(btn => {
                if (btn.getAttribute('data-cat') === catSlug) {
                    btn.className = "cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white shadow-sm whitespace-nowrap transition-all";
                } else {
                    btn.className = "cat-pill px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 whitespace-nowrap transition-all";
                }
            });
            switchMainTab('mods');
            renderMods();
        }

        // Switch Main Content Tab (Strict Separation)
        function switchMainTab(tab) {
            STATE.currentTab = tab;
            const viewMods = document.getElementById('viewModsTab');
            const viewRoblox = document.getElementById('viewRobloxTab');
            const btnMods = document.getElementById('tabButtonMods');
            const btnRoblox = document.getElementById('tabButtonRoblox');

            if (tab === 'mods') {
                viewMods.classList.remove('hidden');
                viewRoblox.classList.add('hidden');
                btnMods.className = "pb-3 text-sm font-bold border-b-2 border-emerald-600 text-emerald-600 transition-colors flex items-center gap-2";
                btnRoblox.className = "pb-3 text-sm font-bold border-b-2 border-transparent text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-2";
            } else {
                viewMods.classList.add('hidden');
                viewRoblox.classList.remove('hidden');
                btnMods.className = "pb-3 text-sm font-bold border-b-2 border-transparent text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-2";
                btnRoblox.className = "pb-3 text-sm font-bold border-b-2 border-orange-500 text-orange-600 transition-colors flex items-center gap-2";
            }
        }

        // Sorting
        function applySorting() {
            const select = document.getElementById('sortSelect');
            if (select) {
                STATE.sortBy = select.value;
                renderMods();
            }
        }

        // Copy Helper
        function copyToClipboard(text) {
            navigator.clipboard.writeText(text);
            alert(`Code "${text}" in die Zwischenablage kopiert!`);
        }

        // Like Mod Handler
        async function likeMod(modId, event) {
            if (event) event.stopPropagation();
            try {
                const res = await fetch('api.php?action=like_mod', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({mod_id: modId})
                });
                const data = await res.json();
                if (data.success) {
                    const mod = STATE.mods.find(m => m.id == modId);
                    if (mod) mod.likes_count = data.likes_count;
                    renderMods();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                console.error(err);
            }
        }

        // Mod Detail Modal
        async function openModDetail(modId) {
            const modal = document.getElementById('modDetailModal');
            const content = document.getElementById('modDetailContent');
            modal.classList.remove('hidden');
            content.innerHTML = '<div class="py-12 text-center text-slate-400"><i class="fa-solid fa-spinner fa-spin text-2xl"></i></div>';

            try {
                const res = await fetch(`api.php?action=get_mod&id=${modId}`);
                const data = await res.json();
                if (data.success && data.mod) {
                    const m = data.mod;
                    const comments = data.comments || [];
                    content.innerHTML = `
                        <div class="space-y-4">
                            <div class="rounded-xl overflow-hidden h-64 bg-slate-900 relative">
                                <img src="${m.banner_url}" class="w-full h-full object-cover">
                                <span class="absolute top-3 left-3 px-3 py-1 bg-emerald-600 text-white font-bold text-xs rounded-lg">${m.category_name}</span>
                            </div>

                            <div class="flex items-center justify-between">
                                <div>
                                    <h2 class="text-xl font-bold text-slate-900">${m.title}</h2>
                                    <div class="flex items-center gap-2 text-xs text-slate-400 mt-1">
                                        <span>Modder: <strong class="text-slate-700">${m.author_name}</strong></span>
                                        <span>·</span>
                                        <span>Version: ${m.version}</span>
                                    </div>
                                </div>
                                <a href="${m.download_url}" target="_blank" rel="noopener" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2">
                                    <i class="fa-solid fa-download"></i> Downloaden
                                </a>
                            </div>

                            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700 leading-relaxed">
                                <h4 class="font-bold text-slate-900 mb-1">Mod-Beschreibung & Details</h4>
                                ${m.description}
                            </div>

                            <!-- Comments Section -->
                            <div class="pt-4 border-t border-slate-100 space-y-4">
                                <h4 class="text-sm font-bold text-slate-900 flex items-center gap-2">
                                    <i class="fa-regular fa-comment text-emerald-600"></i> Kommentare (${comments.length})
                                </h4>
                                
                                ${STATE.currentUser ? `
                                    <form onsubmit="handleCommentSubmit(event, ${m.id})" class="flex gap-2">
                                        <input type="text" id="commentInput" required placeholder="Schreibe einen Kommentar..." class="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600">
                                        <button type="submit" class="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700">Senden</button>
                                    </form>
                                ` : `
                                    <p class="text-xs text-slate-400"><a href="#" onclick="openAuthModal('login')" class="text-emerald-600 font-bold hover:underline">Melde dich an</a>, um einen Kommentar zu verfassen.</p>
                                `}

                                <div class="space-y-2 max-h-48 overflow-y-auto">
                                    ${comments.map(c => `
                                        <div class="p-3 bg-slate-50 rounded-xl text-xs space-y-1">
                                            <div class="flex items-center justify-between text-slate-400 text-[11px]">
                                                <strong class="text-slate-800">${c.username}</strong>
                                                <span>${c.created_at}</span>
                                            </div>
                                            <p class="text-slate-600">${c.content}</p>
                                        </div>
                                    `).join('') || '<p class="text-xs text-slate-400">Noch keine Kommentare vorhanden. Sei der Erste!</p>'}
                                </div>
                            </div>
                        </div>
                    `;
                }
            } catch (err) {
                content.innerHTML = '<p class="text-xs text-red-500">Fehler beim Laden des Mods.</p>';
            }
        }

        function closeModDetail() {
            document.getElementById('modDetailModal').classList.add('hidden');
        }

        // Comment Submit
        async function handleCommentSubmit(event, modId) {
            event.preventDefault();
            const input = document.getElementById('commentInput');
            if (!input || !input.value.trim()) return;

            try {
                const res = await fetch('api.php?action=add_comment', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({mod_id: modId, content: input.value.trim()})
                });
                const data = await res.json();
                if (data.success) {
                    openModDetail(modId);
                } else {
                    alert(data.error);
                }
            } catch (err) {
                console.error(err);
            }
        }

        // Mod Submission ("Mod-Anfrage")
        function openModSubmitModal() {
            if (!STATE.currentUser) {
                alert("Bitte melde dich an, um eine Mod einzureichen.");
                openAuthModal('login');
                return;
            }
            document.getElementById('modSubmitModal').classList.remove('hidden');
        }

        function closeModSubmitModal() {
            document.getElementById('modSubmitModal').classList.add('hidden');
        }

        async function handleModSubmit(event) {
            event.preventDefault();
            const payload = {
                title: document.getElementById('subTitle').value.trim(),
                category_id: document.getElementById('subCategory').value,
                version: document.getElementById('subVersion').value.trim(),
                banner_url: document.getElementById('subBannerUrl').value.trim(),
                download_url: document.getElementById('subDownloadUrl').value.trim(),
                description: document.getElementById('subDescription').value.trim()
            };

            try {
                const res = await fetch('api.php?action=submit_mod', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(payload)
                });
                const data = await res.json();
                if (data.success) {
                    alert(data.message);
                    closeModSubmitModal();
                    document.getElementById('modSubmitForm').reset();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                alert("Fehler bei der Mod-Einreichung.");
            }
        }

        // Auth Modal Management
        function openAuthModal(tab = 'login') {
            document.getElementById('authModal').classList.remove('hidden');
            switchAuthTab(tab);
        }

        function closeAuthModal() {
            document.getElementById('authModal').classList.add('hidden');
        }

        function switchAuthTab(tab) {
            const loginForm = document.getElementById('loginForm');
            const regContainer = document.getElementById('registerFormContainer');
            const btnLogin = document.getElementById('authTabLoginBtn');
            const btnReg = document.getElementById('authTabRegisterBtn');

            if (tab === 'login') {
                loginForm.classList.remove('hidden');
                regContainer.classList.add('hidden');
                btnLogin.className = "flex-1 pb-3 text-sm font-bold border-b-2 border-emerald-600 text-emerald-600 text-center";
                btnReg.className = "flex-1 pb-3 text-sm font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-700 text-center";
            } else {
                loginForm.classList.add('hidden');
                regContainer.classList.remove('hidden');
                btnLogin.className = "flex-1 pb-3 text-sm font-bold border-b-2 border-transparent text-slate-400 hover:text-slate-700 text-center";
                btnReg.className = "flex-1 pb-3 text-sm font-bold border-b-2 border-emerald-600 text-emerald-600 text-center";
            }
        }

        // Auth: Step 1 Send OTP via Brevo
        async function requestRegisterOtp() {
            const email = document.getElementById('regEmail').value.trim();
            if (!email) {
                alert("Bitte gib eine gültige E-Mail-Adresse ein.");
                return;
            }

            try {
                const res = await fetch('api.php?action=auth_send_otp', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({email})
                });
                const data = await res.json();
                if (data.success) {
                    document.getElementById('registerStep1').classList.add('hidden');
                    document.getElementById('registerStep2').classList.remove('hidden');
                    document.getElementById('regDisplayEmail').textContent = email;
                    if (data.dev_preview_code) {
                        document.getElementById('regOtp').value = data.dev_preview_code;
                    }
                    alert(data.message);
                } else {
                    alert(data.error);
                }
            } catch (err) {
                alert("Fehler beim Senden des Brevo Bestätigungscodes.");
            }
        }

        // Auth: Step 2 Verify OTP & Finish Register
        async function completeRegistration() {
            const email = document.getElementById('regEmail').value.trim();
            const otp = document.getElementById('regOtp').value.trim();
            const username = document.getElementById('regUsername').value.trim();
            const password = document.getElementById('regPassword').value;
            const botCheck = document.getElementById('regBotCheck').checked;

            if (!botCheck) {
                alert("Bitte bestätige: 'Ich bin kein Bot'.");
                return;
            }

            try {
                const res = await fetch('api.php?action=auth_verify_register', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({email, otp, username, password, bot_check: botCheck})
                });
                const data = await res.json();
                if (data.success) {
                    alert(data.message);
                    STATE.currentUser = data.user;
                    closeAuthModal();
                    initAuthUI();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                alert("Fehler bei der Registrierung.");
            }
        }

        // Auth: Login
        async function handleLogin(event) {
            event.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            try {
                const res = await fetch('api.php?action=auth_login', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({email, password})
                });
                const data = await res.json();
                if (data.success) {
                    STATE.currentUser = data.user;
                    closeAuthModal();
                    initAuthUI();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                alert("Fehler beim Login.");
            }
        }

        // Auth: Logout
        async function handleLogout() {
            try {
                await fetch('api.php?action=auth_logout', {method: 'POST'});
                STATE.currentUser = null;
                closeUserProfile();
                initAuthUI();
            } catch (err) {
                console.error(err);
            }
        }

        // User Profile Modal
        async function openUserProfile() {
            if (!STATE.currentUser) return;
            document.getElementById('profileUsername').textContent = STATE.currentUser.username;
            document.getElementById('profileEmail').textContent = STATE.currentUser.email;
            document.getElementById('profileAvatar').src = STATE.currentUser.avatar_url || 'https://api.dicebear.com/7.x/bottts/svg?seed=' + STATE.currentUser.username;
            document.getElementById('userProfileModal').classList.remove('hidden');

            // Fetch user submitted mods
            const container = document.getElementById('userSubmissionsList');
            container.innerHTML = '<p class="text-xs text-slate-400">Lade Einreichungen...</p>';
            try {
                const res = await fetch('api.php?action=get_my_submissions');
                const data = await res.json();
                if (data.success && data.submissions) {
                    if (data.submissions.length === 0) {
                        container.innerHTML = '<p class="text-xs text-slate-400">Du hast bisher keine Mods eingereicht.</p>';
                    } else {
                        container.innerHTML = data.submissions.map(s => `
                            <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                                <div>
                                    <div class="font-bold text-slate-900">${s.title}</div>
                                    <div class="text-[11px] text-slate-400">${s.category_name} · v${s.version}</div>
                                </div>
                                <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase ${s.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : (s.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800')}">
                                    ${s.status}
                                </span>
                            </div>
                        `).join('');
                    }
                }
            } catch (err) {
                container.innerHTML = '<p class="text-xs text-red-500">Fehler beim Laden.</p>';
            }
        }

        function closeUserProfile() {
            document.getElementById('userProfileModal').classList.add('hidden');
        }

        // Admin Dashboard
        async function openAdminModal() {
            document.getElementById('adminModal').classList.remove('hidden');
            loadAdminPendingQueue();
        }

        function closeAdminModal() {
            document.getElementById('adminModal').classList.add('hidden');
        }

        function switchAdminTab(tab) {
            const tabQueue = document.getElementById('adminTabQueue');
            const tabCodes = document.getElementById('adminTabCodes');
            const tabSettings = document.getElementById('adminTabSettings');

            tabQueue.classList.toggle('hidden', tab !== 'queue');
            tabCodes.classList.toggle('hidden', tab !== 'codes');
            tabSettings.classList.toggle('hidden', tab !== 'settings');
        }

        async function loadAdminPendingQueue() {
            const list = document.getElementById('adminPendingList');
            list.innerHTML = '<p class="text-xs text-slate-400">Lade Moderations-Warteschlange...</p>';

            try {
                const res = await fetch('api.php?action=admin_get_pending_mods');
                const data = await res.json();
                if (data.success && data.pending_mods) {
                    STATE.pendingMods = data.pending_mods;
                    document.getElementById('adminPendingCount').textContent = data.pending_mods.length;

                    if (data.pending_mods.length === 0) {
                        list.innerHTML = '<div class="p-6 text-center text-slate-400 bg-slate-50 rounded-xl text-xs"><i class="fa-solid fa-check text-emerald-500 mr-1.5"></i> Keine ausstehenden Mod-Einreichungen. Alles geprüft!</div>';
                        return;
                    }

                    list.innerHTML = data.pending_mods.map(m => `
                        <div class="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                            <div class="flex items-center justify-between">
                                <div>
                                    <h4 class="text-sm font-bold text-slate-900">${m.title}</h4>
                                    <div class="text-xs text-slate-400">Kategorie: <strong>${m.category_name}</strong> | Einreicher: <strong>${m.submitter_username || m.author_name}</strong> (${m.submitter_email})</div>
                                </div>
                                <span class="px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">PENDING</span>
                            </div>
                            <p class="text-xs text-slate-600">${m.description}</p>
                            <div class="flex items-center justify-between pt-2 border-t border-slate-200">
                                <a href="${m.download_url}" target="_blank" class="text-xs font-semibold text-blue-600 hover:underline">Download Link prüfen</a>
                                <div class="flex items-center gap-2">
                                    <button onclick="moderateMod(${m.id}, 'reject')" class="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 text-xs font-bold rounded-lg transition-colors">
                                        Ablehnen
                                    </button>
                                    <button onclick="moderateMod(${m.id}, 'approve')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors shadow-xs">
                                        Freigeben & Discord Webhook senden
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('');
                }
            } catch (err) {
                list.innerHTML = '<p class="text-xs text-red-500">Fehler beim Laden der Warteschlange.</p>';
            }
        }

        async function moderateMod(modId, decision) {
            let reason = '';
            if (decision === 'reject') {
                reason = prompt("Bitte gib einen Ablehnungsgrund für die Brevo-E-Mail ein:") || 'Entspricht nicht den Qualitätsrichtlinien.';
            }

            try {
                const res = await fetch('api.php?action=admin_moderate_mod', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({mod_id: modId, decision, reason})
                });
                const data = await res.json();
                if (data.success) {
                    alert(data.message);
                    loadAdminPendingQueue();
                    fetchMods();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                alert("Fehler bei der Moderation.");
            }
        }

        async function handleAdminAddCode(event) {
            event.preventDefault();
            const payload = {
                game_title: document.getElementById('admGame').value.trim(),
                code: document.getElementById('admCode').value.trim(),
                reward: document.getElementById('admReward').value.trim()
            };

            try {
                const res = await fetch('api.php?action=admin_add_roblox_code', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(payload)
                });
                const data = await res.json();
                if (data.success) {
                    alert(data.message);
                    event.target.reset();
                    fetchRobloxCodes();
                } else {
                    alert(data.error);
                }
            } catch (err) {
                alert("Fehler beim Hinzufügen des Codes.");
            }
        }

        async function handleAdminToggleFeature(target, enable) {
            try {
                await fetch('api.php?action=admin_toggle_feature', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({target, enable: enable ? 1 : 0})
                });
            } catch (err) {
                console.error(err);
            }
        }

        // Newsletter Submit
        async function handleNewsletterSubmit(event) {
            event.preventDefault();
            const email = document.getElementById('newsletterEmail').value.trim();
            try {
                const res = await fetch('api.php?action=subscribe_newsletter', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({email})
                });
                const data = await res.json();
                alert(data.message || data.error);
                if (data.success) event.target.reset();
            } catch (err) {
                alert("Newsletter-Anmeldung fehlgeschlagen.");
            }
        }

        // Cookie Consent
        function checkCookieConsent() {
            if (!localStorage.getItem('gamergrid_cookies_accepted')) {
                document.getElementById('cookieBanner').classList.remove('hidden');
            } else {
                document.getElementById('cookieBanner').classList.add('hidden');
            }
        }

        function acceptCookies() {
            localStorage.setItem('gamergrid_cookies_accepted', 'all');
            document.getElementById('cookieBanner').classList.add('hidden');
        }

        function dismissCookies() {
            localStorage.setItem('gamergrid_cookies_accepted', 'essential');
            document.getElementById('cookieBanner').classList.add('hidden');
        }

        function showCookieBanner() {
            document.getElementById('cookieBanner').classList.remove('hidden');
        }

        function scrollToSection(id) {
            const el = document.getElementById(id + 'Section');
            if (el) el.scrollIntoView({behavior: 'smooth'});
        }
    </script>
</body>
</html>
