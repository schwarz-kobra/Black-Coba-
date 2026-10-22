import { Category, ModItem, RobloxCode, User, CommentItem } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 1, slug: 'traktoren', name: 'Traktoren', icon: 'fa-solid fa-tractor', description: 'Standard- und Großschlepper für LS25' },
  { id: 2, slug: 'maps', name: 'Maps & Karten', icon: 'fa-solid fa-map-location-dot', description: 'Real Terrain & Alpenwelten' },
  { id: 3, slug: 'autos', name: 'Autos & LKWs', icon: 'fa-solid fa-truck-pickup', description: 'Pickups, LKWs und Logistik' },
  { id: 4, slug: 'scripte', name: 'Scripte & Tools', icon: 'fa-solid fa-code', description: 'GPS, Courseplay, Autodrive Tools' },
  { id: 5, slug: 'drescher', name: 'Drescher & Ernte', icon: 'fa-solid fa-wheat-awn', description: 'Mähdrescher, Häcksler und Header' },
  { id: 6, slug: 'roblox', name: 'Roblox Codes', icon: 'fa-solid fa-cube', description: 'Roblox Redeem Codes & Skripte' },
];

export const INITIAL_USERS: User[] = [
  {
    id: 1,
    username: 'GamerGridAdmin',
    email: 'admin@gamergrid.de',
    is_admin: 1,
    avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=AdminBoss',
    created_at: '2026-01-15'
  },
  {
    id: 2,
    username: 'BauerLukas_LS',
    email: 'lukas@gamergrid.de',
    is_admin: 0,
    avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=LukasFarming',
    created_at: '2026-03-10'
  }
];

export const INITIAL_MODS: ModItem[] = [
  {
    id: 1,
    title: 'Case IH Axial-Flow 9250 Heritage Edition',
    slug: 'case-ih-axial-flow-9250-heritage',
    category_id: 5,
    category_slug: 'drescher',
    category_name: 'Drescher & Ernte',
    user_id: 1,
    submitter_username: 'GamerGridAdmin',
    submitter_email: 'admin@gamergrid.de',
    author_name: 'AgrarDesign Studio',
    banner_url: '/src/assets/images/hero_ls25_harvester_1792430747159.jpg',
    description: 'High-End Mähdrescher mit originalgetreuem Motor-Sound, 14.500L Korntank, animiertem Auswurf- und Abtankrohr sowie automatischer Hangausgleich-Schneidwerksführung für FS25.',
    version: '1.2.0.0',
    download_url: 'https://sharemods.com/gamergrid-case9250',
    status: 'approved',
    is_featured: true,
    downloads_count: 4820,
    likes_count: 319,
    comments_enabled: true,
    likes_enabled: true,
    created_at: '2026-10-18T14:30:00Z'
  },
  {
    id: 2,
    title: 'Fendt 1050 Vario Gen 4 Pro Edition',
    slug: 'fendt-1050-vario-gen4',
    category_id: 1,
    category_slug: 'traktoren',
    category_name: 'Traktoren',
    user_id: 1,
    submitter_username: 'GamerGridAdmin',
    submitter_email: 'admin@gamergrid.de',
    author_name: 'BavariaModding',
    banner_url: '/src/assets/images/mod_ls25_tractor_1792430762829.jpg',
    description: 'Flaggschiff-Großschlepper mit 517 PS, VarioGrip Reifendruckregelanlage, interaktiven Türen & Fenstern sowie wählbarer Breitreifen- und Zwillingsbereifung.',
    version: '1.4.1.0',
    download_url: 'https://sharemods.com/gamergrid-fendt1050',
    status: 'approved',
    is_featured: true,
    downloads_count: 8930,
    likes_count: 642,
    comments_enabled: true,
    likes_enabled: true,
    created_at: '2026-10-17T09:15:00Z'
  },
  {
    id: 3,
    title: 'Oberbayern V2 - 4-fach Real Terrain Map',
    slug: 'oberbayern-v2-4fach-map',
    category_id: 2,
    category_slug: 'maps',
    category_name: 'Maps & Karten',
    user_id: 2,
    submitter_username: 'BauerLukas_LS',
    submitter_email: 'lukas@gamergrid.de',
    author_name: 'AlpenMapWorks',
    banner_url: '/src/assets/images/mod_ls25_map_1792430776396.jpg',
    description: 'Authentische 4-fach Alpenvorland-Karte mit über 90 Feldern, 4 voll ausgestatteten Bauernhöfen, BGA, Almwiesen und realistischen Forstgebieten mit dynamischem Schlammsystem.',
    version: '2.0.0.0',
    download_url: 'https://sharemods.com/gamergrid-oberbayern-v2',
    status: 'approved',
    is_featured: true,
    downloads_count: 12450,
    likes_count: 981,
    comments_enabled: true,
    likes_enabled: true,
    created_at: '2026-10-15T18:00:00Z'
  },
  {
    id: 4,
    title: 'Enhanced GPS Navigation & Auto-Turn v2',
    slug: 'enhanced-gps-navigation-v2',
    category_id: 4,
    category_slug: 'scripte',
    category_name: 'Scripte & Tools',
    user_id: 1,
    submitter_username: 'GamerGridAdmin',
    submitter_email: 'admin@gamergrid.de',
    author_name: 'LS Scripting Guild',
    banner_url: '/src/assets/images/hero_ls25_harvester_1792430747159.jpg',
    description: 'Automatische Spurenführung für alle LS25 Maschinen inklusive Feldgrenzenerkennung, Spurversatzanzeige und Wendevorgang am Vorgewende per Tastendruck.',
    version: '2.1.0.0',
    download_url: 'https://sharemods.com/gamergrid-enhanced-gps',
    status: 'approved',
    is_featured: false,
    downloads_count: 15300,
    likes_count: 1140,
    comments_enabled: true,
    likes_enabled: true,
    created_at: '2026-10-12T11:20:00Z'
  },
  {
    id: 5,
    title: 'Mercedes-Benz Actros MP5 Agrar Transport LKW',
    slug: 'mercedes-benz-actros-mp5-agrar',
    category_id: 3,
    category_slug: 'autos',
    category_name: 'Autos & LKWs',
    user_id: 2,
    submitter_username: 'BauerLukas_LS',
    submitter_email: 'lukas@gamergrid.de',
    author_name: 'Nordic Trucking Modding',
    banner_url: '/src/assets/images/mod_ls25_tractor_1792430762829.jpg',
    description: 'Agrar-Sattelzugmaschine mit Allrad-Antrieb 6x6, hoher Bodenfreiheit, Ballenaufbau und LED-Zusatzscheinwerfern.',
    version: '1.0.5.0',
    download_url: 'https://sharemods.com/gamergrid-actros-agrar',
    status: 'approved',
    is_featured: false,
    downloads_count: 6710,
    likes_count: 458,
    comments_enabled: true,
    likes_enabled: true,
    created_at: '2026-10-10T16:45:00Z'
  },
  {
    id: 6,
    title: 'John Deere 8R Series US / EU Spec 2026',
    slug: 'john-deere-8r-series-2026',
    category_id: 1,
    category_slug: 'traktoren',
    category_name: 'Traktoren',
    user_id: 2,
    submitter_username: 'BauerLukas_LS',
    submitter_email: 'lukas@gamergrid.de',
    author_name: 'CustomModding Team',
    banner_url: '/src/assets/images/mod_ls25_tractor_1792430762829.jpg',
    description: 'Eingereichte Mod-Anfrage von BauerLukas_LS: 410 PS, US-Gewichte, Vorbereitung für StarFire 7000 Empfänger.',
    version: '1.0.0.0',
    download_url: 'https://sharemods.com/gamergrid-jd8r',
    status: 'pending',
    is_featured: false,
    downloads_count: 0,
    likes_count: 0,
    comments_enabled: true,
    likes_enabled: true,
    created_at: '2026-10-19T08:10:00Z'
  },
  {
    id: 7,
    title: 'Norddeutsches Marschland V1',
    slug: 'norddeutsches-marschland-v1',
    category_id: 2,
    category_slug: 'maps',
    category_name: 'Maps & Karten',
    user_id: 2,
    submitter_username: 'BauerLukas_LS',
    submitter_email: 'lukas@gamergrid.de',
    author_name: 'OstseeModding',
    banner_url: '/src/assets/images/mod_ls25_map_1792430776396.jpg',
    description: 'Flache Deichlandschaft mit großen Schlägen, Gräben, Entwässerungsanlagen und Milchviehbetrieb.',
    version: '1.0.0.0',
    download_url: 'https://sharemods.com/gamergrid-marschland',
    status: 'pending',
    is_featured: false,
    downloads_count: 0,
    likes_count: 0,
    comments_enabled: true,
    likes_enabled: true,
    created_at: '2026-10-19T09:40:00Z'
  }
];

