// Дополнительный гардероб (Этап 4):
// +13 кофт, +15 юбок, +10 аксессуаров, +10 предметов в руки

export const EXTRA_WARDROBE_ITEMS = [
  // ================= +13 НОВЫХ КОФТ =================
  {
    id: 'top_strawberry_cardigan',
    name: 'Клубничный кардиган',
    category: 'top',
    colors: ['pink', 'red'],
    styles: ['strawberry', 'cute', 'cozy'],
    pos: { top: 41, left: 50, width: 56, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 14 L134 14 L162 76 L136 84 L126 56 L128 102 L52 102 L54 56 L44 84 L18 76 Z" fill="#ffc4da" stroke="#a64368" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 14 L90 48 L108 14 Z" fill="#ffffff" stroke="#a64368" stroke-width="3"/>
      <line x1="90" y1="48" x2="90" y2="102" stroke="#a64368" stroke-width="3.5"/>
      <circle cx="90" cy="64" r="4" fill="#ff4769"/><circle cx="90" cy="84" r="4" fill="#ff4769"/>
      <circle cx="68" cy="74" r="6" fill="#ff4769"/><circle cx="112" cy="74" r="6" fill="#ff4769"/>
      <path d="M64 68 L72 68 L68 72 Z M108 68 L116 68 L112 72 Z" fill="#63d184"/>
    </svg>`,
  },
  {
    id: 'top_goth_corset',
    name: 'Готический корсет со шнуровкой',
    category: 'top',
    colors: ['black', 'purple'],
    styles: ['gothic'],
    pos: { top: 41, left: 50, width: 52, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <circle cx="42" cy="36" r="18" fill="#2b2436" stroke="#100c17" stroke-width="4"/>
      <circle cx="138" cy="36" r="18" fill="#2b2436" stroke="#100c17" stroke-width="4"/>
      <path d="M52 24 L128 24 L120 102 L60 102 Z" fill="#2b2436" stroke="#100c17" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 38 L104 52 M104 38 L76 52 M76 60 L104 74 M104 60 L76 74 M76 82 L104 94 M104 82 L76 94" stroke="#d8c4ff" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'top_sailor_blue',
    name: 'Голубая матросская блузка',
    category: 'top',
    colors: ['blue', 'white'],
    styles: ['cute', 'casual', 'pastel'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 L134 16 L160 66 L134 74 L124 56 L126 100 L54 100 L56 56 L46 74 L20 66 Z" fill="#ffffff" stroke="#457d9e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 16 L90 54 L128 16 Z" fill="#8ad4ff" stroke="#457d9e" stroke-width="3.5"/>
      <path d="M90 54 L72 44 L76 66 Z M90 54 L108 44 L104 66 Z" fill="#ff5478" stroke="#8a2038" stroke-width="2.5"/>
      <circle cx="90" cy="54" r="5" fill="#ff5478"/>
    </svg>`,
  },
  {
    id: 'top_frog_sweater',
    name: 'Мятный свитер с лягушонком',
    category: 'top',
    colors: ['green', 'pastel'],
    styles: ['animal', 'cozy', 'cute'],
    pos: { top: 41, left: 50, width: 56, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 L134 16 L162 82 L138 88 L126 58 L128 102 L52 102 L54 58 L42 88 L18 82 Z" fill="#a8f0c0" stroke="#3b7d53" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="78" cy="48" r="8" fill="#7be098" stroke="#3b7d53" stroke-width="2.5"/>
      <circle cx="102" cy="48" r="8" fill="#7be098" stroke="#3b7d53" stroke-width="2.5"/>
      <ellipse cx="90" cy="64" rx="22" ry="14" fill="#7be098" stroke="#3b7d53" stroke-width="2.5"/>
      <circle cx="78" cy="48" r="2.5" fill="#21422c"/><circle cx="102" cy="48" r="2.5" fill="#21422c"/>
      <path d="M82 66 Q90 72 98 66" fill="none" stroke="#21422c" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'top_rock_stripes',
    name: 'Полосатый рок-лонгслив',
    category: 'top',
    colors: ['black', 'red'],
    styles: ['gothic', 'casual'],
    pos: { top: 41, left: 50, width: 56, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="topRockSt" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="8" fill="#241e26"/>
          <rect y="8" width="16" height="8" fill="#d62b4b"/>
        </pattern>
      </defs>
      <path d="M46 16 L134 16 L162 84 L138 90 L126 58 L128 102 L52 102 L54 58 L42 90 L18 84 Z" fill="url(#topRockSt)" stroke="#120b14" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'top_angel_lace',
    name: 'Белая кружевная блузка ангела',
    category: 'top',
    colors: ['white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <circle cx="42" cy="40" r="20" fill="#ffffff" stroke="#8ea8bf" stroke-width="3.5"/>
      <circle cx="138" cy="40" r="20" fill="#ffffff" stroke="#8ea8bf" stroke-width="3.5"/>
      <path d="M52 20 L128 20 L124 100 Q90 110 56 100 Z" fill="#ffffff" stroke="#8ea8bf" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 20 Q90 42 112 20" fill="#e6f5ff" stroke="#8ea8bf" stroke-width="3"/>
      <circle cx="90" cy="48" r="5" fill="#a8e0ff" stroke="#538bb5" stroke-width="2"/>
      <circle cx="90" cy="68" r="4" fill="#a8e0ff"/><circle cx="90" cy="86" r="4" fill="#a8e0ff"/>
    </svg>`,
  },
  {
    id: 'top_sport_jacket',
    name: 'Красная спортивная олимпийка',
    category: 'top',
    colors: ['red', 'white'],
    styles: ['sporty', 'casual'],
    pos: { top: 41, left: 50, width: 56, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 L134 16 L162 84 L138 90 L126 58 L128 102 L52 102 L54 58 L42 90 L18 84 Z" fill="#e63956" stroke="#851c2e" stroke-width="4" stroke-linejoin="round"/>
      <line x1="90" y1="16" x2="90" y2="102" stroke="#ffffff" stroke-width="4"/>
      <line x1="48" y1="24" x2="26" y2="82" stroke="#ffffff" stroke-width="4"/>
      <line x1="132" y1="24" x2="154" y2="82" stroke="#ffffff" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'top_rainbow_crop',
    name: 'Радужный пастельный свитер',
    category: 'top',
    colors: ['rainbow', 'pastel', 'pink', 'blue'],
    styles: ['pastel', 'cute', 'cozy'],
    pos: { top: 41, left: 50, width: 56, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rbwTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffb8dc"/>
          <stop offset="33%" stop-color="#fff2a6"/>
          <stop offset="66%" stop-color="#b4f5d4"/>
          <stop offset="100%" stop-color="#b8e4ff"/>
        </linearGradient>
      </defs>
      <path d="M46 16 L134 16 L162 82 L138 88 L126 58 L128 98 L52 98 L54 58 L42 88 L18 82 Z" fill="url(#rbwTop)" stroke="#7d6aa3" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'top_fairy_purple',
    name: 'Фиолетовая блузка феи',
    category: 'top',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel', 'gothic'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <circle cx="42" cy="40" r="19" fill="#c7a3ff" stroke="#533385" stroke-width="3.5"/>
      <circle cx="138" cy="40" r="19" fill="#c7a3ff" stroke="#533385" stroke-width="3.5"/>
      <path d="M52 20 L128 20 L122 100 L58 100 Z" fill="#b388f5" stroke="#533385" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="90,42 94,52 104,52 96,58 99,68 90,62 81,68 84,58 76,52 86,52" fill="#fff29c" stroke="#533385" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'top_bear_cardigan',
    name: 'Уютный кардиган с мишкой',
    category: 'top',
    colors: ['white', 'pastel'],
    styles: ['cozy', 'animal', 'casual'],
    pos: { top: 41, left: 50, width: 56, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 L134 16 L162 84 L138 90 L126 58 L128 102 L52 102 L54 58 L42 90 L18 84 Z" fill="#f5dfc4" stroke="#8c5e35" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="80" cy="48" r="6" fill="#c98e5b" stroke="#754c2e" stroke-width="2"/>
      <circle cx="100" cy="48" r="6" fill="#c98e5b" stroke="#754c2e" stroke-width="2"/>
      <circle cx="90" cy="62" r="15" fill="#d9a579" stroke="#754c2e" stroke-width="2.5"/>
      <circle cx="85" cy="60" r="2" fill="#4a2e1b"/><circle cx="95" cy="60" r="2" fill="#4a2e1b"/>
    </svg>`,
  },
  {
    id: 'top_cat_hoodie_pink',
    name: 'Розовое худи с ушками',
    category: 'top',
    colors: ['pink'],
    styles: ['animal', 'sporty', 'cozy'],
    pos: { top: 41, left: 50, width: 56, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M62 20 L68 4 L80 18 M118 20 L112 4 L100 18" fill="#ff9cc4" stroke="#9e3d64" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M46 16 L134 16 L162 84 L138 90 L126 58 L128 102 L52 102 L54 58 L42 90 L18 84 Z" fill="#ffb3d1" stroke="#9e3d64" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 74 L112 74 L118 96 L62 96 Z" fill="#ff9cc4" stroke="#9e3d64" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'top_denim_vest',
    name: 'Джинсовая жилетка на майке',
    category: 'top',
    colors: ['blue', 'white'],
    styles: ['casual', 'sporty'],
    pos: { top: 41, left: 50, width: 52, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M48 16 L132 16 L154 64 L130 72 L124 56 L124 100 L56 100 L56 56 L50 72 L26 64 Z" fill="#ffffff" stroke="#426b94" stroke-width="4" stroke-linejoin="round"/>
      <path d="M54 16 L80 16 L80 100 L54 100 Z M100 16 L126 16 L126 100 L100 100 Z" fill="#89b8e6" stroke="#426b94" stroke-width="3.5"/>
      <circle cx="72" cy="48" r="3.5" fill="#ffe08a"/><circle cx="72" cy="74" r="3.5" fill="#ffe08a"/>
      <circle cx="108" cy="48" r="3.5" fill="#ffe08a"/><circle cx="108" cy="74" r="3.5" fill="#ffe08a"/>
    </svg>`,
  },
  {
    id: 'top_black_heart_tee',
    name: 'Чёрная футболка с сердечком',
    category: 'top',
    colors: ['black', 'pink'],
    styles: ['gothic', 'casual', 'cute'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 Q90 30 134 16 L160 66 L132 76 L124 58 L126 98 L54 98 L56 58 L48 76 L20 66 Z" fill="#29242e" stroke="#100d14" stroke-width="4" stroke-linejoin="round"/>
      <path d="M90 78 C72 64 70 46 82 46 C87 46 90 52 90 52 C90 52 93 46 98 46 C110 46 108 64 90 78 Z" fill="#ff669c" stroke="#ffffff" stroke-width="2.5"/>
    </svg>`,
  },

  // ================= +15 НОВЫХ ЮБОК =================
  {
    id: 'skirt_pink_tutu',
    name: 'Пышная розовая юбка-пачка',
    category: 'skirt',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 55, left: 50, width: 56, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L168 82 Q132 98 90 88 Q48 98 12 82 Z" fill="#ffc4dc" stroke="#a64b74" stroke-width="4" stroke-linejoin="round"/>
      <path d="M44 16 L136 16 L156 66 Q124 78 90 70 Q56 78 24 66 Z" fill="#ffd9e8" stroke="#a64b74" stroke-width="3"/>
      <rect x="44" y="10" width="92" height="14" rx="5" fill="#ff85b3" stroke="#a64b74" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_denim_blue',
    name: 'Голубая джинсовая юбка',
    category: 'skirt',
    colors: ['blue'],
    styles: ['casual', 'sporty'],
    pos: { top: 55, left: 50, width: 50, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L150 90 L30 90 Z" fill="#89b8e6" stroke="#426b94" stroke-width="4" stroke-linejoin="round"/>
      <line x1="90" y1="22" x2="90" y2="90" stroke="#426b94" stroke-width="3" stroke-dasharray="6 4"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#73a6d9" stroke="#426b94" stroke-width="3.5"/>
      <circle cx="90" cy="17" r="4" fill="#ffe08a" stroke="#426b94" stroke-width="2"/>
      <path d="M42 42 L68 42 L64 68 L40 68 Z M112 42 L138 42 L140 68 L116 68 Z" fill="#73a6d9" stroke="#426b94" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'skirt_red_plaid',
    name: 'Красная школьная в клетку',
    category: 'skirt',
    colors: ['red', 'black'],
    styles: ['casual', 'cute'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="redPlaidSk" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#d93850"/>
          <rect width="4" height="18" fill="#261c22" opacity="0.5"/>
          <rect width="18" height="4" fill="#261c22" opacity="0.5"/>
          <rect x="9" width="2" height="18" fill="#fff29c" opacity="0.7"/>
        </pattern>
      </defs>
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="url(#redPlaidSk)" stroke="#7a1c2b" stroke-width="4" stroke-linejoin="round"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#b8253d" stroke="#7a1c2b" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_white_lace',
    name: 'Белая кружевная с бантом',
    category: 'skirt',
    colors: ['white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L162 88 Q90 102 18 88 Z" fill="#ffffff" stroke="#8ea8bf" stroke-width="4" stroke-linejoin="round"/>
      <path d="M24 78 Q90 92 156 78" fill="none" stroke="#c4e0f5" stroke-width="5" stroke-dasharray="8 6"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#eef7ff" stroke="#8ea8bf" stroke-width="3.5"/>
      <path d="M90 18 L76 10 L78 26 Z M90 18 L104 10 L102 26 Z" fill="#ffb8d6" stroke="#8a4b68" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'skirt_fairy_purple',
    name: 'Фиолетовая ярусная феи',
    category: 'skirt',
    colors: ['purple'],
    styles: ['cute', 'gothic', 'pastel'],
    pos: { top: 55, left: 50, width: 56, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L166 90 Q126 78 90 94 Q54 78 14 90 Z" fill="#9c6ade" stroke="#4d2c7a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M44 16 L136 16 L152 62 Q120 52 90 66 Q60 52 28 62 Z" fill="#c7a3ff" stroke="#4d2c7a" stroke-width="3"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#7f4cc7" stroke="#4d2c7a" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_mint_pleated',
    name: 'Мятная юбка в складку',
    category: 'skirt',
    colors: ['green', 'pastel'],
    styles: ['pastel', 'casual', 'cute'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="#a8f0cc" stroke="#3b8564" stroke-width="4" stroke-linejoin="round"/>
      <line x1="66" y1="22" x2="52" y2="90" stroke="#3b8564" stroke-width="3"/>
      <line x1="90" y1="22" x2="90" y2="94" stroke="#3b8564" stroke-width="3"/>
      <line x1="114" y1="22" x2="128" y2="90" stroke="#3b8564" stroke-width="3"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#ffffff" stroke="#3b8564" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_strawberry_plaid',
    name: 'Клубничная юбка в клетку',
    category: 'skirt',
    colors: ['pink', 'red', 'white'],
    styles: ['strawberry', 'cute'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="berrySkPat" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#fff0f5"/>
          <rect width="8" height="16" fill="#ffb8d2" opacity="0.6"/>
          <rect width="16" height="8" fill="#ffb8d2" opacity="0.6"/>
        </pattern>
      </defs>
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="url(#berrySkPat)" stroke="#a64368" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="62" cy="64" r="8" fill="#ff4769"/><circle cx="118" cy="64" r="8" fill="#ff4769"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#ff7aa8" stroke="#a64368" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_black_chain',
    name: 'Чёрная кожаная с цепочкой',
    category: 'skirt',
    colors: ['black'],
    styles: ['gothic', 'casual'],
    pos: { top: 55, left: 50, width: 50, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L150 90 L30 90 Z" fill="#211e26" stroke="#0a080d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M48 22 Q74 62 118 22" fill="none" stroke="#d9d4e6" stroke-width="4" stroke-dasharray="5 4"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#363040" stroke="#0a080d" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_rainbow_pastel',
    name: 'Радужная пастельная юбка',
    category: 'skirt',
    colors: ['rainbow', 'pastel', 'pink', 'blue'],
    styles: ['pastel', 'cute'],
    pos: { top: 55, left: 50, width: 56, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rbwSkGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffb8dc"/>
          <stop offset="33%" stop-color="#fff29c"/>
          <stop offset="66%" stop-color="#a8f0cc"/>
          <stop offset="100%" stop-color="#b8e4ff"/>
        </linearGradient>
      </defs>
      <path d="M44 16 L136 16 L166 88 Q90 102 14 88 Z" fill="url(#rbwSkGrad)" stroke="#7d6aa3" stroke-width="4" stroke-linejoin="round"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#ffffff" stroke="#7d6aa3" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_tennis_sport',
    name: 'Спортивная теннисная юбка',
    category: 'skirt',
    colors: ['white', 'red'],
    styles: ['sporty', 'casual'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="#ffffff" stroke="#851c2e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M22 76 Q90 88 158 76" fill="none" stroke="#e63956" stroke-width="6"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#e63956" stroke="#851c2e" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_clouds_blue',
    name: 'Голубая юбка с облачками',
    category: 'skirt',
    colors: ['blue', 'white', 'pastel'],
    styles: ['pastel', 'cozy', 'cute'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="#a8e0ff" stroke="#457d9e" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="58" cy="64" r="10" fill="#ffffff"/><circle cx="70" cy="60" r="11" fill="#ffffff"/>
      <circle cx="116" cy="58" r="10" fill="#ffffff"/><circle cx="128" cy="62" r="9" fill="#ffffff"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#7dcaff" stroke="#457d9e" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_frog_green',
    name: 'Салатовая юбка с лягушатами',
    category: 'skirt',
    colors: ['green'],
    styles: ['animal', 'cute'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="#a8ebad" stroke="#3c7a52" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="66" cy="64" r="11" fill="#7be082" stroke="#3c7a52" stroke-width="2.5"/>
      <circle cx="114" cy="64" r="11" fill="#7be082" stroke="#3c7a52" stroke-width="2.5"/>
      <circle cx="62" cy="60" r="2" fill="#21422c"/><circle cx="70" cy="60" r="2" fill="#21422c"/>
      <circle cx="110" cy="60" r="2" fill="#21422c"/><circle cx="118" cy="60" r="2" fill="#21422c"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#7be082" stroke="#3c7a52" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_lavender_bows',
    name: 'Лавандовая клетка с бантами',
    category: 'skirt',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="lavSkPlaid" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#f5f0ff"/>
          <rect width="8" height="16" fill="#d8c4ff" opacity="0.65"/>
          <rect width="16" height="8" fill="#d8c4ff" opacity="0.65"/>
        </pattern>
      </defs>
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="url(#lavSkPlaid)" stroke="#644a94" stroke-width="4" stroke-linejoin="round"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#c2a3ff" stroke="#644a94" stroke-width="3.5"/>
      <circle cx="58" cy="78" r="6" fill="#ff9cc4" stroke="#644a94" stroke-width="2"/>
      <circle cx="122" cy="78" r="6" fill="#ff9cc4" stroke="#644a94" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'skirt_goth_red_lace',
    name: 'Чёрно-красная гот-юбка',
    category: 'skirt',
    colors: ['black', 'red'],
    styles: ['gothic'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="#261f29" stroke="#100b12" stroke-width="4" stroke-linejoin="round"/>
      <path d="M20 74 Q90 88 160 74 L162 88 Q90 100 18 88 Z" fill="#cf2b49" stroke="#100b12" stroke-width="3"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#cf2b49" stroke="#100b12" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_daisy_summer',
    name: 'Летняя юбка с ромашками',
    category: 'skirt',
    colors: ['pink', 'white', 'pastel'],
    styles: ['casual', 'pastel', 'cute'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L162 88 Q90 100 18 88 Z" fill="#ffe6b8" stroke="#a67c38" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="62" cy="60" r="10" fill="#ffffff"/><circle cx="62" cy="60" r="4.5" fill="#ffd24d"/>
      <circle cx="116" cy="62" r="10" fill="#ffffff"/><circle cx="116" cy="62" r="4.5" fill="#ffd24d"/>
      <circle cx="90" cy="44" r="8" fill="#ffffff"/><circle cx="90" cy="44" r="3.5" fill="#ffd24d"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#ffb8d6" stroke="#a67c38" stroke-width="3.5"/>
    </svg>`,
  },

  // ================= +10 НОВЫХ АКСЕССУАРОВ =================
  {
    id: 'acc_cat_ears',
    name: 'Кошачьи ушки с бантиками',
    category: 'accessory',
    colors: ['black', 'pink'],
    styles: ['animal', 'cute', 'gothic'],
    pos: { top: -4, left: 50, width: 52, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 78 C46 32 134 32 144 78" fill="none" stroke="#29242e" stroke-width="7" stroke-linecap="round"/>
      <path d="M32 54 L22 10 L68 38 Z" fill="#29242e" stroke="#100d14" stroke-width="4" stroke-linejoin="round"/>
      <path d="M36 48 L30 20 L58 38 Z" fill="#ffa8cc"/>
      <path d="M148 54 L158 10 L112 38 Z" fill="#29242e" stroke="#100d14" stroke-width="4" stroke-linejoin="round"/>
      <path d="M144 48 L150 20 L122 38 Z" fill="#ffa8cc"/>
      <circle cx="52" cy="42" r="7" fill="#ff669c" stroke="#8a2048" stroke-width="2.5"/>
      <circle cx="128" cy="42" r="7" fill="#ff669c" stroke="#8a2048" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'acc_princess_crown',
    name: 'Золотая корона принцессы',
    category: 'accessory',
    colors: ['pastel', 'pink'],
    styles: ['cute', 'pastel'],
    pos: { top: -6, left: 50, width: 34, zIndex: 40 },
    svg: `<svg viewBox="0 0 130 85" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 70 L10 24 L42 46 L65 12 L88 46 L120 24 L112 70 Z" fill="#ffe066" stroke="#a67c1f" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="65" cy="48" r="8" fill="#ff669c" stroke="#a67c1f" stroke-width="2.5"/>
      <circle cx="38" cy="54" r="5" fill="#8ce0ff"/><circle cx="92" cy="54" r="5" fill="#8ce0ff"/>
    </svg>`,
  },
  {
    id: 'acc_strawberry_beret',
    name: 'Клубничный берет',
    category: 'accessory',
    colors: ['red', 'pink'],
    styles: ['strawberry', 'cute', 'casual'],
    pos: { top: -4, left: 50, width: 56, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 68 C14 20 68 10 112 16 C154 22 172 48 158 72 C122 86 52 84 18 68 Z" fill="#ff6b8b" stroke="#8a243d" stroke-width="4.5"/>
      <path d="M74 16 Q96 2 118 16 L96 26 Z" fill="#63d184" stroke="#2f7044" stroke-width="3"/>
      <circle cx="54" cy="48" r="3" fill="#fff29c"/><circle cx="88" cy="54" r="3" fill="#fff29c"/><circle cx="122" cy="46" r="3" fill="#fff29c"/>
    </svg>`,
  },
  {
    id: 'acc_heart_glasses',
    name: 'Розовые очки-сердечки',
    category: 'accessory',
    colors: ['pink', 'red'],
    styles: ['cute', 'casual', 'sporty'],
    pos: { top: 20, left: 50, width: 42, zIndex: 41 },
    svg: `<svg viewBox="0 0 160 70" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 58 C18 42 14 14 34 14 C42 14 44 22 44 22 C44 22 46 14 54 14 C74 14 70 42 44 58 Z" fill="rgba(255,133,179,0.55)" stroke="#d93870" stroke-width="4.5"/>
      <path d="M116 58 C90 42 86 14 106 14 C114 14 116 22 116 22 C116 22 118 14 126 14 C146 14 142 42 116 58 Z" fill="rgba(255,133,179,0.55)" stroke="#d93870" stroke-width="4.5"/>
      <line x1="68" y1="28" x2="92" y2="28" stroke="#d93870" stroke-width="4.5"/>
    </svg>`,
  },
  {
    id: 'acc_cat_headphones',
    name: 'Розовые наушники с ушками',
    category: 'accessory',
    colors: ['pink', 'white'],
    styles: ['sporty', 'animal', 'cute'],
    pos: { top: 0, left: 50, width: 64, zIndex: 40 },
    svg: `<svg viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 96 C26 18 174 18 172 96" fill="none" stroke="#ff85b3" stroke-width="11" stroke-linecap="round"/>
      <path d="M48 34 L40 6 L72 24 Z" fill="#ff85b3" stroke="#9e3d64" stroke-width="3.5"/>
      <path d="M152 34 L160 6 L128 24 Z" fill="#ff85b3" stroke="#9e3d64" stroke-width="3.5"/>
      <rect x="14" y="76" width="24" height="44" rx="12" fill="#ffd6e7" stroke="#9e3d64" stroke-width="4"/>
      <rect x="162" y="76" width="24" height="44" rx="12" fill="#ffd6e7" stroke="#9e3d64" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'acc_flower_crown',
    name: 'Венок из пастельных цветов',
    category: 'accessory',
    colors: ['green', 'pink', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 3, left: 50, width: 54, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 65" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 42 Q90 12 162 42" fill="none" stroke="#63c77e" stroke-width="8" stroke-linecap="round"/>
      <circle cx="34" cy="36" r="12" fill="#ffb8d6" stroke="#9e4d70" stroke-width="2.5"/><circle cx="34" cy="36" r="4" fill="#fff29c"/>
      <circle cx="70" cy="24" r="12" fill="#ffffff" stroke="#7d9ab3" stroke-width="2.5"/><circle cx="70" cy="24" r="4" fill="#ffd24d"/>
      <circle cx="110" cy="24" r="12" fill="#dec9ff" stroke="#644a94" stroke-width="2.5"/><circle cx="110" cy="24" r="4" fill="#fff29c"/>
      <circle cx="146" cy="36" r="12" fill="#b8e8ff" stroke="#457d9e" stroke-width="2.5"/><circle cx="146" cy="36" r="4" fill="#fff29c"/>
    </svg>`,
  },
  {
    id: 'acc_angel_halo',
    name: 'Сияющий нимб ангела',
    category: 'accessory',
    colors: ['white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: -8, left: 50, width: 42, zIndex: 40 },
    svg: `<svg viewBox="0 0 150 55" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="75" cy="28" rx="58" ry="16" fill="none" stroke="#fff29c" stroke-width="11"/>
      <ellipse cx="75" cy="28" rx="58" ry="16" fill="none" stroke="#ffffff" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'acc_devil_horns',
    name: 'Рожки дьяволёнка',
    category: 'accessory',
    colors: ['black', 'red'],
    styles: ['gothic'],
    pos: { top: -5, left: 50, width: 48, zIndex: 40 },
    svg: `<svg viewBox="0 0 170 75" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 66 C20 52 14 22 30 8 C34 26 46 36 62 56 Z" fill="#cf2b49" stroke="#1c1117" stroke-width="4" stroke-linejoin="round"/>
      <path d="M124 66 C150 52 156 22 140 8 C136 26 124 36 108 56 Z" fill="#cf2b49" stroke="#1c1117" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'acc_goth_choker',
    name: 'Чокер с сердечком',
    category: 'accessory',
    colors: ['black', 'pink'],
    styles: ['gothic', 'cute'],
    pos: { top: 38, left: 50, width: 22, zIndex: 41 },
    svg: `<svg viewBox="0 0 100 50" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="10" width="76" height="14" rx="7" fill="#26202b" stroke="#0d0a12" stroke-width="3.5"/>
      <path d="M50 44 C38 34 36 22 45 22 C48 22 50 26 50 26 C50 26 52 22 55 22 C64 22 62 34 50 44 Z" fill="#ff669c" stroke="#0d0a12" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'acc_clip_bear',
    name: 'Заколка-мишка',
    category: 'accessory',
    colors: ['pastel', 'white'],
    styles: ['animal', 'cozy', 'cute'],
    pos: { top: 10, left: 32, width: 18, zIndex: 40 },
    svg: `<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 30 Q16 14 48 16 L84 22 Q92 30 84 38 L48 44 Q16 46 16 30 Z" fill="none" stroke="#d9a579" stroke-width="9"/>
      <circle cx="18" cy="18" r="6" fill="#c98e5b" stroke="#754c2e" stroke-width="2.5"/>
      <circle cx="34" cy="18" r="6" fill="#c98e5b" stroke="#754c2e" stroke-width="2.5"/>
      <circle cx="26" cy="30" r="12" fill="#d9a579" stroke="#754c2e" stroke-width="2.5"/>
      <circle cx="22" cy="29" r="2" fill="#4a2e1b"/><circle cx="30" cy="29" r="2" fill="#4a2e1b"/>
    </svg>`,
  },

  // ================= +10 АКСЕССУАРОВ В РУКИ (новая вкладка «👜 В руки») =================
  {
    id: 'hand_bag_heart',
    name: 'Розовая сумочка-сердечко',
    category: 'hand',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 56, left: 76, width: 28, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M34 42 C34 10 76 10 76 42" fill="none" stroke="#a64368" stroke-width="6" stroke-linecap="round"/>
      <path d="M55 106 C18 82 12 40 38 38 C48 38 55 48 55 48 C55 48 62 38 72 38 C98 40 92 82 55 106 Z" fill="#ff9cc4" stroke="#8a3859" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="55" cy="64" r="7" fill="#fff29c" stroke="#8a3859" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'hand_bag_kitty',
    name: 'Белая сумочка-котик',
    category: 'hand',
    colors: ['white', 'pink'],
    styles: ['animal', 'cute'],
    pos: { top: 56, left: 76, width: 28, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M34 46 C34 12 76 12 76 46" fill="none" stroke="#ff85b3" stroke-width="6" stroke-linecap="round"/>
      <path d="M22 58 L28 32 L46 48 M88 58 L82 32 L64 48" fill="#ffffff" stroke="#8a4b68" stroke-width="4"/>
      <rect x="16" y="46" width="78" height="60" rx="22" fill="#ffffff" stroke="#8a4b68" stroke-width="4"/>
      <circle cx="42" cy="74" r="3.5" fill="#4a3142"/><circle cx="68" cy="74" r="3.5" fill="#4a3142"/>
      <circle cx="55" cy="80" r="3.5" fill="#ff7aa8"/>
      <circle cx="74" cy="48" r="8" fill="#ff669c" stroke="#8a4b68" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'hand_bag_strawberry',
    name: 'Клубничная сумочка',
    category: 'hand',
    colors: ['red', 'pink'],
    styles: ['strawberry', 'cute'],
    pos: { top: 56, left: 76, width: 28, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M34 42 C34 10 76 10 76 42" fill="none" stroke="#ffe066" stroke-width="5" stroke-dasharray="6 4"/>
      <path d="M55 108 C20 86 18 42 55 42 C92 42 90 86 55 108 Z" fill="#ff4769" stroke="#851c2e" stroke-width="4.5"/>
      <path d="M32 46 Q55 28 78 46 L55 56 Z" fill="#63d184" stroke="#2f7044" stroke-width="3.5"/>
      <circle cx="44" cy="70" r="2.5" fill="#fff29c"/><circle cx="66" cy="70" r="2.5" fill="#fff29c"/><circle cx="55" cy="86" r="2.5" fill="#fff29c"/>
    </svg>`,
  },
  {
    id: 'hand_bag_goth_bat',
    name: 'Готическая сумочка-летучая мышь',
    category: 'hand',
    colors: ['black', 'purple'],
    styles: ['gothic'],
    pos: { top: 56, left: 76, width: 32, zIndex: 35 },
    svg: `<svg viewBox="0 0 130 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 42 C44 10 86 10 86 42" fill="none" stroke="#c2a3ff" stroke-width="5" stroke-dasharray="5 4"/>
      <!-- Крылья -->
      <path d="M34 54 L6 42 L18 76 L34 72 Z M96 54 L124 42 L112 76 L96 72 Z" fill="#26202e" stroke="#0d0a12" stroke-width="4" stroke-linejoin="round"/>
      <rect x="30" y="42" width="70" height="58" rx="16" fill="#2e2738" stroke="#0d0a12" stroke-width="4"/>
      <circle cx="65" cy="68" r="8" fill="#a879e6" stroke="#0d0a12" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'hand_bag_pearl_blue',
    name: 'Жемчужная голубая сумочка',
    category: 'hand',
    colors: ['blue', 'white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 56, left: 76, width: 28, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 46 C32 12 78 12 78 46" fill="none" stroke="#ffffff" stroke-width="8" stroke-dasharray="1 11" stroke-linecap="round"/>
      <path d="M18 68 C18 42 92 42 92 68 L84 102 Q55 110 26 102 Z" fill="#a8e0ff" stroke="#457d9e" stroke-width="4"/>
      <circle cx="55" cy="54" r="6" fill="#ffffff" stroke="#457d9e" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'hand_plush_bear',
    name: 'Плюшевый мишка в руки',
    category: 'hand',
    colors: ['pastel', 'white'],
    styles: ['cozy', 'animal', 'cute'],
    pos: { top: 53, left: 76, width: 28, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="24" r="12" fill="#d9a579" stroke="#754c2e" stroke-width="4"/>
      <circle cx="78" cy="24" r="12" fill="#d9a579" stroke="#754c2e" stroke-width="4"/>
      <circle cx="55" cy="44" r="26" fill="#e6b88e" stroke="#754c2e" stroke-width="4"/>
      <circle cx="46" cy="42" r="3" fill="#4a2e1b"/><circle cx="64" cy="42" r="3" fill="#4a2e1b"/>
      <circle cx="55" cy="49" r="3.5" fill="#4a2e1b"/>
      <ellipse cx="55" cy="92" rx="28" ry="26" fill="#e6b88e" stroke="#754c2e" stroke-width="4"/>
      <path d="M44 70 L55 78 L66 70 L64 82 L55 78 L46 82 Z" fill="#ff7aa8" stroke="#754c2e" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'hand_magic_wand',
    name: 'Волшебная звёздная палочка',
    category: 'hand',
    colors: ['pink', 'purple', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 44, left: 78, width: 26, zIndex: 35 },
    svg: `<svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="54" x2="40" y2="142" stroke="#ffb8d6" stroke-width="9" stroke-linecap="round"/>
      <line x1="50" y1="54" x2="40" y2="142" stroke="#a64368" stroke-width="3" stroke-linecap="round"/>
      <polygon points="52,10 61,32 85,32 66,46 73,68 52,55 31,68 38,46 19,32 43,32" fill="#fff29c" stroke="#c7952c" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="52" cy="42" r="7" fill="#ff7aa8"/>
    </svg>`,
  },
  {
    id: 'hand_bubble_tea',
    name: 'Стаканчик бабл-ти',
    category: 'hand',
    colors: ['pink', 'pastel'],
    styles: ['casual', 'cozy', 'cute'],
    pos: { top: 53, left: 75, width: 22, zIndex: 35 },
    svg: `<svg viewBox="0 0 90 120" xmlns="http://www.w3.org/2000/svg">
      <line x1="48" y1="8" x2="44" y2="40" stroke="#ff7aa8" stroke-width="8" stroke-linecap="round"/>
      <path d="M20 40 L70 40 L62 106 L28 106 Z" fill="#ffd6e7" stroke="#8a4b68" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="45" cy="40" rx="28" ry="12" fill="#ffffff" stroke="#8a4b68" stroke-width="3.5"/>
      <circle cx="36" cy="92" r="5" fill="#4a3142"/><circle cx="48" cy="96" r="5" fill="#4a3142"/><circle cx="56" cy="88" r="5" fill="#4a3142"/>
    </svg>`,
  },
  {
    id: 'hand_flower_bouquet',
    name: 'Букет пастельных цветов',
    category: 'hand',
    colors: ['pink', 'green', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 52, left: 76, width: 28, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 58 L86 58 L55 120 Z" fill="#ffe8cc" stroke="#99643d" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="36" cy="44" r="15" fill="#ffb8d6" stroke="#9e4d70" stroke-width="3"/><circle cx="36" cy="44" r="5" fill="#fff29c"/>
      <circle cx="56" cy="30" r="16" fill="#dec9ff" stroke="#644a94" stroke-width="3"/><circle cx="56" cy="30" r="5" fill="#fff29c"/>
      <circle cx="74" cy="44" r="15" fill="#b8e8ff" stroke="#457d9e" stroke-width="3"/><circle cx="74" cy="44" r="5" fill="#fff29c"/>
      <path d="M40 82 L55 90 L70 82 L68 94 L55 90 L42 94 Z" fill="#ff7aa8" stroke="#8a3859" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'hand_lace_parasol',
    name: 'Кружевной зонтик',
    category: 'hand',
    colors: ['white', 'pink', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 30, left: 78, width: 42, zIndex: 35 },
    svg: `<svg viewBox="0 0 140 160" xmlns="http://www.w3.org/2000/svg">
      <line x1="70" y1="54" x2="70" y2="146" stroke="#a64b74" stroke-width="5" stroke-linecap="round"/>
      <path d="M70 146 Q70 156 58 154" fill="none" stroke="#a64b74" stroke-width="5" stroke-linecap="round"/>
      <path d="M12 64 Q70 4 128 64 Q108 54 90 64 Q70 54 50 64 Q32 54 12 64 Z" fill="#fff0f6" stroke="#a64b74" stroke-width="4" stroke-linejoin="round"/>
      <path d="M44 62 Q70 10 96 62" fill="#ffd6e7" stroke="#a64b74" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'hand_knight_sword',
    name: 'Рыцарский кристальный меч',
    category: 'hand',
    colors: ['blue', 'white'],
    styles: ['pastel', 'cute', 'sporty'],
    pos: { top: 26, left: 80, width: 32, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 190" xmlns="http://www.w3.org/2000/svg">
      <!-- Клинок -->
      <polygon points="55,10 68,36 64,132 46,132 42,36" fill="#e0f2fe" stroke="#3b6ea5" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="55,14 55,130 64,130 67,37" fill="#bae6fd"/>
      <line x1="55" y1="24" x2="55" y2="128" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <!-- Золотая гарда -->
      <path d="M22 128 Q55 118 88 128 Q84 144 55 140 Q26 144 22 128 Z" fill="#fde047" stroke="#a16207" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Синий кристалл -->
      <polygon points="55,123 63,132 55,141 47,132" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
      <!-- Рукоять и навершие -->
      <rect x="49" y="140" width="12" height="28" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
      <circle cx="55" cy="174" r="9" fill="#fde047" stroke="#a16207" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'hand_magic_sword',
    name: 'Розовый волшебный меч',
    category: 'hand',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 26, left: 80, width: 34, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 190" xmlns="http://www.w3.org/2000/svg">
      <!-- Сияющий розовый клинок -->
      <polygon points="55,10 69,36 64,130 46,130 41,36" fill="#ffd6ec" stroke="#b84a7c" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="55,14 55,128 64,128 67,37" fill="#ff9ec9"/>
      <line x1="55" y1="26" x2="55" y2="124" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Крылатая гарда -->
      <path d="M16 126 C26 112 42 118 55 126 C68 118 84 112 94 126 C84 140 68 142 55 138 C42 142 26 140 16 126 Z" fill="#fff3b0" stroke="#c78a26" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Сердечко в центре гарды -->
      <path d="M55 124 C51 118 43 121 46 129 C49 134 55 138 55 138 C55 138 61 134 64 129 C67 121 59 118 55 124 Z" fill="#ff4d94" stroke="#9e1c55" stroke-width="2.2"/>
      <!-- Рукоять и бантик -->
      <rect x="49" y="138" width="12" height="28" rx="5" fill="#ff85b3" stroke="#9e3562" stroke-width="3"/>
      <circle cx="55" cy="173" r="9" fill="#fff3b0" stroke="#c78a26" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'hand_dark_katana',
    name: 'Тёмная готическая катана',
    category: 'hand',
    colors: ['black', 'red', 'purple'],
    styles: ['gothic'],
    pos: { top: 24, left: 81, width: 32, zIndex: 35 },
    svg: `<svg viewBox="0 0 110 196" xmlns="http://www.w3.org/2000/svg">
      <!-- Изогнутый тёмный клинок катаны -->
      <path d="M62 8 Q72 68 58 134 L46 134 Q56 72 52 24 Z" fill="#33293d" stroke="#140c1a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 12 Q70 68 57 132 L53 132 Q62 70 57 20 Z" fill="#a855f7" opacity="0.75"/>
      <line x1="60" y1="22" x2="55" y2="128" stroke="#f5d0fe" stroke-width="2" stroke-linecap="round"/>
      <!-- Цуба (гарда) -->
      <ellipse cx="52" cy="136" rx="22" ry="7" fill="#dc2626" stroke="#140c1a" stroke-width="3.5"/>
      <!-- Рукоять с ромбовидной оплёткой -->
      <rect x="46" y="142" width="12" height="38" rx="3" fill="#1e1526" stroke="#140c1a" stroke-width="3"/>
      <path d="M46 149 L58 155 M58 149 L46 155 M46 161 L58 167 M58 161 L46 167 M46 173 L58 179" stroke="#ef4444" stroke-width="2.5"/>
      <rect x="45" y="180" width="14" height="7" rx="2" fill="#dc2626" stroke="#140c1a" stroke-width="2.5"/>
    </svg>`,
  },
];
