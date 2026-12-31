// Мега-коллекция низа и обуви: 20 юбок/брюк/джинс/шорт + 20 пар обуви (40 векторных SVG-предметов)
// Пастельный аниме/Gacha-стиль. Все id начинаются с mega_skirt_ и mega_shoes_.

export const MEGA_BOTTOMS_ITEMS = [
  // ================= 10 НОВЫХ ЮБОК =================
  {
    id: 'mega_skirt_sun_flare',
    name: 'Юбка-солнце',
    category: 'skirt',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 57, left: 50, width: 48, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffb8d9"/>
          <stop offset="100%" stop-color="#ff80b5"/>
        </linearGradient>
      </defs>
      <path d="M36 16 L124 16 L152 86 Q132 98 112 88 Q96 98 80 90 Q64 98 48 88 Q28 98 8 86 Z" fill="url(#mb1)" stroke="#9d295c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 24 L38 88 M68 24 L62 92 M92 24 L98 92 M108 24 L122 88" fill="none" stroke="#c94b82" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>
      <path d="M14 82 Q30 92 48 82 Q64 92 80 84 Q96 92 112 82 Q130 92 146 82" fill="none" stroke="#fff0f6" stroke-width="3" stroke-linecap="round"/>
      <rect x="34" y="10" width="92" height="14" rx="5" fill="#ff66a3" stroke="#9d295c" stroke-width="3.5"/>
      <circle cx="80" cy="17" r="3.5" fill="#fff5f9" stroke="#9d295c" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_ballet_tutu',
    name: 'Пышная балетная пачка',
    category: 'skirt',
    colors: ['pastel', 'pink', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 57, left: 50, width: 52, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff5fa"/>
          <stop offset="100%" stop-color="#ffcce2"/>
        </linearGradient>
      </defs>
      <path d="M32 22 L128 22 L154 74 Q140 88 124 78 Q110 92 94 82 Q80 94 66 82 Q50 92 36 78 Q20 88 6 74 Z" fill="#ffd9eb" stroke="#b55986" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M36 18 L124 18 L148 64 Q134 76 118 66 Q102 78 88 68 Q72 78 58 68 Q42 78 26 66 Q14 74 12 62 Z" fill="url(#mb2)" stroke="#b55986" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M40 24 L26 62 M60 24 L52 68 M80 24 L80 70 M100 24 L108 68 M120 24 L134 62" fill="none" stroke="#ffffff" stroke-width="2.2" opacity="0.85"/>
      <rect x="36" y="10" width="88" height="14" rx="5" fill="#ff9ec8" stroke="#9e3d6b" stroke-width="3.5"/>
      <path d="M80 17 L64 8 L66 26 Z M80 17 L96 8 L94 26 Z" fill="#ff6ca8" stroke="#9e3d6b" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="80" cy="17" r="4" fill="#ffffff" stroke="#9e3d6b" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_pink_plaid',
    name: 'Плиссе в розовую клетку',
    category: 'skirt',
    colors: ['pink', 'white'],
    styles: ['cute', 'casual', 'pastel'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <pattern id="mb3" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#ffb3d1"/>
          <rect x="0" y="7" width="20" height="5" fill="#ff6fa8" opacity="0.65"/>
          <rect x="7" y="0" width="5" height="20" fill="#ff6fa8" opacity="0.65"/>
          <line x1="0" y1="15" x2="20" y2="15" stroke="#ffffff" stroke-width="1.8"/>
          <line x1="15" y1="0" x2="15" y2="20" stroke="#ffffff" stroke-width="1.8"/>
        </pattern>
      </defs>
      <path d="M34 16 L126 16 L146 88 L128 84 L112 90 L96 84 L80 90 L64 84 L48 90 L32 84 L14 88 Z" fill="url(#mb3)" stroke="#9d295c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M48 22 L32 84 M64 22 L56 86 M80 22 L80 90 M96 22 L104 86 M112 22 L128 84" stroke="#9d295c" stroke-width="2.4" opacity="0.65"/>
      <rect x="32" y="10" width="96" height="14" rx="4" fill="#ff7db3" stroke="#9d295c" stroke-width="3.5"/>
      <rect x="73" y="11" width="14" height="12" rx="2.5" fill="#fff0f6" stroke="#9d295c" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_asym_ruffle',
    name: 'Асимметричная юбка с оборками',
    category: 'skirt',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel', 'gothic'],
    pos: { top: 57, left: 50, width: 48, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e4ccff"/>
          <stop offset="100%" stop-color="#b58cff"/>
        </linearGradient>
      </defs>
      <path d="M34 18 L126 18 L148 94 Q124 98 104 84 Q80 76 54 68 Q32 68 14 58 Z" fill="url(#mb4)" stroke="#5b2d99" stroke-width="4" stroke-linejoin="round"/>
      <path d="M22 48 Q42 58 64 56 Q90 66 116 74 Q134 80 146 78" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M16 58 Q36 68 58 66 Q84 76 110 86 Q130 96 148 94" fill="none" stroke="#f5ecff" stroke-width="3" stroke-linecap="round"/>
      <rect x="32" y="10" width="96" height="14" rx="4" fill="#9e72f2" stroke="#5b2d99" stroke-width="3.5"/>
      <circle cx="114" cy="24" r="5" fill="#fff0ff" stroke="#5b2d99" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_maxi_slit',
    name: 'Длинная макси с разрезом',
    category: 'skirt',
    colors: ['red', 'black'],
    styles: ['gothic', 'casual'],
    pos: { top: 57, left: 50, width: 48, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <defs>
        <linearGradient id="mb5" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c82348"/>
          <stop offset="100%" stop-color="#6e0d25"/>
        </linearGradient>
      </defs>
      <path d="M34 16 L126 16 L146 156 L118 156 L104 86 L96 156 L14 156 Z" fill="url(#mb5)" stroke="#3d0614" stroke-width="4" stroke-linejoin="round"/>
      <path d="M48 26 L36 152 M72 26 L70 152 M116 26 L132 152" fill="none" stroke="#ff7a98" stroke-width="2.2" opacity="0.45"/>
      <rect x="32" y="10" width="96" height="14" rx="4" fill="#4a0818" stroke="#24030b" stroke-width="3.5"/>
      <rect x="72" y="11" width="16" height="12" rx="2.5" fill="#fde047" stroke="#6e0d25" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_leather_belt',
    name: 'Кожаная юбка с ремнём',
    category: 'skirt',
    colors: ['black'],
    styles: ['gothic', 'casual'],
    pos: { top: 57, left: 50, width: 45, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb6" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3c3447"/>
          <stop offset="50%" stop-color="#1d1824"/>
          <stop offset="100%" stop-color="#2e2738"/>
        </linearGradient>
      </defs>
      <path d="M34 16 L126 16 L140 86 L20 86 Z" fill="url(#mb6)" stroke="#0d0a12" stroke-width="4" stroke-linejoin="round"/>
      <path d="M44 28 L34 78" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.22"/>
      <line x1="80" y1="24" x2="80" y2="86" stroke="#94a3b8" stroke-width="2.8" stroke-dasharray="4 3"/>
      <rect x="30" y="10" width="100" height="16" rx="4" fill="#14101a" stroke="#08060a" stroke-width="3.5"/>
      <rect x="70" y="9" width="20" height="18" rx="3" fill="#e2e8f0" stroke="#0d0a12" stroke-width="2.5"/>
      <rect x="75" y="13" width="10" height="10" rx="1.5" fill="#14101a"/>
      <circle cx="46" cy="18" r="2.5" fill="#cbd5e1"/><circle cx="58" cy="18" r="2.5" fill="#cbd5e1"/>
      <circle cx="102" cy="18" r="2.5" fill="#cbd5e1"/><circle cx="114" cy="18" r="2.5" fill="#cbd5e1"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_tulle_stars',
    name: 'Тюлевая юбка со звёздочками',
    category: 'skirt',
    colors: ['blue', 'pastel', 'purple'],
    styles: ['pastel', 'cute'],
    pos: { top: 57, left: 50, width: 50, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb7" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c2e9ff"/>
          <stop offset="100%" stop-color="#a5b4fc"/>
        </linearGradient>
      </defs>
      <path d="M34 16 L126 16 L150 88 Q115 98 80 92 Q45 98 10 88 Z" fill="url(#mb7)" stroke="#4f46e5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M22 76 Q50 86 80 80 Q110 86 138 76" fill="none" stroke="#ffffff" stroke-width="2.8" opacity="0.7"/>
      <polygon points="46,44 49,51 56,51 50,55 52,62 46,58 40,62 42,55 36,51 43,51" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
      <polygon points="114,48 117,55 124,55 118,59 120,66 114,62 108,66 110,59 104,55 111,55" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
      <polygon points="80,62 82,67 88,67 83,70 85,76 80,73 75,76 77,70 72,67 78,67" fill="#ffffff" stroke="#6366f1" stroke-width="1.4"/>
      <rect x="34" y="10" width="92" height="14" rx="5" fill="#818cf8" stroke="#3730a3" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_suspender',
    name: 'Сарафанная юбка на подтяжках',
    category: 'skirt',
    colors: ['blue', 'white'],
    styles: ['cute', 'casual'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <rect x="44" y="2" width="12" height="24" rx="4" fill="#60a5fa" stroke="#1e40af" stroke-width="3"/>
      <rect x="104" y="2" width="12" height="24" rx="4" fill="#60a5fa" stroke="#1e40af" stroke-width="3"/>
      <path d="M32 22 L128 22 L144 90 Q80 98 16 90 Z" fill="#93c5fd" stroke="#1e40af" stroke-width="4" stroke-linejoin="round"/>
      <rect x="30" y="18" width="100" height="14" rx="4" fill="#3b82f6" stroke="#1e40af" stroke-width="3.5"/>
      <circle cx="50" cy="25" r="3.8" fill="#fef08a" stroke="#854d0e" stroke-width="1.8"/>
      <circle cx="110" cy="25" r="3.8" fill="#fef08a" stroke="#854d0e" stroke-width="1.8"/>
      <path d="M22 82 Q80 90 138 82" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_fairy_petals',
    name: 'Лепестковая юбка феи',
    category: 'skirt',
    colors: ['green', 'pastel'],
    styles: ['cute', 'pastel', 'animal'],
    pos: { top: 57, left: 50, width: 50, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb9" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#bbf7d0"/>
          <stop offset="100%" stop-color="#4ade80"/>
        </linearGradient>
      </defs>
      <path d="M36 18 L52 18 L48 86 Q24 94 12 72 Z" fill="#86efac" stroke="#166534" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M108 18 L124 18 L148 72 Q136 94 112 86 Z" fill="#86efac" stroke="#166534" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M46 18 L78 18 L74 92 Q50 96 36 80 Z" fill="url(#mb9)" stroke="#166534" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M82 18 L114 18 L124 80 Q110 96 86 92 Z" fill="url(#mb9)" stroke="#166534" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M62 18 L98 18 L104 82 Q80 98 56 82 Z" fill="#dcfce7" stroke="#166534" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="34" y="10" width="92" height="14" rx="5" fill="#22c55e" stroke="#14532d" stroke-width="3.5"/>
      <circle cx="80" cy="17" r="4.5" fill="#fef08a" stroke="#14532d" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_pencil_bow',
    name: 'Юбка-карандаш с бантом',
    category: 'skirt',
    colors: ['white', 'pink'],
    styles: ['cute', 'casual', 'pastel'],
    pos: { top: 57, left: 50, width: 44, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb10" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#fce7f3"/>
        </linearGradient>
      </defs>
      <path d="M36 16 L124 16 L118 92 L42 92 Z" fill="url(#mb10)" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>
      <line x1="80" y1="68" x2="80" y2="92" stroke="#9d174d" stroke-width="3" stroke-linecap="round"/>
      <rect x="34" y="10" width="92" height="14" rx="4" fill="#f472b6" stroke="#9d174d" stroke-width="3.5"/>
      <path d="M80 18 L60 8 L64 28 Z M80 18 L100 8 L96 28 Z" fill="#ec4899" stroke="#831843" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M78 22 L70 40 M82 22 L90 40" stroke="#ec4899" stroke-width="4" stroke-linecap="round"/>
      <circle cx="80" cy="18" r="4.5" fill="#fff0f6" stroke="#831843" stroke-width="2"/>
    </svg>`,
  },

  // ================= 10 НОВЫХ БРЮК / ДЖИНС / ШОРТ =================
  {
    id: 'mega_skirt_palazzo',
    name: 'Широкие брюки палаццо',
    category: 'skirt',
    colors: ['pastel', 'white'],
    styles: ['casual', 'pastel', 'cozy'],
    pos: { top: 57, left: 50, width: 48, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <defs>
        <linearGradient id="mb11" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff7ed"/>
          <stop offset="100%" stop-color="#fed7aa"/>
        </linearGradient>
      </defs>
      <path d="M30 14 L130 14 L152 158 L88 158 L80 62 L72 158 L8 158 Z" fill="url(#mb11)" stroke="#9a3412" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 24 L36 154 M108 24 L124 154" fill="none" stroke="#ea580c" stroke-width="2.2" opacity="0.45"/>
      <rect x="28" y="8" width="104" height="14" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="3.5"/>
      <circle cx="80" cy="15" r="3.5" fill="#fff7ed" stroke="#9a3412" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_culottes',
    name: 'Пастельные кюлоты',
    category: 'skirt',
    colors: ['green', 'pastel'],
    styles: ['pastel', 'casual', 'cute'],
    pos: { top: 57, left: 50, width: 48, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <defs>
        <linearGradient id="mb12" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ccfbf1"/>
          <stop offset="100%" stop-color="#5eead4"/>
        </linearGradient>
      </defs>
      <path d="M30 14 L130 14 L148 124 L90 124 L80 62 L70 124 L12 124 Z" fill="url(#mb12)" stroke="#115e59" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 24 L42 120 M108 24 L118 120" fill="none" stroke="#0f766e" stroke-width="2.2" opacity="0.5"/>
      <rect x="28" y="8" width="104" height="14" rx="4" fill="#2dd4bf" stroke="#115e59" stroke-width="3.5"/>
      <path d="M74 15 L62 24 M86 15 L98 24" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_corduroy',
    name: 'Вельветовые брюки',
    category: 'skirt',
    colors: ['red', 'pastel'],
    styles: ['cozy', 'winter', 'casual'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <defs>
        <pattern id="mb13" width="8" height="16" patternUnits="userSpaceOnUse">
          <rect width="8" height="16" fill="#c2596e"/>
          <line x1="4" y1="0" x2="4" y2="16" stroke="#96394c" stroke-width="2"/>
        </pattern>
      </defs>
      <path d="M28 14 L132 14 L140 156 L92 156 L80 62 L68 156 L20 156 Z" fill="url(#mb13)" stroke="#5c1b29" stroke-width="4" stroke-linejoin="round"/>
      <rect x="26" y="8" width="108" height="14" rx="4" fill="#96394c" stroke="#5c1b29" stroke-width="3.5"/>
      <circle cx="80" cy="15" r="3.5" fill="#fde047" stroke="#5c1b29" stroke-width="1.5"/>
      <path d="M32 34 Q48 44 56 24 M128 34 Q112 44 104 24" fill="none" stroke="#ffd6e0" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_joggers',
    name: 'Спортивные джоггеры',
    category: 'skirt',
    colors: ['purple', 'white'],
    styles: ['sporty', 'casual', 'cozy'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <path d="M28 14 L132 14 L144 136 L132 154 L98 154 L92 136 L80 62 L68 136 L62 154 L28 154 L16 136 Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <rect x="26" y="8" width="108" height="16" rx="6" fill="#a78bfa" stroke="#5b21b6" stroke-width="3.5"/>
      <path d="M74 22 L70 42 M86 22 L90 42" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="26" y="142" width="38" height="14" rx="5" fill="#8b5cf6" stroke="#5b21b6" stroke-width="3"/>
      <rect x="96" y="142" width="38" height="14" rx="5" fill="#8b5cf6" stroke="#5b21b6" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_boyfriend_jeans',
    name: 'Джинсы-бойфренды с подворотами',
    category: 'skirt',
    colors: ['blue'],
    styles: ['casual', 'sporty'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <defs>
        <linearGradient id="mb15" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60a5fa"/>
          <stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>
      <path d="M26 14 L134 14 L144 142 L92 142 L80 60 L68 142 L16 142 Z" fill="url(#mb15)" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#2563eb" stroke="#1e3a8a" stroke-width="3.5"/>
      <circle cx="80" cy="15" r="3.5" fill="#fde047" stroke="#854d0e" stroke-width="1.5"/>
      <path d="M80 22 L80 56 M30 34 Q46 44 54 24 M130 34 Q114 44 106 24" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-dasharray="4 3" stroke-linecap="round"/>
      <rect x="14" y="136" width="56" height="20" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3.5"/>
      <rect x="90" y="136" width="56" height="20" rx="4" fill="#dbeafe" stroke="#1e3a8a" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_floral_jeans',
    name: 'Джинсы с вышивкой цветов',
    category: 'skirt',
    colors: ['blue', 'pink', 'pastel'],
    styles: ['cute', 'casual', 'pastel'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <path d="M28 14 L132 14 L142 156 L92 156 L80 60 L68 156 L18 156 Z" fill="#7dd3fc" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
      <rect x="26" y="8" width="108" height="14" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="3.5"/>
      <!-- Цветочек слева -->
      <circle cx="44" cy="76" r="5" fill="#f9a8d4"/><circle cx="52" cy="82" r="5" fill="#f9a8d4"/>
      <circle cx="44" cy="88" r="5" fill="#f9a8d4"/><circle cx="36" cy="82" r="5" fill="#f9a8d4"/>
      <circle cx="44" cy="82" r="4" fill="#fde047"/>
      <!-- Цветочек справа -->
      <circle cx="116" cy="108" r="5" fill="#fbcfe8"/><circle cx="124" cy="114" r="5" fill="#fbcfe8"/>
      <circle cx="116" cy="120" r="5" fill="#fbcfe8"/><circle cx="108" cy="114" r="5" fill="#fbcfe8"/>
      <circle cx="116" cy="114" r="4" fill="#fde047"/>
      <path d="M38 94 Q44 106 50 96 M110 126 Q116 138 122 128" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_bermuda',
    name: 'Шорты-бермуды',
    category: 'skirt',
    colors: ['pastel', 'white'],
    styles: ['casual', 'sporty'],
    pos: { top: 57, left: 50, width: 45, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <path d="M28 12 L132 12 L142 94 L90 94 L80 56 L70 94 L18 94 Z" fill="#fef3c7" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>
      <rect x="26" y="8" width="108" height="14" rx="4" fill="#fcd34d" stroke="#b45309" stroke-width="3.5"/>
      <circle cx="80" cy="15" r="3.5" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
      <path d="M80 22 L80 52 M34 30 L52 44 M126 30 L108 44" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="20" y1="84" x2="68" y2="84" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>
      <line x1="92" y1="84" x2="140" y2="84" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_leather_shorts',
    name: 'Кожаные шорты с ремешком',
    category: 'skirt',
    colors: ['black', 'red'],
    styles: ['gothic', 'casual'],
    pos: { top: 57, left: 50, width: 45, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb18" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3b3248"/>
          <stop offset="100%" stop-color="#17121e"/>
        </linearGradient>
      </defs>
      <path d="M28 14 L132 14 L144 82 L92 84 L80 54 L68 84 L16 82 Z" fill="url(#mb18)" stroke="#09070d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M36 30 L28 70" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.22"/>
      <rect x="26" y="10" width="108" height="14" rx="4" fill="#be123c" stroke="#4c0519" stroke-width="3"/>
      <rect x="72" y="9" width="16" height="16" rx="2.5" fill="#e2e8f0" stroke="#09070d" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_striped_jeans',
    name: 'Джинсы с лампасами',
    category: 'skirt',
    colors: ['blue', 'white', 'red'],
    styles: ['sporty', 'casual'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 170" aria-hidden="true">
      <path d="M28 14 L132 14 L142 156 L92 156 L80 60 L68 156 L18 156 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M30 22 L20 154 M130 22 L140 154" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M30 22 L20 154 M130 22 L140 154" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="26" y="8" width="108" height="14" rx="4" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="3.5"/>
      <circle cx="80" cy="15" r="3.5" fill="#ffffff"/>
    </svg>`,
  },
  {
    id: 'mega_skirt_skort_stars',
    name: 'Юбка-шорты со звёздным принтом',
    category: 'skirt',
    colors: ['purple', 'pink', 'pastel'],
    styles: ['cute', 'pastel', 'sporty'],
    pos: { top: 57, left: 50, width: 46, zIndex: 19 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 105" aria-hidden="true">
      <defs>
        <linearGradient id="mb20" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f0abfc"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <path d="M28 14 L132 14 L144 82 L92 84 L80 64 L68 84 L16 82 Z" fill="#c084fc" stroke="#581c87" stroke-width="4" stroke-linejoin="round"/>
      <path d="M30 14 L132 14 L138 82 L44 74 Z" fill="url(#mb20)" stroke="#581c87" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="68,36 71,43 78,43 72,47 74,54 68,50 62,54 64,47 58,43 65,43" fill="#fef08a"/>
      <polygon points="108,46 111,53 118,53 112,57 114,64 108,60 102,64 104,57 98,53 105,53" fill="#ffffff"/>
      <rect x="28" y="8" width="104" height="14" rx="4" fill="#9333ea" stroke="#581c87" stroke-width="3.5"/>
    </svg>`,
  },

  // ================= 20 ПАР ОБУВИ =================
  {
    id: 'mega_shoes_ballet_ribbons',
    name: 'Балетки с лентами',
    category: 'shoes',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 82, left: 50, width: 45, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <!-- Ленты на щиколотках -->
      <path d="M32 10 L56 26 M56 10 L32 26 M32 24 L56 38 M56 24 L32 38" stroke="#f472b6" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M104 10 L128 26 M128 10 L104 26 M104 24 L128 38 M128 24 L104 38" stroke="#f472b6" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Балетки -->
      <path d="M22 40 Q44 50 66 40 L68 62 Q44 72 20 62 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M94 40 Q116 50 138 40 L140 62 Q116 72 92 62 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="3.8" stroke-linejoin="round"/>
      <circle cx="44" cy="48" r="4" fill="#ff66a3" stroke="#9d174d" stroke-width="1.8"/>
      <circle cx="116" cy="48" r="4" fill="#ff66a3" stroke="#9d174d" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_overknee_boots',
    name: 'Высокие сапоги-ботфорты',
    category: 'shoes',
    colors: ['black'],
    styles: ['gothic', 'winter'],
    pos: { top: 76, left: 50, width: 46, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <defs>
        <linearGradient id="ms2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#3b3248"/>
          <stop offset="50%" stop-color="#181320"/>
          <stop offset="100%" stop-color="#2c2436"/>
        </linearGradient>
      </defs>
      <path d="M26 4 L62 4 L66 56 L22 56 Z" fill="url(#ms2)" stroke="#09070d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M98 4 L134 4 L138 56 L94 56 Z" fill="url(#ms2)" stroke="#09070d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M20 56 L68 56 L70 68 Q44 74 18 68 Z" fill="#110d17" stroke="#09070d" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M92 56 L140 56 L142 68 Q116 74 90 68 Z" fill="#110d17" stroke="#09070d" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="36" y1="12" x2="34" y2="50" stroke="#ffffff" stroke-width="2.5" opacity="0.25" stroke-linecap="round"/>
      <line x1="108" y1="12" x2="106" y2="50" stroke="#ffffff" stroke-width="2.5" opacity="0.25" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_platform_sneakers',
    name: 'Кроссовки на высокой платформе',
    category: 'shoes',
    colors: ['white', 'purple', 'pastel'],
    styles: ['sporty', 'pastel', 'casual'],
    pos: { top: 82, left: 50, width: 47, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M24 16 L64 16 L68 48 L20 48 Z" fill="#ffffff" stroke="#5b21b6" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 16 L136 16 L140 48 L92 48 Z" fill="#ffffff" stroke="#5b21b6" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="16" y="48" width="56" height="20" rx="8" fill="#d8b4fe" stroke="#5b21b6" stroke-width="3.5"/>
      <rect x="88" y="48" width="56" height="20" rx="8" fill="#d8b4fe" stroke="#5b21b6" stroke-width="3.5"/>
      <line x1="34" y1="26" x2="54" y2="26" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
      <line x1="34" y1="36" x2="54" y2="36" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
      <line x1="106" y1="26" x2="126" y2="26" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
      <line x1="106" y1="36" x2="126" y2="36" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_classic_loafers',
    name: 'Классические лоферы',
    category: 'shoes',
    colors: ['black', 'white'],
    styles: ['casual', 'cute'],
    pos: { top: 82, left: 50, width: 45, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <rect x="28" y="8" width="32" height="24" rx="5" fill="#ffffff" stroke="#475569" stroke-width="3"/>
      <rect x="100" y="8" width="32" height="24" rx="5" fill="#ffffff" stroke="#475569" stroke-width="3"/>
      <path d="M22 30 L66 30 L70 60 Q44 68 18 60 Z" fill="#3f2e2b" stroke="#1c1210" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M94 30 L138 30 L142 60 Q116 68 90 60 Z" fill="#3f2e2b" stroke="#1c1210" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="30" y="38" width="28" height="8" rx="3" fill="#fde047" stroke="#713f12" stroke-width="2"/>
      <rect x="102" y="38" width="28" height="8" rx="3" fill="#fde047" stroke="#713f12" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_patent_maryjanes',
    name: 'Лаковые Мэри Джейн',
    category: 'shoes',
    colors: ['red', 'white'],
    styles: ['cute', 'strawberry'],
    pos: { top: 82, left: 50, width: 45, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M22 32 L66 32 L70 62 Q44 72 18 62 Z" fill="#e11d48" stroke="#881337" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M94 32 L138 32 L142 62 Q116 72 90 62 Z" fill="#e11d48" stroke="#881337" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="24" y="28" width="40" height="9" rx="4" fill="#be123c" stroke="#881337" stroke-width="2.5"/>
      <rect x="96" y="28" width="40" height="9" rx="4" fill="#be123c" stroke="#881337" stroke-width="2.5"/>
      <ellipse cx="36" cy="50" rx="8" ry="3.5" fill="#ffffff" opacity="0.55"/>
      <ellipse cx="108" cy="50" rx="8" ry="3.5" fill="#ffffff" opacity="0.55"/>
      <circle cx="56" cy="32" r="3.5" fill="#fde047"/>
      <circle cx="104" cy="32" r="3.5" fill="#fde047"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_star_hightops',
    name: 'Высокие кеды со звёздами',
    category: 'shoes',
    colors: ['blue', 'white'],
    styles: ['sporty', 'casual'],
    pos: { top: 82, left: 50, width: 46, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M24 10 L64 10 L68 56 L20 56 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 10 L136 10 L140 56 L92 56 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="18" y="54" width="52" height="14" rx="6" fill="#ffffff" stroke="#1e3a8a" stroke-width="3.2"/>
      <rect x="90" y="54" width="52" height="14" rx="6" fill="#ffffff" stroke="#1e3a8a" stroke-width="3.2"/>
      <polygon points="44,24 47,31 54,31 48,35 50,42 44,38 38,42 40,35 34,31 41,31" fill="#fef08a"/>
      <polygon points="116,24 119,31 126,31 120,35 122,42 116,38 110,42 112,35 106,31 113,31" fill="#fef08a"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_summer_sandals',
    name: 'Летние босоножки',
    category: 'shoes',
    colors: ['pastel', 'pink'],
    styles: ['cute', 'pastel', 'casual'],
    pos: { top: 82, left: 50, width: 45, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <rect x="20" y="56" width="48" height="12" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3.5"/>
      <rect x="92" y="56" width="48" height="12" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3.5"/>
      <path d="M24 56 Q44 38 64 56 M28 32 L60 32" fill="none" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/>
      <path d="M96 56 Q116 38 136 56 M100 32 L132 32" fill="none" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/>
      <circle cx="44" cy="46" r="5" fill="#fff1f2" stroke="#be123c" stroke-width="2"/>
      <circle cx="116" cy="46" r="5" fill="#fff1f2" stroke="#be123c" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_bow_uggs',
    name: 'Тёплые угги с бантиками',
    category: 'shoes',
    colors: ['pastel', 'white', 'pink'],
    styles: ['cozy', 'winter', 'cute'],
    pos: { top: 82, left: 50, width: 48, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M22 16 L66 16 L70 64 Q44 72 18 64 Z" fill="#f3c6a5" stroke="#854d27" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M94 16 L138 16 L142 64 Q116 72 90 64 Z" fill="#f3c6a5" stroke="#854d27" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="18" y="10" width="52" height="14" rx="7" fill="#fff7ed" stroke="#854d27" stroke-width="3"/>
      <rect x="90" y="10" width="52" height="14" rx="7" fill="#fff7ed" stroke="#854d27" stroke-width="3"/>
      <path d="M44 38 L32 30 L34 46 Z M44 38 L56 30 L54 46 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>
      <path d="M116 38 L104 30 L106 46 Z M116 38 L128 30 L126 46 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_cowboy_boots',
    name: 'Ковбойские сапожки',
    category: 'shoes',
    colors: ['red', 'pastel'],
    styles: ['casual', 'cozy'],
    pos: { top: 82, left: 50, width: 46, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M24 10 Q44 18 64 10 L68 58 Q44 70 20 58 Z" fill="#c2703d" stroke="#5c2d11" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 10 Q116 18 136 10 L140 58 Q116 70 92 58 Z" fill="#c2703d" stroke="#5c2d11" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M30 28 Q44 38 58 28 M30 44 Q44 54 58 44" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M102 28 Q116 38 130 28 M102 44 Q116 54 130 44" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="20" y="60" width="48" height="10" rx="4" fill="#451a03"/>
      <rect x="92" y="60" width="48" height="10" rx="4" fill="#451a03"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_goth_combat',
    name: 'Готические берцы',
    category: 'shoes',
    colors: ['black', 'purple'],
    styles: ['gothic'],
    pos: { top: 82, left: 50, width: 47, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M24 8 L64 8 L68 54 L20 54 Z" fill="#1f1926" stroke="#09070d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 8 L136 8 L140 54 L92 54 Z" fill="#1f1926" stroke="#09070d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M18 54 L70 54 L70 68 L62 64 L54 68 L44 64 L34 68 L26 64 L18 68 Z" fill="#0f0c14" stroke="#09070d" stroke-width="3"/>
      <path d="M90 54 L142 54 L142 68 L134 64 L126 68 L116 64 L106 68 L98 64 L90 68 Z" fill="#0f0c14" stroke="#09070d" stroke-width="3"/>
      <path d="M34 18 L54 26 M54 18 L34 26 M34 32 L54 40 M54 32 L34 40" stroke="#c084fc" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M106 18 L126 26 M126 18 L106 26 M106 32 L126 40 M126 32 L106 40" stroke="#c084fc" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_roller_skates',
    name: 'Роликовые коньки',
    category: 'shoes',
    colors: ['pink', 'blue', 'pastel'],
    styles: ['sporty', 'cute', 'pastel'],
    pos: { top: 82, left: 50, width: 47, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M24 10 L64 10 L68 50 L20 50 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 10 L136 10 L140 50 L92 50 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="20" y="50" width="48" height="6" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
      <rect x="92" y="50" width="48" height="6" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
      <!-- Колёсики -->
      <circle cx="30" cy="64" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2.8"/><circle cx="30" cy="64" r="2.5" fill="#fef08a"/>
      <circle cx="58" cy="64" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2.8"/><circle cx="58" cy="64" r="2.5" fill="#fef08a"/>
      <circle cx="102" cy="64" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2.8"/><circle cx="102" cy="64" r="2.5" fill="#fef08a"/>
      <circle cx="130" cy="64" r="8" fill="#38bdf8" stroke="#0369a1" stroke-width="2.8"/><circle cx="130" cy="64" r="2.5" fill="#fef08a"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_ballet_pointe',
    name: 'Балетные пуанты',
    category: 'shoes',
    colors: ['pastel', 'pink', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 82, left: 50, width: 44, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M30 8 L58 22 M58 8 L30 22 M30 20 L58 34 M58 20 L30 34" stroke="#f9a8d4" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M102 8 L130 22 M130 8 L102 22 M102 20 L130 34 M130 20 L102 34" stroke="#f9a8d4" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M26 36 Q44 46 62 36 L58 68 L30 68 Z" fill="#ffe4ef" stroke="#be185d" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M98 36 Q116 46 134 36 L130 68 L102 68 Z" fill="#ffe4ef" stroke="#be185d" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="30" y="62" width="28" height="8" rx="3" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2"/>
      <rect x="102" y="62" width="28" height="8" rx="3" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_crystal_slippers',
    name: 'Хрустальные туфельки',
    category: 'shoes',
    colors: ['blue', 'white', 'pastel'],
    styles: ['pastel', 'cute', 'winter'],
    pos: { top: 82, left: 50, width: 45, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <defs>
        <linearGradient id="ms13" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="50%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      <path d="M22 32 Q44 44 66 32 L68 62 Q44 72 20 62 Z" fill="url(#ms13)" stroke="#0284c7" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M94 32 Q116 44 138 32 L140 62 Q116 72 92 62 Z" fill="url(#ms13)" stroke="#0284c7" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="44,44 49,52 44,60 39,52" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
      <polygon points="116,44 121,52 116,60 111,52" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_frog_rainboots',
    name: 'Резиновые сапожки-лягушки',
    category: 'shoes',
    colors: ['green', 'pastel'],
    styles: ['animal', 'cute', 'casual'],
    pos: { top: 82, left: 50, width: 46, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M24 14 L64 14 L68 62 Q44 70 20 62 Z" fill="#4ade80" stroke="#166534" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 14 L136 14 L140 62 Q116 70 92 62 Z" fill="#4ade80" stroke="#166534" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Глазки лягушки -->
      <circle cx="34" cy="40" r="6" fill="#ffffff" stroke="#166534" stroke-width="2.2"/><circle cx="34" cy="40" r="2.5" fill="#14532d"/>
      <circle cx="54" cy="40" r="6" fill="#ffffff" stroke="#166534" stroke-width="2.2"/><circle cx="54" cy="40" r="2.5" fill="#14532d"/>
      <path d="M38 52 Q44 58 50 52" fill="none" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="106" cy="40" r="6" fill="#ffffff" stroke="#166534" stroke-width="2.2"/><circle cx="106" cy="40" r="2.5" fill="#14532d"/>
      <circle cx="126" cy="40" r="6" fill="#ffffff" stroke="#166534" stroke-width="2.2"/><circle cx="126" cy="40" r="2.5" fill="#14532d"/>
      <path d="M110 52 Q116 58 122 52" fill="none" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_heart_mules',
    name: 'Мюли с сердечками',
    category: 'shoes',
    colors: ['pink', 'red'],
    styles: ['cute', 'pastel'],
    pos: { top: 82, left: 50, width: 45, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M22 36 Q44 26 66 36 L68 62 Q44 72 20 62 Z" fill="#fda4af" stroke="#9f1239" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M94 36 Q116 26 138 36 L140 62 Q116 72 92 62 Z" fill="#fda4af" stroke="#9f1239" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M44 46 C40 40 32 43 35 50 C38 56 44 60 44 60 C44 60 50 56 53 50 C56 43 48 40 44 46 Z" fill="#e11d48" stroke="#881337" stroke-width="2"/>
      <path d="M116 46 C112 40 104 43 107 50 C110 56 116 60 116 60 C116 60 122 56 125 50 C128 43 120 40 116 46 Z" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_checker_slipons',
    name: 'Слипоны в шашечку',
    category: 'shoes',
    colors: ['black', 'white'],
    styles: ['casual', 'sporty'],
    pos: { top: 82, left: 50, width: 46, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <defs>
        <pattern id="ms16" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#ffffff"/>
          <rect width="8" height="8" fill="#18181b"/>
          <rect x="8" y="8" width="8" height="8" fill="#18181b"/>
        </pattern>
      </defs>
      <path d="M22 28 L66 28 L68 56 L20 56 Z" fill="url(#ms16)" stroke="#18181b" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M94 28 L138 28 L140 56 L92 56 Z" fill="url(#ms16)" stroke="#18181b" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="18" y="54" width="52" height="14" rx="6" fill="#ffffff" stroke="#18181b" stroke-width="3.2"/>
      <rect x="90" y="54" width="52" height="14" rx="6" fill="#ffffff" stroke="#18181b" stroke-width="3.2"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_bunny_slippers',
    name: 'Пушистые тапочки-зайчики',
    category: 'shoes',
    colors: ['white', 'pink', 'pastel'],
    styles: ['animal', 'cozy', 'cute'],
    pos: { top: 82, left: 50, width: 48, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <!-- Ушки зайки -->
      <ellipse cx="34" cy="22" rx="7" ry="16" fill="#ffffff" stroke="#9d174d" stroke-width="3"/>
      <ellipse cx="54" cy="22" rx="7" ry="16" fill="#ffffff" stroke="#9d174d" stroke-width="3"/>
      <ellipse cx="34" cy="22" rx="3.5" ry="10" fill="#fbcfe8"/>
      <ellipse cx="54" cy="22" rx="3.5" ry="10" fill="#fbcfe8"/>
      <ellipse cx="106" cy="22" rx="7" ry="16" fill="#ffffff" stroke="#9d174d" stroke-width="3"/>
      <ellipse cx="126" cy="22" rx="7" ry="16" fill="#ffffff" stroke="#9d174d" stroke-width="3"/>
      <ellipse cx="106" cy="22" rx="3.5" ry="10" fill="#fbcfe8"/>
      <ellipse cx="126" cy="22" rx="3.5" ry="10" fill="#fbcfe8"/>
      <!-- Пушистая основа -->
      <rect x="18" y="34" width="52" height="34" rx="16" fill="#ffffff" stroke="#9d174d" stroke-width="3.5"/>
      <rect x="90" y="34" width="52" height="34" rx="16" fill="#ffffff" stroke="#9d174d" stroke-width="3.5"/>
      <circle cx="36" cy="48" r="2.5" fill="#1f2937"/><circle cx="52" cy="48" r="2.5" fill="#1f2937"/>
      <circle cx="44" cy="53" r="3" fill="#f472b6"/>
      <circle cx="108" cy="48" r="2.5" fill="#1f2937"/><circle cx="124" cy="48" r="2.5" fill="#1f2937"/>
      <circle cx="116" cy="53" r="3" fill="#f472b6"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_gladiator_sandals',
    name: 'Сандалии-гладиаторы',
    category: 'shoes',
    colors: ['pastel', 'white'],
    styles: ['casual', 'cute'],
    pos: { top: 82, left: 50, width: 45, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <rect x="20" y="58" width="48" height="10" rx="5" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <rect x="92" y="58" width="48" height="10" rx="5" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <path d="M28 14 L60 14 M26 26 L62 26 M24 38 L64 38 M22 50 L66 50 M44 14 L44 58" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M100 14 L132 14 M98 26 L134 26 M96 38 L136 38 M94 50 L138 50 M116 14 L116 58" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_patent_oxfords',
    name: 'Лаковые оксфорды',
    category: 'shoes',
    colors: ['black', 'white'],
    styles: ['gothic', 'casual'],
    pos: { top: 82, left: 50, width: 46, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <path d="M22 26 L66 26 L70 58 Q44 68 18 58 Z" fill="#18181b" stroke="#09090b" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M94 26 L138 26 L142 58 Q116 68 90 58 Z" fill="#18181b" stroke="#09090b" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M22 46 Q44 38 66 46 L68 58 Q44 66 20 58 Z" fill="#ffffff" stroke="#18181b" stroke-width="2.5"/>
      <path d="M94 46 Q116 38 138 46 L140 58 Q116 66 92 58 Z" fill="#ffffff" stroke="#18181b" stroke-width="2.5"/>
      <line x1="36" y1="32" x2="52" y2="32" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="36" y1="38" x2="52" y2="38" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="108" y1="32" x2="124" y2="32" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="108" y1="38" x2="124" y2="38" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_shoes_unicorn_boots',
    name: 'Радужные сапожки-единороги',
    category: 'shoes',
    colors: ['rainbow', 'pastel', 'pink'],
    styles: ['cute', 'pastel', 'animal'],
    pos: { top: 82, left: 50, width: 47, zIndex: 22 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 76" aria-hidden="true">
      <defs>
        <linearGradient id="ms20" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f9a8d4"/>
          <stop offset="35%" stop-color="#fef08a"/>
          <stop offset="70%" stop-color="#86efac"/>
          <stop offset="100%" stop-color="#93c5fd"/>
        </linearGradient>
      </defs>
      <path d="M24 14 L64 14 L68 62 Q44 70 20 62 Z" fill="url(#ms20)" stroke="#7e22ce" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 14 L136 14 L140 62 Q116 70 92 62 Z" fill="url(#ms20)" stroke="#7e22ce" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Золотые рожки единорога -->
      <polygon points="44,2 38,18 50,18" fill="#fde047" stroke="#a16207" stroke-width="2"/>
      <polygon points="116,2 110,18 122,18" fill="#fde047" stroke="#a16207" stroke-width="2"/>
      <path d="M18 34 L8 26 L12 44 Z M142 34 L152 26 L148 44 Z" fill="#ffffff" stroke="#7e22ce" stroke-width="2.5"/>
    </svg>`,
  },
];
