// 10 джинсовых шорт и 10 пар джинс (20 векторных SVG-предметов по стандартам svg-skill)
// Все предметы относятся к слоту низа (category: 'skirt', zIndex: 19), чтобы сочетаться с кофтами и обувью.

const SHORTS_POS = { top: 57, left: 50, width: 44, zIndex: 19 };
const JEANS_POS = { top: 57, left: 50, width: 44, zIndex: 19 };

export const DENIM_WARDROBE_ITEMS = [
  // ================= 10 ДЖИНСОВЫХ ШОРТ =================
  {
    id: 'shorts_classic_blue',
    name: 'Классические голубые шорты',
    category: 'skirt',
    colors: ['blue'],
    styles: ['casual', 'sporty'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 76 L92 78 L80 54 L68 78 L16 76 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#3b82f6" stroke="#1e40af" stroke-width="3.5"/>
      <circle cx="80" cy="17" r="3.5" fill="#fde047" stroke="#854d0e" stroke-width="1.5"/>
      <path d="M80 24 L80 52 M30 34 Q46 44 54 26 M130 34 Q114 44 106 26" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round"/>
      <!-- Отвороты -->
      <path d="M16 68 L68 70 L66 80 L18 78 Z M92 70 L144 68 L142 78 L94 80 Z" fill="#93c5fd" stroke="#1e40af" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'shorts_ripped_light',
    name: 'Рваные джинсовые шорты',
    category: 'skirt',
    colors: ['blue', 'white'],
    styles: ['casual', 'sporty'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L142 76 L92 78 L80 52 L68 78 L18 76 Z" fill="#93c5fd" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#60a5fa" stroke="#2563eb" stroke-width="3.5"/>
      <circle cx="80" cy="17" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
      <!-- Рваные прорези -->
      <rect x="30" y="42" width="26" height="8" rx="4" fill="#fff5f2" stroke="#2563eb" stroke-width="2"/>
      <line x1="34" y1="46" x2="52" y2="46" stroke="#dbeafe" stroke-width="2"/>
      <rect x="104" y="48" width="24" height="8" rx="4" fill="#fff5f2" stroke="#2563eb" stroke-width="2"/>
      <line x1="108" y1="52" x2="124" y2="52" stroke="#dbeafe" stroke-width="2"/>
      <!-- Бахрома -->
      <path d="M20 76 L24 84 L30 77 L36 84 L44 77 L50 84 L58 77 L66 84 M94 84 L102 77 L110 84 L118 77 L126 84 L134 77 L140 84" fill="none" stroke="#dbeafe" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'shorts_pink_hearts',
    name: 'Розовые шорты с сердечками',
    category: 'skirt',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 78 L92 80 L80 54 L68 80 L16 78 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#f472b6" stroke="#9d174d" stroke-width="3.5"/>
      <circle cx="80" cy="17" r="3.5" fill="#ffffff" stroke="#9d174d" stroke-width="1.5"/>
      <!-- Сердечки-кармашки -->
      <path d="M44 40 C40 34 30 37 33 45 C36 52 44 57 44 57 C44 57 52 52 55 45 C58 37 48 34 44 40 Z" fill="#fff0f6" stroke="#be185d" stroke-width="2.5"/>
      <path d="M116 40 C112 34 102 37 105 45 C108 52 116 57 116 57 C116 57 124 52 127 45 C130 37 120 34 116 40 Z" fill="#fff0f6" stroke="#be185d" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'shorts_black_chain',
    name: 'Чёрные гот-шорты с цепочкой',
    category: 'skirt',
    colors: ['black'],
    styles: ['gothic'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 78 L92 80 L80 54 L68 80 L16 78 Z" fill="#272030" stroke="#0f0a14" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#18121f" stroke="#0f0a14" stroke-width="3.5"/>
      <!-- Заклёпки на поясе -->
      <circle cx="44" cy="17" r="2.8" fill="#cbd5e1"/><circle cx="62" cy="17" r="2.8" fill="#cbd5e1"/>
      <circle cx="98" cy="17" r="2.8" fill="#cbd5e1"/><circle cx="116" cy="17" r="2.8" fill="#cbd5e1"/>
      <rect x="74" y="11" width="12" height="12" rx="2" fill="#e2e8f0" stroke="#0f0a14" stroke-width="2"/>
      <!-- Серебряная цепь -->
      <path d="M98 24 Q118 58 136 32" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-dasharray="6 4" stroke-linecap="round"/>
      <path d="M98 24 Q116 44 134 26" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'shorts_strawberry_denim',
    name: 'Шорты с клубничками',
    category: 'skirt',
    colors: ['blue', 'red'],
    styles: ['strawberry', 'cute', 'casual'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 78 L92 80 L80 54 L68 80 L16 78 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3.5"/>
      <!-- Вышитые клубнички -->
      <path d="M44 40 C36 40 34 52 44 60 C54 52 52 40 44 40 Z" fill="#ff3b5c" stroke="#881337" stroke-width="2.2"/>
      <path d="M38 40 Q44 34 50 40 Z" fill="#22c55e"/>
      <path d="M116 40 C108 40 106 52 116 60 C126 52 124 40 116 40 Z" fill="#ff3b5c" stroke="#881337" stroke-width="2.2"/>
      <path d="M110 40 Q116 34 122 40 Z" fill="#22c55e"/>
    </svg>`,
  },
  {
    id: 'shorts_white_bow',
    name: 'Белые шорты с бантиком',
    category: 'skirt',
    colors: ['white', 'pastel', 'pink'],
    styles: ['pastel', 'cute'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 78 L92 80 L80 54 L68 80 L16 78 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#ffe4ef" stroke="#be185d" stroke-width="3"/>
      <path d="M80 17 L64 8 L66 26 Z M80 17 L96 8 L94 26 Z" fill="#ff7aa8" stroke="#9d174d" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="80" cy="17" r="4.5" fill="#ffffff" stroke="#9d174d" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'shorts_lavender_stars',
    name: 'Лавандовые шорты со звёздами',
    category: 'skirt',
    colors: ['purple', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 78 L92 80 L80 54 L68 80 L16 78 Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#a78bfa" stroke="#5b21b6" stroke-width="3.5"/>
      <polygon points="44,36 47,44 56,44 49,49 51,58 44,53 37,58 39,49 32,44 41,44" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/>
      <polygon points="116,38 119,46 128,46 121,51 123,60 116,55 109,60 111,51 104,46 113,46" fill="#fef08a" stroke="#a16207" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: 'shorts_indigo_belt',
    name: 'Тёмно-синие шорты с ремнём',
    category: 'skirt',
    colors: ['blue'],
    styles: ['casual', 'sporty'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 78 L92 80 L80 54 L68 80 L16 78 Z" fill="#3152a8" stroke="#172554" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#facc15" stroke="#854d0e" stroke-width="3.5"/>
      <rect x="73" y="8" width="14" height="18" rx="3" fill="#ffffff" stroke="#854d0e" stroke-width="3"/>
      <path d="M80 26 L80 52 M30 34 Q46 44 54 26 M130 34 Q114 44 106 26" fill="none" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'shorts_mint_daisy',
    name: 'Мятные шорты с ромашками',
    category: 'skirt',
    colors: ['green', 'pastel', 'white'],
    styles: ['pastel', 'cute'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <path d="M26 12 L134 12 L144 78 L92 80 L80 54 L68 80 L16 78 Z" fill="#86efac" stroke="#166534" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#4ade80" stroke="#166534" stroke-width="3.5"/>
      <!-- Ромашки -->
      <circle cx="44" cy="48" r="10" fill="#ffffff" stroke="#166534" stroke-width="2"/>
      <circle cx="44" cy="48" r="4.5" fill="#fde047"/>
      <circle cx="116" cy="48" r="10" fill="#ffffff" stroke="#166534" stroke-width="2"/>
      <circle cx="116" cy="48" r="4.5" fill="#fde047"/>
    </svg>`,
  },
  {
    id: 'shorts_patchwork',
    name: 'Шорты пэчворк двухцветные',
    category: 'skirt',
    colors: ['blue'],
    styles: ['casual', 'sporty'],
    pos: { ...SHORTS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 95" aria-hidden="true">
      <!-- Левая половинка светлая, правая тёмная -->
      <path d="M26 12 L80 12 L80 54 L68 80 L16 78 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M80 12 L134 12 L144 78 L92 80 L80 54 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="10" width="112" height="14" rx="4" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="3.5"/>
      <rect x="30" y="42" width="24" height="22" rx="4" fill="#3b82f6" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="106" y="42" width="24" height="22" rx="4" fill="#93c5fd" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 3"/>
    </svg>`,
  },

  // ================= 10 ПАР ДЖИНС =================
  {
    id: 'jeans_classic_straight',
    name: 'Классические прямые джинсы',
    category: 'skirt',
    colors: ['blue'],
    styles: ['casual'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <path d="M26 10 L134 10 L142 146 L94 146 L80 58 L66 146 L18 146 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#2563eb" stroke="#1e3a8a" stroke-width="3.5"/>
      <circle cx="80" cy="15" r="3.5" fill="#fde047"/>
      <path d="M80 22 L80 54 M30 34 Q46 44 54 24 M130 34 Q114 44 106 24" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round"/>
      <rect x="18" y="134" width="48" height="12" rx="2" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/>
      <rect x="94" y="134" width="48" height="12" rx="2" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'jeans_baggy_light',
    name: 'Светлые широкие джинсы багги',
    category: 'skirt',
    colors: ['blue', 'pastel'],
    styles: ['sporty', 'casual', 'pastel'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <defs>
        <linearGradient id="baggyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#7dd3fc"/>
        </linearGradient>
      </defs>
      <path d="M26 10 L134 10 L150 146 L90 146 L80 58 L70 146 L10 146 Z" fill="url(#baggyGrad)" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#38bdf8" stroke="#0369a1" stroke-width="3.5"/>
      <path d="M80 22 L80 54 M32 94 L56 96 M104 96 L128 94" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    </svg>`,
  },
  {
    id: 'jeans_ripped_knees',
    name: 'Рваные джинсы на коленях',
    category: 'skirt',
    colors: ['blue'],
    styles: ['casual', 'sporty'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <path d="M26 10 L134 10 L140 146 L94 146 L80 58 L66 146 L20 146 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3.5"/>
      <!-- Прорези на коленях -->
      <rect x="29" y="84" width="30" height="12" rx="5" fill="#fff5f2" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="33" y1="90" x2="55" y2="90" stroke="#dbeafe" stroke-width="2.5"/>
      <rect x="101" y="84" width="30" height="12" rx="5" fill="#fff5f2" stroke="#1d4ed8" stroke-width="2.2"/>
      <line x1="105" y1="90" x2="127" y2="90" stroke="#dbeafe" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'jeans_black_goth_chain',
    name: 'Чёрные джинсы с цепью',
    category: 'skirt',
    colors: ['black'],
    styles: ['gothic'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <path d="M26 10 L134 10 L142 146 L94 146 L80 58 L66 146 L18 146 Z" fill="#272030" stroke="#0f0a14" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#140f1c" stroke="#0f0a14" stroke-width="3.5"/>
      <rect x="74" y="9" width="12" height="12" rx="2" fill="#e2e8f0"/>
      <!-- Цепь -->
      <path d="M98 22 Q118 60 136 30" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-dasharray="6 4" stroke-linecap="round"/>
      <!-- Кресты на коленях -->
      <path d="M44 82 L44 98 M37 88 L51 88 M116 82 L116 98 M109 88 L123 88" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'jeans_pink_hearts',
    name: 'Розовые джинсы с сердечками',
    category: 'skirt',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <path d="M26 10 L134 10 L144 146 L94 146 L80 58 L66 146 L16 146 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#f472b6" stroke="#9d174d" stroke-width="3.5"/>
      <!-- Сердечки на штанинах -->
      <path d="M44 76 C40 70 31 73 34 81 C37 88 44 93 44 93 C44 93 51 88 54 81 C57 73 48 70 44 76 Z" fill="#ffffff" stroke="#be185d" stroke-width="2.2"/>
      <path d="M116 98 C112 92 103 95 106 103 C109 110 116 115 116 115 C116 115 123 110 126 103 C129 95 120 92 116 98 Z" fill="#ffffff" stroke="#be185d" stroke-width="2.2"/>
    </svg>`,
  },
  {
    id: 'jeans_flare_stars',
    name: 'Джинсы клёш со звёздочками',
    category: 'skirt',
    colors: ['blue', 'purple'],
    styles: ['cute', 'casual'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <!-- Расклешённый силуэт -->
      <path d="M28 10 L132 10 L130 80 L152 146 L88 146 L80 58 L72 146 L8 146 L30 80 Z" fill="#4f46e5" stroke="#1e1b4b" stroke-width="4" stroke-linejoin="round"/>
      <rect x="26" y="8" width="108" height="14" rx="4" fill="#4338ca" stroke="#1e1b4b" stroke-width="3.5"/>
      <polygon points="36,112 39,120 48,120 41,125 43,134 36,129 29,134 31,125 24,120 33,120" fill="#fde047" stroke="#854d0e" stroke-width="1.8"/>
      <polygon points="124,112 127,120 136,120 129,125 131,134 124,129 117,134 119,125 112,120 121,120" fill="#fde047" stroke="#854d0e" stroke-width="1.8"/>
    </svg>`,
  },
  {
    id: 'jeans_white_pink_belt',
    name: 'Белые джинсы с розовым ремнём',
    category: 'skirt',
    colors: ['white', 'pink', 'pastel'],
    styles: ['pastel', 'cute', 'casual'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <path d="M26 10 L134 10 L142 146 L94 146 L80 58 L66 146 L18 146 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#ff7aa8" stroke="#9d174d" stroke-width="3"/>
      <path d="M80 12 C77 8 71 10 73 16 C75 20 80 23 80 23 C80 23 85 20 87 16 C89 10 83 8 80 12 Z" fill="#fde047" stroke="#9d174d" stroke-width="2"/>
      <path d="M80 24 L80 54 M32 34 Q46 42 54 24 M128 34 Q114 42 106 24" fill="none" stroke="#fbcfe8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'jeans_cat_patches',
    name: 'Джинсы с заплатками-котиками',
    category: 'skirt',
    colors: ['blue', 'pink'],
    styles: ['animal', 'cute', 'casual'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <path d="M26 10 L134 10 L142 146 L94 146 L80 58 L66 146 L18 146 Z" fill="#60a5fa" stroke="#1e40af" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#3b82f6" stroke="#1e40af" stroke-width="3.5"/>
      <!-- Котик слева -->
      <path d="M32 76 L35 66 L42 74 L48 74 L55 66 L58 76 Q60 94 45 94 Q30 94 32 76 Z" fill="#fff5f9" stroke="#9d174d" stroke-width="2.2"/>
      <circle cx="40" cy="82" r="2" fill="#4a3142"/><circle cx="50" cy="82" r="2" fill="#4a3142"/>
      <circle cx="45" cy="86" r="2" fill="#ff7aa8"/>
      <!-- Котик справа -->
      <path d="M102 76 L105 66 L112 74 L118 74 L125 66 L128 76 Q130 94 115 94 Q100 94 102 76 Z" fill="#fff5f9" stroke="#9d174d" stroke-width="2.2"/>
      <circle cx="110" cy="82" r="2" fill="#4a3142"/><circle cx="120" cy="82" r="2" fill="#4a3142"/>
      <circle cx="115" cy="86" r="2" fill="#ff7aa8"/>
    </svg>`,
  },
  {
    id: 'jeans_cargo_pockets',
    name: 'Джинсы карго с карманами',
    category: 'skirt',
    colors: ['blue', 'black'],
    styles: ['sporty', 'casual'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <path d="M26 10 L134 10 L146 146 L92 146 L80 58 L68 146 L14 146 Z" fill="#64748b" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#475569" stroke="#1e293b" stroke-width="3.5"/>
      <!-- Объёмные боковые карманы карго -->
      <rect x="16" y="64" width="24" height="32" rx="5" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
      <line x1="16" y1="74" x2="40" y2="74" stroke="#1e293b" stroke-width="3"/>
      <rect x="120" y="64" width="24" height="32" rx="5" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
      <line x1="120" y1="74" x2="144" y2="74" stroke="#1e293b" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'jeans_rainbow_pastel',
    name: 'Радужные пастельные джинсы',
    category: 'skirt',
    colors: ['rainbow', 'pastel', 'pink', 'blue'],
    styles: ['pastel', 'cute'],
    pos: { ...JEANS_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 155" aria-hidden="true">
      <defs>
        <linearGradient id="rainbowDenimGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="35%" stop-color="#fef08a"/>
          <stop offset="70%" stop-color="#bbf7d0"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>
      <path d="M26 10 L134 10 L144 146 L94 146 L80 58 L66 146 L16 146 Z" fill="url(#rainbowDenimGrad)" stroke="#7c3aed" stroke-width="4" stroke-linejoin="round"/>
      <rect x="24" y="8" width="112" height="14" rx="4" fill="#f9a8d4" stroke="#7c3aed" stroke-width="3.5"/>
      <circle cx="80" cy="15" r="3.5" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
      <rect x="16" y="134" width="50" height="12" rx="2" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
      <rect x="94" y="134" width="50" height="12" rx="2" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
    </svg>`,
  },
];
