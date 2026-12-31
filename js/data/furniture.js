// Дом продавца: 4 комнаты, обои, полы и пастельная SVG-мебель
import { NEWYEAR_WALLPAPERS, NEWYEAR_FLOORS, NEWYEAR_FURNITURE } from './furniture_newyear.js?v=2.3';
import { MEGA_WALLPAPERS, MEGA_FLOORS, MEGA_FURNITURE } from './furniture_mega.js?v=2.3';

export const HOUSE_ROOMS = [
  {
    id: 'room_living',
    name: 'Гостиная',
    icon: '🛋️',
    bg: 'assets/backgrounds/room_living.jpg',
    wallArea: { top: 0, height: 74 },
    floorArea: { top: 74, height: 26 },
  },
  {
    id: 'room_checkered',
    name: 'Спальня',
    icon: '🛏️',
    bg: 'assets/backgrounds/room_checkered.jpg',
    wallArea: { top: 0, height: 65 },
    floorArea: { top: 65, height: 35 },
  },
  {
    id: 'room_bath',
    name: 'Ванная и кухня',
    icon: '🛁',
    bg: 'assets/backgrounds/room_bath.jpg',
    wallArea: { top: 0, height: 74 },
    floorArea: { top: 74, height: 26 },
  },
  {
    id: 'room_pool',
    name: 'Терраса с бассейном',
    icon: '🌴',
    bg: 'assets/backgrounds/room_pool.jpg',
    wallArea: null, // На улице обои не клеим
    floorArea: null,
  },
];

export const WALLPAPERS = [
  { id: 'wp_default', name: 'Родные стены', price: 0, css: 'none', preview: 'linear-gradient(135deg,#e4effa,#f7f3ee)' },
  {
    id: 'wp_pink_stripes',
    name: 'Розовые полоски',
    price: 80,
    css: 'repeating-linear-gradient(90deg, rgba(255,214,230,0.82) 0 28px, rgba(255,240,246,0.82) 28px 56px)',
    preview: 'repeating-linear-gradient(90deg, #ffd6e6 0 10px, #fff0f6 10px 20px)',
  },
  {
    id: 'wp_lavender_dots',
    name: 'Лавандовый горошек',
    price: 110,
    css: 'radial-gradient(rgba(255,255,255,0.85) 18%, transparent 20%) 0 0 / 34px 34px, rgba(220,204,255,0.82)',
    preview: 'radial-gradient(#fff 18%, transparent 20%) 0 0 / 12px 12px, #dcccff',
  },
  {
    id: 'wp_mint_grid',
    name: 'Мятная клеточка',
    price: 120,
    css: 'linear-gradient(rgba(255,255,255,0.5) 2px, transparent 2px) 0 0 / 32px 32px, linear-gradient(90deg, rgba(255,255,255,0.5) 2px, transparent 2px) 0 0 / 32px 32px, rgba(198,243,225,0.82)',
    preview: 'linear-gradient(#fff 1px, transparent 1px) 0 0 / 10px 10px, #c6f3e1',
  },
  {
    id: 'wp_peach_clouds',
    name: 'Персиковый закат',
    price: 140,
    css: 'linear-gradient(180deg, rgba(255,204,218,0.86) 0%, rgba(255,232,199,0.86) 100%)',
    preview: 'linear-gradient(180deg, #ffccda, #ffe8c7)',
  },
  {
    id: 'wp_starry_night',
    name: 'Звёздная сказка',
    price: 180,
    css: 'radial-gradient(#fff6a9 2px, transparent 3px) 10px 12px / 48px 48px, radial-gradient(#ffffff 1.5px, transparent 2.5px) 28px 34px / 60px 60px, linear-gradient(180deg, rgba(64,58,122,0.88), rgba(114,92,168,0.85))',
    preview: 'radial-gradient(#fff6a9 1.5px, transparent 2px) 5px 5px / 14px 14px, #4d458a',
  },
  {
    id: 'wp_strawberry',
    name: 'Клубничный крем',
    price: 160,
    css: 'radial-gradient(rgba(255,112,150,0.35) 16%, transparent 18%) 0 0 / 36px 36px, radial-gradient(rgba(255,112,150,0.35) 16%, transparent 18%) 18px 18px / 36px 36px, rgba(255,235,241,0.86)',
    preview: 'radial-gradient(#ff7096 18%, transparent 20%) 0 0 / 12px 12px, #ffebf1',
  },
  ...NEWYEAR_WALLPAPERS,
  ...MEGA_WALLPAPERS,
];

export const FLOORS = [
  { id: 'fl_default', name: 'Родной пол', price: 0, css: 'none', preview: 'linear-gradient(135deg,#f4d9b5,#dbe8f4)' },
  {
    id: 'fl_warm_wood',
    name: 'Тёплый паркет',
    price: 70,
    css: 'repeating-linear-gradient(90deg, rgba(226,184,136,0.88) 0 46px, rgba(212,166,115,0.88) 46px 48px)',
    preview: 'repeating-linear-gradient(90deg, #e2b888 0 12px, #c99762 12px 14px)',
  },
  {
    id: 'fl_pink_carpet',
    name: 'Розовый ковролин',
    price: 100,
    css: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 2px) 0 0 / 10px 10px, rgba(248,187,214,0.88)',
    preview: '#f8bbd6',
  },
  {
    id: 'fl_checker_pastel',
    name: 'Пастельная плитка',
    price: 120,
    css: 'conic-gradient(rgba(255,255,255,0.86) 90deg, rgba(219,204,250,0.86) 90deg 180deg, rgba(255,255,255,0.86) 180deg 270deg, rgba(219,204,250,0.86) 270deg) 0 0 / 44px 44px',
    preview: 'conic-gradient(#fff 90deg, #dbccfa 90deg 180deg, #fff 180deg 270deg, #dbccfa 270deg)',
  },
  {
    id: 'fl_mint_tile',
    name: 'Мятная плитка',
    price: 110,
    css: 'linear-gradient(rgba(255,255,255,0.6) 2px, transparent 2px) 0 0 / 38px 38px, linear-gradient(90deg, rgba(255,255,255,0.6) 2px, transparent 2px) 0 0 / 38px 38px, rgba(183,235,221,0.88)',
    preview: '#b7ebdd',
  },
  ...NEWYEAR_FLOORS,
  ...MEGA_FLOORS,
];