export const INITIAL_ROBLOX_CODES: RobloxCode[] = [
  {
    id: 1,
    game_title: 'Blox Fruits',
    code: 'SUB2GAMERGRID',
    reward: '2x EXP Boost für 20 Minuten + 10.000 Beli',
    status: 'active',
    verified_at: '2026-10-19'
  },
  {
    id: 2,
    game_title: 'Blox Fruits',
    code: 'FRUITRESET25',
    reward: 'Kostenloser Stat Point Reset',
    status: 'active',
    verified_at: '2026-10-18'
  },
  {
    id: 3,
    game_title: 'Blade Ball',
    code: 'OCTOBERSPIN2026',
    reward: '500 Münzen + 1x Epic Sword Spin',
    status: 'active',
    verified_at: '2026-10-19'
  },
  {
    id: 4,
    game_title: 'Pet Simulator 99',
    code: 'FREEHUGEGRID',
    reward: '1x Tier 5 Enchant Buch + 25.000 Diamanten',
    status: 'active',
    verified_at: '2026-10-17'
  },
  {
    id: 5,
    game_title: 'Anime Champions',
    code: 'SUMMONCHAMP',
    reward: '200 Raid Tickets & 5x Luck Boost',
    status: 'active',
    verified_at: '2026-10-16'
  },
  {
    id: 6,
    game_title: 'All Star Tower Defense',
    code: 'OLDSTAR2025',
    reward: '150 Stardust',
    status: 'expired',
    verified_at: '2026-08-01'
  }
];

export const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 1,
    mod_id: 1,
    username: 'BauerLukas_LS',
    avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=LukasFarming',
    content: 'Fantastischer Drescher! Der Sound beim Abtanken ist absolut genial auf der neuen LS25 Audio-Engine.',
    created_at: '18.10.2026 15:45'
  },
  {
    id: 2,
    mod_id: 1,
    username: 'FendtFan_Bayern',
    avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=FendtFan',
    content: 'Läuft absolut fehlerfrei in der Log. 5/5 Sterne von mir!',
    created_at: '18.10.2026 18:20'
  },
  {
    id: 3,
    mod_id: 2,
    username: 'AgrarProfi',
    avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=AgrarProfi',
    content: 'Bester Schlepper bisher im FS25. Das Reifendrucksystem merkt man direkt beim Ziehen des Tiefengrubber.',
    created_at: '17.10.2026 21:10'
  }
];