// Милые пастельные SVG-предметы мебели и декора
export const FURNITURE_CATALOG = [
  {
    id: 'furn_bed_pink',
    name: 'Кровать с бантиком',
    group: 'Мебель',
    price: 180,
    defaultWidth: 190,
    svg: `<svg viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="22" width="172" height="58" rx="18" fill="#ffb8d2" stroke="#8a4b68" stroke-width="4"/>
      <rect x="24" y="34" width="66" height="34" rx="12" fill="#fff5f9" stroke="#8a4b68" stroke-width="3.5"/>
      <rect x="110" y="34" width="66" height="34" rx="12" fill="#fff5f9" stroke="#8a4b68" stroke-width="3.5"/>
      <circle cx="100" cy="24" r="10" fill="#ff7aa8" stroke="#8a4b68" stroke-width="3"/>
      <path d="M90 24 L74 14 L76 34 Z M110 24 L126 14 L124 34 Z" fill="#ff9cc0" stroke="#8a4b68" stroke-width="3"/>
      <rect x="10" y="64" width="180" height="46" rx="12" fill="#ffe0ec" stroke="#8a4b68" stroke-width="4"/>
      <path d="M10 80 Q55 96 100 80 T190 80 L190 100 Q190 110 180 110 L20 110 Q10 110 10 100 Z" fill="#ff9cc0" stroke="#8a4b68" stroke-width="3.5"/>
      <rect x="22" y="108" width="14" height="16" rx="5" fill="#d98aa8" stroke="#8a4b68" stroke-width="3"/>
      <rect x="164" y="108" width="14" height="16" rx="5" fill="#d98aa8" stroke="#8a4b68" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_sofa_cloud',
    name: 'Диван-облачко',
    group: 'Мебель',
    price: 160,
    defaultWidth: 185,
    svg: `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="24" width="156" height="58" rx="24" fill="#d8c7ff" stroke="#644d94" stroke-width="4"/>
      <rect x="8" y="48" width="32" height="50" rx="14" fill="#c7b0ff" stroke="#644d94" stroke-width="4"/>
      <rect x="160" y="48" width="32" height="50" rx="14" fill="#c7b0ff" stroke="#644d94" stroke-width="4"/>
      <rect x="34" y="64" width="132" height="34" rx="12" fill="#efe7ff" stroke="#644d94" stroke-width="4"/>
      <circle cx="68" cy="52" r="14" fill="#ffd1e6" stroke="#644d94" stroke-width="3"/>
      <circle cx="132" cy="52" r="14" fill="#ccf2ff" stroke="#644d94" stroke-width="3"/>
      <rect x="24" y="98" width="14" height="14" rx="4" fill="#8b6ec4" stroke="#644d94" stroke-width="3"/>
      <rect x="162" y="98" width="14" height="14" rx="4" fill="#8b6ec4" stroke="#644d94" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_vanity',
    name: 'Туалетный столик',
    group: 'Мебель',
    price: 150,
    defaultWidth: 135,
    svg: `<svg viewBox="0 0 150 170" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="75" cy="48" rx="36" ry="40" fill="#dff6ff" stroke="#8a5a74" stroke-width="4"/>
      <ellipse cx="75" cy="48" rx="28" ry="32" fill="#f3fbff" stroke="#ffb8d2" stroke-width="3"/>
      <path d="M56 36 L68 24 M62 46 L78 30" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <rect x="16" y="88" width="118" height="30" rx="8" fill="#ffe6f0" stroke="#8a5a74" stroke-width="4"/>
      <line x1="75" y1="88" x2="75" y2="118" stroke="#8a5a74" stroke-width="3"/>
      <circle cx="46" cy="103" r="4" fill="#ff85b3"/>
      <circle cx="104" cy="103" r="4" fill="#ff85b3"/>
      <rect x="24" y="118" width="12" height="44" rx="4" fill="#ffd1e4" stroke="#8a5a74" stroke-width="3.5"/>
      <rect x="114" y="118" width="12" height="44" rx="4" fill="#ffd1e4" stroke="#8a4b68" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'furn_wardrobe',
    name: 'Шкаф для нарядов',
    group: 'Мебель',
    price: 190,
    defaultWidth: 130,
    svg: `<svg viewBox="0 0 140 190" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="112" height="156" rx="14" fill="#fff1d6" stroke="#8c6244" stroke-width="4"/>
      <line x1="70" y1="14" x2="70" y2="132" stroke="#8c6244" stroke-width="3.5"/>
      <line x1="14" y1="132" x2="126" y2="132" stroke="#8c6244" stroke-width="3.5"/>
      <circle cx="58" cy="78" r="5" fill="#ff9cc0" stroke="#8c6244" stroke-width="2.5"/>
      <circle cx="82" cy="78" r="5" fill="#ff9cc0" stroke="#8c6244" stroke-width="2.5"/>
      <rect x="52" y="146" width="36" height="8" rx="4" fill="#ffb8d2" stroke="#8c6244" stroke-width="2.5"/>
      <rect x="24" y="170" width="14" height="12" rx="4" fill="#d9a679" stroke="#8c6244" stroke-width="3"/>
      <rect x="102" y="170" width="14" height="12" rx="4" fill="#d9a679" stroke="#8c6244" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_desk_pc',
    name: 'Уголок с ноутбуком',
    group: 'Мебель',
    price: 170,
    defaultWidth: 155,
    svg: `<svg viewBox="0 0 170 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="18" width="82" height="52" rx="8" fill="#ffb8d2" stroke="#6e4b64" stroke-width="4"/>
      <rect x="52" y="25" width="66" height="38" rx="4" fill="#e6f7ff" stroke="#6e4b64" stroke-width="2.5"/>
      <path d="M74 44 L84 52 L98 36" fill="none" stroke="#ff7aa8" stroke-width="4" stroke-linecap="round"/>
      <rect x="34" y="70" width="102" height="8" rx="4" fill="#ffd9e8" stroke="#6e4b64" stroke-width="3"/>
      <rect x="12" y="78" width="146" height="18" rx="6" fill="#fff5e6" stroke="#8c6244" stroke-width="4"/>
      <rect x="22" y="96" width="14" height="38" rx="4" fill="#f0cfa8" stroke="#8c6244" stroke-width="3.5"/>
      <rect x="134" y="96" width="14" height="38" rx="4" fill="#f0cfa8" stroke="#8c6244" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'furn_tea_table',
    name: 'Чайный столик с тортиком',
    group: 'Мебель',
    price: 115,
    defaultWidth: 125,
    svg: `<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="48" y="26" width="44" height="24" rx="6" fill="#fff4f8" stroke="#8a4b68" stroke-width="3"/>
      <path d="M48 34 Q59 42 70 34 T92 34" fill="none" stroke="#ff85b3" stroke-width="4"/>
      <circle cx="70" cy="20" r="6" fill="#ff4d79" stroke="#8a4b68" stroke-width="2.5"/>
      <ellipse cx="70" cy="54" rx="58" ry="14" fill="#ffe0ec" stroke="#8a4b68" stroke-width="4"/>
      <rect x="34" y="66" width="12" height="34" rx="4" fill="#ffb8d2" stroke="#8a4b68" stroke-width="3.5"/>
      <rect x="94" y="66" width="12" height="34" rx="4" fill="#ffb8d2" stroke="#8a4b68" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'furn_rug_heart',
    name: 'Ковёр-сердечко',
    group: 'Декор',
    price: 85,
    defaultWidth: 165,
    svg: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="48" rx="82" ry="34" fill="#ffd6e7" stroke="#d17098" stroke-width="4"/>
      <ellipse cx="90" cy="48" rx="68" ry="25" fill="#fff0f6" stroke="#ff9cc0" stroke-width="3" stroke-dasharray="7 5"/>
      <path d="M90 62 C72 50 66 36 77 32 C84 30 88 35 90 39 C92 35 96 30 103 32 C114 36 108 50 90 62 Z" fill="#ff7aa8"/>
    </svg>`,
  },
  {
    id: 'furn_lamp_cat',
    name: 'Торшер-котик',
    group: 'Декор',
    price: 90,
    defaultWidth: 85,
    svg: `<svg viewBox="0 0 100 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 68 L32 22 L42 32 L58 32 L68 22 L78 68 Z" fill="#fff4b8" stroke="#99763d" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="42" cy="50" r="3.5" fill="#6b4e3d"/>
      <circle cx="58" cy="50" r="3.5" fill="#6b4e3d"/>
      <path d="M46 56 Q50 60 54 56" fill="none" stroke="#6b4e3d" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="46" y="68" width="8" height="90" rx="4" fill="#f5c6d6" stroke="#8a4b68" stroke-width="3"/>
      <ellipse cx="50" cy="162" rx="26" ry="10" fill="#ffb8d2" stroke="#8a4b68" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'furn_plant',
    name: 'Цветок в милом горшке',
    group: 'Декор',
    price: 65,
    defaultWidth: 85,
    svg: `<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="40" rx="16" ry="28" fill="#8ce0a8" stroke="#3c7a52" stroke-width="3.5"/>
      <ellipse cx="28" cy="54" rx="14" ry="24" transform="rotate(-30 28 54)" fill="#72d193" stroke="#3c7a52" stroke-width="3.5"/>
      <ellipse cx="72" cy="54" rx="14" ry="24" transform="rotate(30 72 54)" fill="#72d193" stroke="#3c7a52" stroke-width="3.5"/>
      <path d="M24 76 L76 76 L68 118 L32 118 Z" fill="#ffd1b3" stroke="#8c5840" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="42" cy="96" r="3" fill="#6e4430"/>
      <circle cx="58" cy="96" r="3" fill="#6e4430"/>
      <path d="M46 102 Q50 106 54 102" fill="none" stroke="#6e4430" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'furn_plush_bear',
    name: 'Большой плюшевый мишка',
    group: 'Декор',
    price: 95,
    defaultWidth: 95,
    svg: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <circle cx="34" cy="28" r="14" fill="#d9a579" stroke="#754c2e" stroke-width="4"/>
      <circle cx="86" cy="28" r="14" fill="#d9a579" stroke="#754c2e" stroke-width="4"/>
      <circle cx="60" cy="48" r="32" fill="#e6b88e" stroke="#754c2e" stroke-width="4"/>
      <ellipse cx="60" cy="56" rx="13" ry="10" fill="#fff2e3"/>
      <circle cx="48" cy="44" r="4" fill="#4a2e1b"/>
      <circle cx="72" cy="44" r="4" fill="#4a2e1b"/>
      <circle cx="60" cy="53" r="4" fill="#4a2e1b"/>
      <ellipse cx="60" cy="100" rx="34" ry="30" fill="#e6b88e" stroke="#754c2e" stroke-width="4"/>
      <ellipse cx="60" cy="102" rx="18" ry="16" fill="#fff2e3"/>
      <path d="M48 76 L60 84 L72 76 L70 88 L60 84 L50 88 Z" fill="#ff7aa8" stroke="#754c2e" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'furn_garland',
    name: 'Гирлянда-звёздочки',
    group: 'Декор',
    price: 75,
    defaultWidth: 195,
    svg: `<svg viewBox="0 0 220 70" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 14 Q110 56 212 14" fill="none" stroke="#997654" stroke-width="3.5"/>
      <circle cx="42" cy="28" r="11" fill="#fff29c" stroke="#c7952c" stroke-width="3"/>
      <circle cx="86" cy="39" r="11" fill="#ffb8d2" stroke="#c75480" stroke-width="3"/>
      <circle cx="134" cy="39" r="11" fill="#b8ebff" stroke="#4796b8" stroke-width="3"/>
      <circle cx="178" cy="28" r="11" fill="#d8c7ff" stroke="#7d5ec4" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_painting',
    name: 'Картина с котиком',
    group: 'Декор',
    price: 80,
    defaultWidth: 110,
    svg: `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="84" rx="10" fill="#ffd9a8" stroke="#8c5e35" stroke-width="4"/>
      <rect x="18" y="18" width="84" height="64" rx="6" fill="#e8f6ff" stroke="#8c5e35" stroke-width="3"/>
      <circle cx="60" cy="54" r="20" fill="#ffffff" stroke="#755a66" stroke-width="3"/>
      <path d="M44 40 L48 26 L58 36 M76 40 L72 26 L62 36" fill="#ffffff" stroke="#755a66" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="53" cy="52" r="2.8" fill="#4a3840"/>
      <circle cx="67" cy="52" r="2.8" fill="#4a3840"/>
      <circle cx="48" cy="57" r="3.5" fill="#ffb8d2"/>
      <circle cx="72" cy="57" r="3.5" fill="#ffb8d2"/>
    </svg>`,
  },
  {
    id: 'furn_bathtub',
    name: 'Ванна с пеной',
    group: 'Ванная и кухня',
    price: 185,
    defaultWidth: 180,
    svg: `<svg viewBox="0 0 200 125" xmlns="http://www.w3.org/2000/svg">
      <circle cx="54" cy="40" r="16" fill="#ffffff" stroke="#9ecae6" stroke-width="3"/>
      <circle cx="80" cy="32" r="20" fill="#ffffff" stroke="#9ecae6" stroke-width="3"/>
      <circle cx="110" cy="36" r="18" fill="#ffffff" stroke="#9ecae6" stroke-width="3"/>
      <circle cx="140" cy="42" r="15" fill="#ffffff" stroke="#9ecae6" stroke-width="3"/>
      <path d="M16 48 L184 48 L172 96 Q168 106 154 106 L46 106 Q32 106 28 96 Z" fill="#fff5fa" stroke="#8a5a74" stroke-width="4"/>
      <rect x="10" y="42" width="180" height="12" rx="6" fill="#ffd6e7" stroke="#8a5a74" stroke-width="3.5"/>
      <circle cx="44" cy="112" r="8" fill="#ffd27d" stroke="#8a5a74" stroke-width="3"/>
      <circle cx="156" cy="112" r="8" fill="#ffd27d" stroke="#8a5a74" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_fridge',
    name: 'Розовый холодильник',
    group: 'Ванная и кухня',
    price: 165,
    defaultWidth: 110,
    svg: `<svg viewBox="0 0 120 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="12" width="88" height="162" rx="18" fill="#ffd6e7" stroke="#8a4b68" stroke-width="4"/>
      <line x1="16" y1="74" x2="104" y2="74" stroke="#8a4b68" stroke-width="3.5"/>
      <rect x="84" y="34" width="8" height="24" rx="4" fill="#ffffff" stroke="#8a4b68" stroke-width="2.5"/>
      <rect x="84" y="92" width="8" height="36" rx="4" fill="#ffffff" stroke="#8a4b68" stroke-width="2.5"/>
      <circle cx="46" cy="44" r="10" fill="#fff29c" stroke="#8a4b68" stroke-width="2.5"/>
      <rect x="34" y="96" width="24" height="18" rx="4" fill="#b8ebff" stroke="#8a4b68" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'furn_lounger',
    name: 'Пляжный шезлонг',
    group: 'Терраса',
    price: 130,
    defaultWidth: 165,
    svg: `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22 L66 64 L166 64" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 22 L66 64 L166 64" fill="none" stroke="#ff9cc0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M18 22 L66 64 L166 64" fill="none" stroke="#8a4b68" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="56" y1="68" x2="46" y2="92" stroke="#8a5e35" stroke-width="5" stroke-linecap="round"/>
      <line x1="146" y1="68" x2="156" y2="92" stroke="#8a5e35" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="40" cy="36" rx="14" ry="8" transform="rotate(42 40 36)" fill="#fff5b8" stroke="#8a4b68" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_flamingo',
    name: 'Надувной фламинго',
    group: 'Терраса',
    price: 105,
    defaultWidth: 115,
    svg: `<svg viewBox="0 0 130 110" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="64" cy="76" rx="48" ry="22" fill="#ff85b3" stroke="#8a3859" stroke-width="4"/>
      <ellipse cx="64" cy="74" rx="22" ry="9" fill="#9ce6ff" stroke="#8a3859" stroke-width="3"/>
      <path d="M96 66 Q106 34 92 22 Q82 14 76 26" fill="none" stroke="#ff85b3" stroke-width="14" stroke-linecap="round"/>
      <path d="M96 66 Q106 34 92 22 Q82 14 76 26" fill="none" stroke="#8a3859" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="88" cy="24" r="10" fill="#ff85b3" stroke="#8a3859" stroke-width="3.5"/>
      <path d="M78 24 L68 28 L78 31 Z" fill="#ffd27d" stroke="#8a3859" stroke-width="2.5"/>
      <circle cx="86" cy="22" r="2.5" fill="#3a1c29"/>
    </svg>`,
  },
  {
    id: 'furn_umbrella',
    name: 'Пляжный зонтик',
    group: 'Терраса',
    price: 120,
    defaultWidth: 145,
    svg: `<svg viewBox="0 0 160 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="76" y="54" width="8" height="100" rx="4" fill="#d9a679" stroke="#754c2e" stroke-width="3"/>
      <path d="M14 66 Q80 6 146 66 Z" fill="#ff9cc0" stroke="#8a4b68" stroke-width="4" stroke-linejoin="round"/>
      <path d="M46 66 Q80 12 114 66 Z" fill="#fff5b8" stroke="#8a4b68" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="80" cy="154" rx="22" ry="7" fill="#d9a679" stroke="#754c2e" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_bookshelf',
    name: 'Книжный стеллаж',
    group: 'Мебель',
    price: 140,
    defaultWidth: 120,
    svg: `<svg viewBox="0 0 130 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="12" width="102" height="142" rx="10" fill="#ffe8cc" stroke="#8c5e35" stroke-width="4"/>
      <line x1="14" y1="60" x2="116" y2="60" stroke="#8c5e35" stroke-width="4"/>
      <line x1="14" y1="108" x2="116" y2="108" stroke="#8c5e35" stroke-width="4"/>
      <rect x="24" y="24" width="14" height="34" rx="3" fill="#ff9cc0" stroke="#8c5e35" stroke-width="2.5"/>
      <rect x="40" y="28" width="14" height="30" rx="3" fill="#b8ebff" stroke="#8c5e35" stroke-width="2.5"/>
      <rect x="56" y="22" width="14" height="36" rx="3" fill="#d8c7ff" stroke="#8c5e35" stroke-width="2.5"/>
      <rect x="30" y="72" width="14" height="34" rx="3" fill="#a8f0c6" stroke="#8c5e35" stroke-width="2.5"/>
      <rect x="46" y="76" width="16" height="30" rx="3" fill="#fff29c" stroke="#8c5e35" stroke-width="2.5"/>
      <circle cx="92" cy="92" r="12" fill="#ffb8d2" stroke="#8c5e35" stroke-width="2.5"/>
      <rect x="26" y="120" width="38" height="24" rx="6" fill="#ffd6e7" stroke="#8c5e35" stroke-width="2.5"/>
      <rect x="70" y="120" width="36" height="24" rx="6" fill="#ccf2ff" stroke="#8c5e35" stroke-width="2.5"/>
    </svg>`,
  },

  // === НОВЫЕ ПРЕДМЕТЫ ДЛЯ БАССЕЙНА И ТЕРРАСЫ (+8 шт.) ===
  {
    id: 'furn_pool_slide',
    name: 'Водная горка в бассейн',
    group: 'Терраса',
    price: 210,
    defaultWidth: 195,
    svg: `<svg viewBox="0 0 210 155" xmlns="http://www.w3.org/2000/svg">
      <!-- Лесенка слева -->
      <line x1="30" y1="26" x2="20" y2="140" stroke="#7d5c94" stroke-width="6" stroke-linecap="round"/>
      <line x1="58" y1="26" x2="54" y2="140" stroke="#7d5c94" stroke-width="6" stroke-linecap="round"/>
      <line x1="27" y1="54" x2="56" y2="54" stroke="#ffd27d" stroke-width="6" stroke-linecap="round"/>
      <line x1="25" y1="82" x2="55" y2="82" stroke="#ffd27d" stroke-width="6" stroke-linecap="round"/>
      <line x1="22" y1="110" x2="54" y2="110" stroke="#ffd27d" stroke-width="6" stroke-linecap="round"/>
      <!-- Перила сверху -->
      <path d="M24 28 Q44 4 64 28" fill="none" stroke="#ff7aa8" stroke-width="6" stroke-linecap="round"/>
      <!-- Жёлоб горки -->
      <path d="M52 34 C96 36 118 96 184 114 L176 138 C108 122 86 64 46 58 Z" fill="#8ce0ff" stroke="#3b7ba6" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 24 C100 26 124 88 190 106 L184 116 C118 98 96 38 50 36 Z" fill="#ff9cc4" stroke="#8a3d5d" stroke-width="4" stroke-linejoin="round"/>
      <!-- Опора справа -->
      <line x1="120" y1="98" x2="120" y2="140" stroke="#7d5c94" stroke-width="6" stroke-linecap="round"/>
      <!-- Брызги воды внизу -->
      <path d="M168 136 Q180 120 192 136 Q200 126 204 140 Q186 148 168 136 Z" fill="#ccf4ff" stroke="#53a7d1" stroke-width="3"/>
      <circle cx="196" cy="116" r="4" fill="#ffffff" stroke="#53a7d1" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'furn_unicorn_float',
    name: 'Надувной единорог',
    group: 'Терраса',
    price: 125,
    defaultWidth: 125,
    svg: `<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="66" cy="84" rx="50" ry="22" fill="#ffffff" stroke="#7f6aa3" stroke-width="4"/>
      <ellipse cx="66" cy="82" rx="22" ry="9" fill="#9ce6ff" stroke="#7f6aa3" stroke-width="3"/>
      <path d="M96 72 Q108 38 96 24 Q84 18 82 32" fill="none" stroke="#ffffff" stroke-width="18" stroke-linecap="round"/>
      <path d="M96 72 Q108 38 96 24 Q84 18 82 32" fill="none" stroke="#7f6aa3" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="88,18 96,4 102,20" fill="#ffe066" stroke="#b38824" stroke-width="2.5"/>
      <path d="M104 28 Q118 36 112 52" fill="none" stroke="#ff9cc4" stroke-width="7" stroke-linecap="round"/>
      <path d="M106 36 Q120 44 112 60" fill="none" stroke="#b8e8ff" stroke-width="6" stroke-linecap="round"/>
      <circle cx="90" cy="28" r="2.5" fill="#4a3142"/>
    </svg>`,
  },
  {
    id: 'furn_donut_float',
    name: 'Надувной пончик',
    group: 'Терраса',
    price: 85,
    defaultWidth: 100,
    svg: `<svg viewBox="0 0 120 95" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="52" rx="48" ry="30" fill="#f5c998" stroke="#99643d" stroke-width="4"/>
      <ellipse cx="60" cy="48" rx="44" ry="25" fill="#ff9cc4" stroke="#99643d" stroke-width="3"/>
      <ellipse cx="60" cy="50" rx="18" ry="10" fill="#8ce0ff" stroke="#99643d" stroke-width="3.5"/>
      <rect x="34" y="36" width="8" height="4" rx="2" fill="#fff29c" transform="rotate(20 34 36)"/>
      <rect x="78" y="36" width="8" height="4" rx="2" fill="#b8f2dc" transform="rotate(-25 78 36)"/>
      <rect x="56" y="64" width="8" height="4" rx="2" fill="#ffffff" transform="rotate(10 56 64)"/>
      <rect x="28" y="54" width="8" height="4" rx="2" fill="#d8c7ff" transform="rotate(-15 28 54)"/>
    </svg>`,
  },
  {
    id: 'furn_beach_ball',
    name: 'Пляжный мяч',
    group: 'Терраса',
    price: 55,
    defaultWidth: 70,
    svg: `<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">
      <circle cx="45" cy="45" r="36" fill="#ffffff" stroke="#5e4b66" stroke-width="4"/>
      <path d="M45 9 A36 36 0 0 1 81 45 L45 45 Z" fill="#ff85b3"/>
      <path d="M45 81 A36 36 0 0 1 9 45 L45 45 Z" fill="#8ce0ff"/>
      <path d="M45 9 A36 36 0 0 0 9 45 L45 45 Z" fill="#fff29c"/>
      <circle cx="45" cy="45" r="9" fill="#ffffff" stroke="#5e4b66" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_cocktail_table',
    name: 'Столик с коктейлями',
    group: 'Терраса',
    price: 110,
    defaultWidth: 115,
    svg: `<svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Кокос с трубочкой -->
      <circle cx="48" cy="36" r="14" fill="#9c6b4e" stroke="#5c3a26" stroke-width="3"/>
      <line x1="52" y1="24" x2="62" y2="10" stroke="#ff7aa8" stroke-width="4" stroke-linecap="round"/>
      <!-- Коктейль -->
      <path d="M74 22 L96 22 L88 46 L82 46 Z" fill="#ffb8d6" stroke="#8a4463" stroke-width="3"/>
      <line x1="88" y1="22" x2="96" y2="10" stroke="#63d184" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Стол -->
      <ellipse cx="65" cy="54" rx="52" ry="12" fill="#fff4e0" stroke="#8c5e35" stroke-width="4"/>
      <rect x="59" y="64" width="12" height="44" rx="4" fill="#e6be91" stroke="#8c5e35" stroke-width="3.5"/>
      <ellipse cx="65" cy="110" rx="28" ry="7" fill="#e6be91" stroke="#8c5e35" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'furn_palm_pot',
    name: 'Пальма в кадке',
    group: 'Терраса',
    price: 95,
    defaultWidth: 110,
    svg: `<svg viewBox="0 0 130 165" xmlns="http://www.w3.org/2000/svg">
      <path d="M65 56 Q34 26 14 48 Q40 46 65 56 Z" fill="#6fd68e" stroke="#2f7044" stroke-width="3.5"/>
      <path d="M65 56 Q96 26 116 48 Q90 46 65 56 Z" fill="#6fd68e" stroke="#2f7044" stroke-width="3.5"/>
      <path d="M65 52 Q46 12 24 22 Q52 30 65 52 Z" fill="#8ce6a6" stroke="#2f7044" stroke-width="3.5"/>
      <path d="M65 52 Q84 12 106 22 Q78 30 65 52 Z" fill="#8ce6a6" stroke="#2f7044" stroke-width="3.5"/>
      <rect x="58" y="54" width="14" height="58" rx="6" fill="#c98e5b" stroke="#754c2e" stroke-width="3.5"/>
      <path d="M36 110 L94 110 L86 154 L44 154 Z" fill="#ffe0ec" stroke="#8a4b68" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'furn_beach_towel',
    name: 'Пляжное полотенце',
    group: 'Терраса',
    price: 60,
    defaultWidth: 145,
    svg: `<svg viewBox="0 0 170 75" xmlns="http://www.w3.org/2000/svg">
      <polygon points="22,14 148,14 162,62 8,62" fill="#ffe0ec" stroke="#9e4d70" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="46,14 72,14 70,62 36,62" fill="#b8ebff"/>
      <polygon points="98,14 124,14 134,62 100,62" fill="#fff29c"/>
    </svg>`,
  },
  {
    id: 'furn_swing_chair',
    name: 'Кресло-качели',
    group: 'Терраса',
    price: 175,
    defaultWidth: 130,
    svg: `<svg viewBox="0 0 140 175" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 14 C122 14 126 110 100 156" fill="none" stroke="#8c6244" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="70" cy="160" rx="44" ry="9" fill="#d9a679" stroke="#8c6244" stroke-width="3.5"/>
      <line x1="70" y1="16" x2="70" y2="42" stroke="#8c6244" stroke-width="4"/>
      <ellipse cx="66" cy="86" rx="42" ry="46" fill="#fff4e0" stroke="#8c6244" stroke-width="4"/>
      <ellipse cx="66" cy="96" rx="30" ry="26" fill="#ffc4dc" stroke="#8a4b68" stroke-width="3"/>
    </svg>`,
  },

  // === НОВЫЕ ПРЕДМЕТЫ ДЛЯ ВАННОЙ И КУХНИ (+7 шт.) ===
  {
    id: 'furn_sink_mirror',
    name: 'Раковина с зеркалом',
    group: 'Ванная и кухня',
    price: 145,
    defaultWidth: 120,
    svg: `<svg viewBox="0 0 130 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="10" width="74" height="68" rx="18" fill="#dcf4ff" stroke="#538bb5" stroke-width="4"/>
      <path d="M44 26 L56 16 M48 40 L68 22" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <!-- Кран и раковина -->
      <path d="M65 86 Q65 76 74 78" fill="none" stroke="#a6b5c4" stroke-width="5" stroke-linecap="round"/>
      <path d="M18 92 L112 92 L100 116 Q65 124 30 116 Z" fill="#ffffff" stroke="#7d8f9e" stroke-width="4" stroke-linejoin="round"/>
      <!-- Тумба под раковиной -->
      <rect x="26" y="116" width="78" height="58" rx="8" fill="#d9f5eb" stroke="#488570" stroke-width="4"/>
      <line x1="65" y1="116" x2="65" y2="174" stroke="#488570" stroke-width="3"/>
      <circle cx="54" cy="144" r="4" fill="#ff9cc4"/><circle cx="76" cy="144" r="4" fill="#ff9cc4"/>
    </svg>`,
  },
  {
    id: 'furn_toilet_cute',
    name: 'Милый пастельный унитаз',
    group: 'Ванная и кухня',
    price: 115,
    defaultWidth: 95,
    svg: `<svg viewBox="0 0 110 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="12" width="62" height="50" rx="10" fill="#fff5fa" stroke="#8a5a74" stroke-width="4"/>
      <rect x="46" y="18" width="18" height="8" rx="4" fill="#ffb8d6" stroke="#8a5a74" stroke-width="2.5"/>
      <ellipse cx="55" cy="70" rx="34" ry="12" fill="#ffd6e7" stroke="#8a5a74" stroke-width="4"/>
      <path d="M24 72 L86 72 L76 108 Q55 116 34 108 Z" fill="#ffffff" stroke="#8a5a74" stroke-width="4"/>
      <rect x="38" y="108" width="34" height="22" rx="6" fill="#fff5fa" stroke="#8a5a74" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'furn_bath_shelf',
    name: 'Полочка с шампунями',
    group: 'Ванная и кухня',
    price: 90,
    defaultWidth: 110,
    svg: `<svg viewBox="0 0 130 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Флакончики -->
      <rect x="20" y="16" width="18" height="32" rx="6" fill="#ffb8d6" stroke="#8a4463" stroke-width="3"/>
      <rect x="44" y="22" width="16" height="26" rx="5" fill="#b8ebff" stroke="#457d9e" stroke-width="3"/>
      <rect x="66" y="14" width="20" height="34" rx="6" fill="#d8c7ff" stroke="#644a94" stroke-width="3"/>
      <!-- Полка 1 -->
      <rect x="10" y="48" width="110" height="10" rx="5" fill="#ffe8cc" stroke="#8c5e35" stroke-width="3.5"/>
      <!-- Полотенца -->
      <rect x="22" y="72" width="44" height="12" rx="5" fill="#ffd6e7" stroke="#8a4463" stroke-width="3"/>
      <rect x="22" y="84" width="44" height="12" rx="5" fill="#ccf2ff" stroke="#457d9e" stroke-width="3"/>
      <circle cx="92" cy="84" r="11" fill="#fff29c" stroke="#b38824" stroke-width="3"/>
      <!-- Полка 2 -->
      <rect x="10" y="96" width="110" height="10" rx="5" fill="#ffe8cc" stroke="#8c5e35" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'furn_rubber_duck',
    name: 'Резиновая уточка',
    group: 'Ванная и кухня',
    price: 45,
    defaultWidth: 68,
    svg: `<svg viewBox="0 0 90 85" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="48" cy="58" rx="28" ry="18" fill="#ffe45e" stroke="#a67c1f" stroke-width="3.5"/>
      <circle cx="34" cy="32" r="17" fill="#ffe45e" stroke="#a67c1f" stroke-width="3.5"/>
      <path d="M18 34 L8 38 L18 42 Z" fill="#ff8c42" stroke="#a6521f" stroke-width="2.5"/>
      <circle cx="29" cy="29" r="3" fill="#4a3142"/>
      <path d="M44 54 Q58 48 64 60" fill="none" stroke="#d9a626" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'furn_bath_mat',
    name: 'Коврик-облачко для ванной',
    group: 'Ванная и кухня',
    price: 65,
    defaultWidth: 140,
    svg: `<svg viewBox="0 0 160 75" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 58 Q16 58 16 42 Q16 28 34 26 Q44 10 68 14 Q92 6 112 20 Q138 18 144 38 Q148 58 124 58 Z" fill="#d4f2ff" stroke="#5390ad" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="66" cy="38" r="3" fill="#4a3142"/><circle cx="94" cy="38" r="3" fill="#4a3142"/>
      <path d="M74 44 Q80 49 86 44" fill="none" stroke="#4a3142" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'furn_laundry_basket',
    name: 'Корзина для белья',
    group: 'Ванная и кухня',
    price: 75,
    defaultWidth: 92,
    svg: `<svg viewBox="0 0 110 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="34" r="14" fill="#ffd6e7" stroke="#8a4463" stroke-width="3"/>
      <circle cx="64" cy="30" r="16" fill="#ccf2ff" stroke="#457d9e" stroke-width="3"/>
      <path d="M18 42 L92 42 L82 110 L28 110 Z" fill="#f5d9b5" stroke="#8c5e35" stroke-width="4" stroke-linejoin="round"/>
      <line x1="22" y1="64" x2="88" y2="64" stroke="#c99762" stroke-width="3"/>
      <line x1="25" y1="86" x2="85" y2="86" stroke="#c99762" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_pink_stove',
    name: 'Розовая кухонная плита',
    group: 'Ванная и кухня',
    price: 165,
    defaultWidth: 135,
    svg: `<svg viewBox="0 0 150 155" xmlns="http://www.w3.org/2000/svg">
      <!-- Кастрюлька сверху -->
      <rect x="34" y="20" width="44" height="26" rx="6" fill="#fff29c" stroke="#99763d" stroke-width="3.5"/>
      <rect x="30" y="16" width="52" height="7" rx="3" fill="#ff9cc4" stroke="#8a4463" stroke-width="2.5"/>
      <!-- Плита -->
      <rect x="16" y="46" width="118" height="98" rx="12" fill="#ffd6e7" stroke="#8a4b68" stroke-width="4"/>
      <rect x="28" y="76" width="94" height="54" rx="8" fill="#5e4b59" stroke="#8a4b68" stroke-width="3.5"/>
      <rect x="38" y="84" width="74" height="38" rx="5" fill="#fff5e6"/>
      <circle cx="38" cy="60" r="6" fill="#ffffff" stroke="#8a4b68" stroke-width="2.5"/>
      <circle cx="60" cy="60" r="6" fill="#ffffff" stroke="#8a4b68" stroke-width="2.5"/>
      <circle cx="82" cy="60" r="6" fill="#ffffff" stroke="#8a4b68" stroke-width="2.5"/>
      <circle cx="104" cy="60" r="6" fill="#ffffff" stroke="#8a4b68" stroke-width="2.5"/>
    </svg>`,
  },

  // === НОВЫЕ ПРЕДМЕТЫ ДЛЯ ГОСТИНОЙ, СПАЛЬНИ И ДЕКОРА (+5 шт.) ===
  {
    id: 'furn_retro_tv',
    name: 'Розовый ретро-телевизор',
    group: 'Мебель',
    price: 155,
    defaultWidth: 130,
    svg: `<svg viewBox="0 0 150 135" xmlns="http://www.w3.org/2000/svg">
      <line x1="56" y1="26" x2="40" y2="8" stroke="#8a4b68" stroke-width="4" stroke-linecap="round"/>
      <line x1="94" y1="26" x2="110" y2="8" stroke="#8a4b68" stroke-width="4" stroke-linecap="round"/>
      <rect x="16" y="26" width="118" height="86" rx="18" fill="#ffb8d6" stroke="#8a4b68" stroke-width="4"/>
      <rect x="28" y="38" width="74" height="62" rx="12" fill="#d9f4ff" stroke="#538bb5" stroke-width="3.5"/>
      <polygon points="60,56 76,69 60,82" fill="#ff7aa8"/>
      <circle cx="116" cy="54" r="7" fill="#fff29c" stroke="#8a4b68" stroke-width="2.5"/>
      <circle cx="116" cy="76" r="7" fill="#ffffff" stroke="#8a4b68" stroke-width="2.5"/>
      <rect x="34" y="112" width="14" height="14" rx="4" fill="#d98aa8" stroke="#8a4b68" stroke-width="3"/>
      <rect x="102" y="112" width="14" height="14" rx="4" fill="#d98aa8" stroke="#8a4b68" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_cat_tree',
    name: 'Домик-когтеточка для котика',
    group: 'Декор',
    price: 135,
    defaultWidth: 115,
    svg: `<svg viewBox="0 0 130 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="150" width="94" height="14" rx="7" fill="#ffd6e7" stroke="#8a4b68" stroke-width="3.5"/>
      <rect x="56" y="64" width="18" height="86" fill="#e6c49a" stroke="#8c5e35" stroke-width="3.5"/>
      <rect x="24" y="96" width="54" height="46" rx="12" fill="#ffe6f0" stroke="#8a4b68" stroke-width="3.5"/>
      <circle cx="51" cy="120" r="14" fill="#6e4b64"/>
      <ellipse cx="65" cy="58" rx="36" ry="12" fill="#ffd6e7" stroke="#8a4b68" stroke-width="3.5"/>
      <!-- Котик сверху -->
      <circle cx="65" cy="36" r="15" fill="#ffffff" stroke="#755a66" stroke-width="3"/>
      <path d="M52 26 L56 14 L64 22 M78 26 L74 14 L66 22" fill="#ffffff" stroke="#755a66" stroke-width="3"/>
      <circle cx="60" cy="35" r="2.2" fill="#4a3142"/><circle cx="70" cy="35" r="2.2" fill="#4a3142"/>
    </svg>`,
  },
  {
    id: 'furn_tall_mirror',
    name: 'Зеркало с подсветкой',
    group: 'Декор',
    price: 125,
    defaultWidth: 95,
    svg: `<svg viewBox="0 0 105 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="12" width="77" height="158" rx="38" fill="#ffd6e7" stroke="#8a4b68" stroke-width="4"/>
      <rect x="24" y="22" width="57" height="138" rx="28" fill="#e3f6ff" stroke="#538bb5" stroke-width="3"/>
      <path d="M36 48 L56 30 M38 72 L66 46" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <circle cx="24" cy="40" r="4" fill="#fff5b8"/><circle cx="81" cy="40" r="4" fill="#fff5b8"/>
      <circle cx="24" cy="90" r="4" fill="#fff5b8"/><circle cx="81" cy="90" r="4" fill="#fff5b8"/>
      <circle cx="24" cy="140" r="4" fill="#fff5b8"/><circle cx="81" cy="140" r="4" fill="#fff5b8"/>
    </svg>`,
  },
  {
    id: 'furn_doll_shelf',
    name: 'Полка с мини-куколками',
    group: 'Декор',
    price: 110,
    defaultWidth: 135,
    svg: `<svg viewBox="0 0 150 85" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="28" r="12" fill="#ffe6d6" stroke="#8a4b68" stroke-width="3"/>
      <path d="M26 40 L50 40 L54 62 L22 62 Z" fill="#ff9cc4" stroke="#8a4b68" stroke-width="3"/>
      <circle cx="75" cy="28" r="12" fill="#ffe6d6" stroke="#538bb5" stroke-width="3"/>
      <path d="M63 40 L87 40 L91 62 L59 62 Z" fill="#a6dcff" stroke="#538bb5" stroke-width="3"/>
      <circle cx="112" cy="28" r="12" fill="#ffe6d6" stroke="#644a94" stroke-width="3"/>
      <path d="M100 40 L124 40 L128 62 L96 62 Z" fill="#d8c7ff" stroke="#644a94" stroke-width="3"/>
      <rect x="10" y="62" width="130" height="12" rx="6" fill="#fff0f6" stroke="#8a4b68" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'furn_cat_pouf',
    name: 'Пуфик с кошачьими ушками',
    group: 'Мебель',
    price: 105,
    defaultWidth: 105,
    svg: `<svg viewBox="0 0 120 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 40 L30 14 L50 32 M96 40 L90 14 L70 32" fill="#ffc4dc" stroke="#8a4b68" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="60" cy="64" rx="48" ry="34" fill="#ffd6e7" stroke="#8a4b68" stroke-width="4"/>
      <circle cx="46" cy="58" r="3.5" fill="#4a3142"/><circle cx="74" cy="58" r="3.5" fill="#4a3142"/>
      <path d="M54 66 Q60 72 66 66" fill="none" stroke="#4a3142" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  ...NEWYEAR_FURNITURE,
  ...MEGA_FURNITURE,
];

export function getFurnitureById(id) {
  return FURNITURE_CATALOG.find((f) => f.id === id) || null;
}
