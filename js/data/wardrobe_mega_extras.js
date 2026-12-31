// Мега-коллекция аксессуаров и предметов в руки (40 уникальных векторных SVG-предметов)
// 20 аксессуаров (mega_acc_*) + 20 предметов в руки (mega_hand_*) в пастельном аниме/Gacha-стиле

export const MEGA_EXTRAS_ITEMS = [
  // ==================== 20 АКСЕССУАРОВ (category: 'accessory') ====================

  {
    id: 'mega_acc_fluffy_cat_ears',
    name: 'Пушистые кошачьи ушки',
    category: 'accessory',
    colors: ['pink', 'white', 'pastel'],
    styles: ['animal', 'cute', 'pastel'],
    pos: { top: 2, left: 50, width: 52, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 100" aria-hidden="true">
      <defs>
        <linearGradient id="ma1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#ffe4f1"/>
        </linearGradient>
        <linearGradient id="ma2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffb3d9"/>
          <stop offset="100%" stop-color="#ff7ab8"/>
        </linearGradient>
      </defs>
      <!-- Ободок -->
      <path d="M24 88 C32 34 148 34 156 88" fill="none" stroke="#ff99c8" stroke-width="8" stroke-linecap="round"/>
      <path d="M24 88 C32 34 148 34 156 88" fill="none" stroke="#a8436e" stroke-width="3" stroke-linecap="round"/>
      <!-- Левое ушко -->
      <path d="M24 68 C16 40 22 14 36 10 C52 14 68 34 74 52 Z" fill="url(#ma1)" stroke="#8c3b62" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 58 C27 38 30 22 39 19 C49 23 59 37 64 50 Z" fill="url(#ma2)"/>
      <path d="M34 55 Q42 48 48 56 Q54 48 60 54" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Правое ушко -->
      <path d="M156 68 C164 40 158 14 144 10 C128 14 112 34 106 52 Z" fill="url(#ma1)" stroke="#8c3b62" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M148 58 C153 38 150 22 141 19 C131 23 121 37 116 50 Z" fill="url(#ma2)"/>
      <path d="M146 55 Q138 48 132 56 Q126 48 120 54" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Бантики с колокольчиками -->
      <path d="M62 50 L48 42 L52 58 Z M62 50 L74 42 L72 58 Z" fill="#ff66a3" stroke="#8c3b62" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="62" cy="52" r="5" fill="#fde047" stroke="#9a6b14" stroke-width="2"/>
      <path d="M118 50 L106 42 L108 58 Z M118 50 L132 42 L128 58 Z" fill="#ff66a3" stroke="#8c3b62" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="118" cy="52" r="5" fill="#fde047" stroke="#9a6b14" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_acc_long_bunny_ears',
    name: 'Длинные заячьи ушки',
    category: 'accessory',
    colors: ['white', 'pink', 'pastel'],
    styles: ['animal', 'cute', 'pastel'],
    pos: { top: 0, left: 50, width: 50, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140" aria-hidden="true">
      <defs>
        <linearGradient id="ma3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#f3e8ff"/>
        </linearGradient>
        <linearGradient id="ma4" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffc2e2"/>
          <stop offset="100%" stop-color="#ff85bf"/>
        </linearGradient>
      </defs>
      <!-- Ободок -->
      <path d="M30 128 C40 82 140 82 150 128" fill="none" stroke="#c084fc" stroke-width="8" stroke-linecap="round"/>
      <path d="M30 128 C40 82 140 82 150 128" fill="none" stroke="#6b21a8" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Левое длинное ухо (чуть согнутое) -->
      <path d="M62 96 C46 60 32 18 46 8 C60 2 76 34 78 92 Z" fill="url(#ma3)" stroke="#7c3aed" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M63 88 C52 58 43 26 50 18 C58 14 68 38 71 86 Z" fill="url(#ma4)"/>
      <!-- Правое длинное ухо (слегка заломленное) -->
      <path d="M118 96 C122 50 128 16 144 12 C160 8 166 36 148 56 C138 66 130 80 128 96 Z" fill="url(#ma3)" stroke="#7c3aed" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M122 86 C126 52 132 26 142 22 C152 20 154 38 142 50 C134 58 128 72 126 86 Z" fill="url(#ma4)"/>
      <!-- Центральный пастельный бант -->
      <path d="M90 92 L66 80 L70 102 Z M90 92 L114 80 L110 102 Z" fill="#f9a8d4" stroke="#86198f" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="90" cy="92" r="7" fill="#fef08a" stroke="#a16207" stroke-width="2.5"/>
    </svg>`,
  },

  {
    id: 'mega_acc_golden_tiara',
    name: 'Золотая тиара',
    category: 'accessory',
    colors: ['pastel', 'pink', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 3, left: 50, width: 44, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" aria-hidden="true">
      <defs>
        <linearGradient id="ma5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="50%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <linearGradient id="ma6" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="100%" stop-color="#ec4899"/>
        </linearGradient>
      </defs>
      <!-- Основа тиары -->
      <path d="M18 72 Q80 56 142 72 L134 56 L116 62 L106 34 L90 52 L80 14 L70 52 L54 34 L44 62 L26 56 Z" fill="url(#ma5)" stroke="#92400e" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Ажурные дуги -->
      <path d="M36 66 Q56 44 74 60 M124 66 Q104 44 86 60" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Жемчужины на вершинах -->
      <circle cx="80" cy="14" r="6" fill="#ffffff" stroke="#92400e" stroke-width="2.5"/>
      <circle cx="54" cy="34" r="5" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
      <circle cx="106" cy="34" r="5" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
      <circle cx="26" cy="56" r="4.5" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
      <circle cx="134" cy="56" r="4.5" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
      <!-- Центральный розовый кристалл -->
      <polygon points="80,36 89,49 80,62 71,49" fill="url(#ma6)" stroke="#831843" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="78" cy="45" r="2.5" fill="#ffffff"/>
      <circle cx="56" cy="58" r="4" fill="#a855f7" stroke="#581c87" stroke-width="2"/>
      <circle cx="104" cy="58" r="4" fill="#a855f7" stroke="#581c87" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_acc_angel_halo',
    name: 'Светящийся нимб ангела',
    category: 'accessory',
    colors: ['white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 0, left: 50, width: 46, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 80" aria-hidden="true">
      <defs>
        <linearGradient id="ma7" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="50%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
        <radialGradient id="ma8" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.75"/>
          <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <!-- Мягкое свечение -->
      <ellipse cx="90" cy="40" rx="80" ry="30" fill="url(#ma8)"/>
      <!-- Внешнее кольцо нимба -->
      <ellipse cx="90" cy="40" rx="60" ry="17" fill="none" stroke="url(#ma7)" stroke-width="11"/>
      <ellipse cx="90" cy="40" rx="60" ry="17" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.9"/>
      <ellipse cx="90" cy="40" rx="65" ry="21" fill="none" stroke="#b45309" stroke-width="2" opacity="0.5"/>
      <!-- Искорки -->
      <path d="M24 22 L27 14 L30 22 L38 25 L30 28 L27 36 L24 28 L16 25 Z" fill="#ffffff" stroke="#eab308" stroke-width="1.5"/>
      <path d="M150 20 L152 14 L154 20 L160 22 L154 24 L152 30 L150 24 L144 22 Z" fill="#ffffff" stroke="#eab308" stroke-width="1.5"/>
      <circle cx="90" cy="14" r="3.5" fill="#ffffff"/>
    </svg>`,
  },

  {
    id: 'mega_acc_devil_horns',
    name: 'Милые рожки дьяволёнка',
    category: 'accessory',
    colors: ['red', 'black'],
    styles: ['gothic', 'cute'],
    pos: { top: 2, left: 50, width: 48, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 95" aria-hidden="true">
      <defs>
        <linearGradient id="ma9" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff6b8b"/>
          <stop offset="55%" stop-color="#e11d48"/>
          <stop offset="100%" stop-color="#4c0519"/>
        </linearGradient>
      </defs>
      <!-- Тонкий чёрный ободок -->
      <path d="M26 84 C36 38 144 38 154 84" fill="none" stroke="#1e1b26" stroke-width="6" stroke-linecap="round"/>
      <!-- Левый рожок -->
      <path d="M40 58 C24 44 24 18 40 10 C42 26 52 34 66 48 Z" fill="url(#ma9)" stroke="#2b0916" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M36 44 Q42 36 48 40" fill="none" stroke="#fda4af" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Правый рожок -->
      <path d="M140 58 C156 44 156 18 140 10 C138 26 128 34 114 48 Z" fill="url(#ma9)" stroke="#2b0916" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M144 44 Q138 36 132 40" fill="none" stroke="#fda4af" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Маленькие крылышки летучей мыши у основания -->
      <path d="M62 50 L78 40 L74 54 L64 56 Z" fill="#2e2438" stroke="#120c18" stroke-width="2"/>
      <path d="M118 50 L102 40 L106 54 L116 56 Z" fill="#2e2438" stroke="#120c18" stroke-width="2"/>
      <!-- Мини-сердечко в центре -->
      <path d="M90 48 C87 44 82 46 84 51 C86 54 90 57 90 57 C90 57 94 54 96 51 C98 46 93 44 90 48 Z" fill="#ff4d79" stroke="#2b0916" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_acc_cherry_beret',
    name: 'Французский берет с вишенкой',
    category: 'accessory',
    colors: ['red', 'pink', 'white'],
    styles: ['cute', 'casual', 'cozy'],
    pos: { top: 2, left: 50, width: 56, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 105" aria-hidden="true">
      <defs>
        <linearGradient id="ma10" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff85a2"/>
          <stop offset="60%" stop-color="#f43f5e"/>
          <stop offset="100%" stop-color="#be123c"/>
        </linearGradient>
      </defs>
      <!-- Хвостик берета -->
      <path d="M96 18 Q102 6 112 10" fill="none" stroke="#881337" stroke-width="5" stroke-linecap="round"/>
      <!-- Пышный корпус берета -->
      <path d="M22 68 C14 34 52 14 102 18 C154 22 180 46 168 74 C144 90 54 90 22 68 Z" fill="url(#ma10)" stroke="#881337" stroke-width="4" stroke-linejoin="round"/>
      <!-- Блик -->
      <path d="M46 36 Q90 22 136 36" fill="none" stroke="#ffe4e6" stroke-width="4.5" stroke-linecap="round" opacity="0.6"/>
      <!-- Нижний кант -->
      <path d="M28 70 Q96 86 162 72" fill="none" stroke="#881337" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Вишенки сбоку -->
      <path d="M132 54 Q138 38 148 36 M148 56 Q150 42 148 36" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
      <path d="M148 36 Q160 30 162 40 Q154 44 148 36 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
      <circle cx="131" cy="58" r="9" fill="#e11d48" stroke="#881337" stroke-width="2.5"/>
      <circle cx="128" cy="55" r="2.5" fill="#ffffff"/>
      <circle cx="147" cy="60" r="9" fill="#e11d48" stroke="#881337" stroke-width="2.5"/>
      <circle cx="144" cy="57" r="2.5" fill="#ffffff"/>
    </svg>`,
  },

  {
    id: 'mega_acc_cowboy_hat',
    name: 'Ковбойская шляпа',
    category: 'accessory',
    colors: ['pink', 'white', 'pastel'],
    styles: ['casual', 'cute'],
    pos: { top: 1, left: 50, width: 64, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 110" aria-hidden="true">
      <defs>
        <linearGradient id="ma11" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffd6e7"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
        <linearGradient id="ma12" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="50%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
      </defs>
      <!-- Тулья шляпы -->
      <path d="M56 72 L68 24 Q86 12 105 24 Q124 12 142 24 L154 72 Z" fill="url(#ma11)" stroke="#831843" stroke-width="4" stroke-linejoin="round"/>
      <!-- Лента на тулье -->
      <path d="M58 60 Q105 70 152 60 L154 72 Q105 82 56 72 Z" fill="#ffffff" stroke="#831843" stroke-width="3"/>
      <!-- Золотая звезда-пряжка -->
      <polygon points="105,53 108,61 117,61 110,66 112,74 105,69 98,74 100,66 93,61 102,61" fill="url(#ma12)" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
      <!-- Изогнутые поля шляпы -->
      <path d="M12 62 C28 84 68 94 105 94 C142 94 182 84 198 62 C188 54 166 66 154 72 Q105 84 56 72 C44 66 22 54 12 62 Z" fill="#f9a8d4" stroke="#831843" stroke-width="4" stroke-linejoin="round"/>
      <!-- Белая строчка по краю -->
      <path d="M24 68 Q105 92 186 68" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="6 5" stroke-linecap="round"/>
    </svg>`,
  },

  {
    id: 'mega_acc_gamer_headphones',
    name: 'Геймерские наушники с ушками',
    category: 'accessory',
    colors: ['pink', 'purple', 'pastel'],
    styles: ['sporty', 'cute', 'casual'],
    pos: { top: 3, left: 50, width: 62, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 150" aria-hidden="true">
      <defs>
        <linearGradient id="ma13" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f9a8d4"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
        <linearGradient id="ma14" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#67e8f9"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </linearGradient>
      </defs>
      <!-- Кошачьи ушки с LED-подсветкой -->
      <path d="M44 46 L52 10 L76 32 Z" fill="url(#ma13)" stroke="#581c87" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M51 39 L55 19 L69 32 Z" fill="url(#ma14)"/>
      <path d="M166 46 L158 10 L134 32 Z" fill="url(#ma13)" stroke="#581c87" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M159 39 L155 19 L141 32 Z" fill="url(#ma14)"/>
      <!-- Оголовье -->
      <path d="M26 104 C26 22 184 22 184 104" fill="none" stroke="url(#ma13)" stroke-width="14" stroke-linecap="round"/>
      <path d="M26 104 C26 22 184 22 184 104" fill="none" stroke="#581c87" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Левая чаша -->
      <rect x="12" y="88" width="28" height="48" rx="14" fill="url(#ma13)" stroke="#581c87" stroke-width="3.5"/>
      <rect x="34" y="92" width="12" height="40" rx="6" fill="#ffffff" stroke="#581c87" stroke-width="3"/>
      <circle cx="24" cy="112" r="7" fill="url(#ma14)" stroke="#ffffff" stroke-width="2"/>
      <!-- Правая чаша -->
      <rect x="170" y="88" width="28" height="48" rx="14" fill="url(#ma13)" stroke="#581c87" stroke-width="3.5"/>
      <rect x="164" y="92" width="12" height="40" rx="6" fill="#ffffff" stroke="#581c87" stroke-width="3"/>
      <circle cx="186" cy="112" r="7" fill="url(#ma14)" stroke="#ffffff" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_acc_round_gold_glasses',
    name: 'Круглые очки в золотой оправе',
    category: 'accessory',
    colors: ['pastel', 'white'],
    styles: ['casual', 'cozy', 'cute'],
    pos: { top: 21, left: 50, width: 42, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 70" aria-hidden="true">
      <defs>
        <linearGradient id="ma15" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.2"/>
        </linearGradient>
      </defs>
      <!-- Дужки -->
      <line x1="8" y1="34" x2="22" y2="34" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>
      <line x1="158" y1="34" x2="172" y2="34" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>
      <!-- Переносица -->
      <path d="M76 34 Q90 26 104 34" fill="none" stroke="#ca8a04" stroke-width="4" stroke-linecap="round"/>
      <!-- Линзы -->
      <circle cx="49" cy="36" r="27" fill="url(#ma15)" stroke="#eab308" stroke-width="4.5"/>
      <circle cx="131" cy="36" r="27" fill="url(#ma15)" stroke="#eab308" stroke-width="4.5"/>
      <!-- Тонкий контур для чёткости -->
      <circle cx="49" cy="36" r="29" fill="none" stroke="#854d0e" stroke-width="1.5"/>
      <circle cx="131" cy="36" r="29" fill="none" stroke="#854d0e" stroke-width="1.5"/>
      <!-- Блики на стекле -->
      <path d="M34 26 L44 18 M38 36 L52 24" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
      <path d="M116 26 L126 18 M120 36 L134 24" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },

  {
    id: 'mega_acc_pink_heart_glasses',
    name: 'Розовые очки-сердечки',
    category: 'accessory',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 21, left: 50, width: 42, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 76" aria-hidden="true">
      <defs>
        <linearGradient id="ma16" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f9a8d4" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#ec4899" stop-opacity="0.62"/>
        </linearGradient>
      </defs>
      <!-- Переносица -->
      <path d="M77 32 Q90 26 103 32" fill="none" stroke="#be185d" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Левое сердце -->
      <path d="M49 62 C26 48 16 28 28 16 C37 8 46 15 49 23 C52 15 61 8 70 16 C82 28 72 48 49 62 Z" fill="url(#ma16)" stroke="#ff4d94" stroke-width="5" stroke-linejoin="round"/>
      <path d="M49 62 C26 48 16 28 28 16 C37 8 46 15 49 23 C52 15 61 8 70 16 C82 28 72 48 49 62 Z" fill="none" stroke="#9d174d" stroke-width="2" stroke-linejoin="round"/>
      <!-- Правое сердце -->
      <path d="M131 62 C108 48 98 28 110 16 C119 8 128 15 131 23 C134 15 143 8 152 16 C164 28 154 48 131 62 Z" fill="url(#ma16)" stroke="#ff4d94" stroke-width="5" stroke-linejoin="round"/>
      <path d="M131 62 C108 48 98 28 110 16 C119 8 128 15 131 23 C134 15 143 8 152 16 C164 28 154 48 131 62 Z" fill="none" stroke="#9d174d" stroke-width="2" stroke-linejoin="round"/>
      <!-- Блики -->
      <path d="M32 24 L40 20" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M114 24 L122 20" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  {
    id: 'mega_acc_star_glasses',
    name: 'Очки-звёздочки',
    category: 'accessory',
    colors: ['purple', 'blue', 'rainbow'],
    styles: ['cute', 'pastel', 'casual'],
    pos: { top: 21, left: 50, width: 42, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 78" aria-hidden="true">
      <defs>
        <linearGradient id="ma17" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#c084fc" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.68"/>
        </linearGradient>
      </defs>
      <!-- Переносица -->
      <line x1="76" y1="36" x2="104" y2="36" stroke="#eab308" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Левая звезда -->
      <polygon points="48,6 57,26 78,28 62,42 66,64 48,53 30,64 34,42 18,28 39,26" fill="url(#ma17)" stroke="#facc15" stroke-width="4.5" stroke-linejoin="round"/>
      <polygon points="48,6 57,26 78,28 62,42 66,64 48,53 30,64 34,42 18,28 39,26" fill="none" stroke="#854d0e" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Правая звезда -->
      <polygon points="132,6 141,26 162,28 146,42 150,64 132,53 114,64 118,42 102,28 123,26" fill="url(#ma17)" stroke="#facc15" stroke-width="4.5" stroke-linejoin="round"/>
      <polygon points="132,6 141,26 162,28 146,42 150,64 132,53 114,64 118,42 102,28 123,26" fill="none" stroke="#854d0e" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Блики -->
      <circle cx="42" cy="30" r="3.5" fill="#ffffff" opacity="0.9"/>
      <circle cx="126" cy="30" r="3.5" fill="#ffffff" opacity="0.9"/>
    </svg>`,
  },

  {
    id: 'mega_acc_bell_choker',
    name: 'Чокер с колокольчиком',
    category: 'accessory',
    colors: ['black', 'pink'],
    styles: ['gothic', 'cute', 'animal'],
    pos: { top: 36, left: 50, width: 32, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 70" aria-hidden="true">
      <defs>
        <radialGradient id="ma18" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="55%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#b45309"/>
        </radialGradient>
      </defs>
      <!-- Лента чокера -->
      <path d="M18 18 Q70 36 122 18 L120 34 Q70 52 20 34 Z" fill="#272030" stroke="#0f0a14" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Розовая окантовка -->
      <path d="M22 25 Q70 42 118 25" fill="none" stroke="#f472b6" stroke-width="3" stroke-dasharray="6 4"/>
      <!-- Колечко и золотой колокольчик -->
      <circle cx="70" cy="40" r="5" fill="none" stroke="#facc15" stroke-width="3"/>
      <circle cx="70" cy="52" r="12" fill="url(#ma18)" stroke="#854d0e" stroke-width="3"/>
      <path d="M60 52 Q70 58 80 52" fill="none" stroke="#854d0e" stroke-width="2.5"/>
      <circle cx="70" cy="57" r="2.8" fill="#854d0e"/>
      <circle cx="65" cy="47" r="2.5" fill="#ffffff"/>
    </svg>`,
  },

  {
    id: 'mega_acc_pearl_necklace',
    name: 'Жемчужное ожерелье',
    category: 'accessory',
    colors: ['white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 36, left: 50, width: 36, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 76" aria-hidden="true">
      <defs>
        <radialGradient id="ma19" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="70%" stop-color="#f3e8ff"/>
          <stop offset="100%" stop-color="#c4b5fd"/>
        </radialGradient>
      </defs>
      <!-- Нить -->
      <path d="M18 16 Q75 62 132 16" fill="none" stroke="#a78bfa" stroke-width="2.5"/>
      <!-- Жемчужины -->
      <circle cx="22" cy="20" r="6.5" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="34" cy="30" r="7" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="48" cy="38" r="7.5" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="62" cy="43" r="8" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="75" cy="45" r="8.5" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="88" cy="43" r="8" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="102" cy="38" r="7.5" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="116" cy="30" r="7" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="128" cy="20" r="6.5" fill="url(#ma19)" stroke="#7c3aed" stroke-width="2"/>
      <!-- Кулон-капля -->
      <path d="M75 53 C68 62 70 70 75 70 C80 70 82 62 75 53 Z" fill="#f9a8d4" stroke="#9d174d" stroke-width="2.2"/>
    </svg>`,
  },

  {
    id: 'mega_acc_butterfly_wings',
    name: 'Крылья бабочки',
    category: 'accessory',
    colors: ['purple', 'pink', 'blue', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 34, left: 50, width: 84, zIndex: 14 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160" aria-hidden="true">
      <defs>
        <linearGradient id="ma20" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f9a8d4"/>
          <stop offset="50%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#60a5fa"/>
        </linearGradient>
        <linearGradient id="ma21" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f9a8d4"/>
          <stop offset="50%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#60a5fa"/>
        </linearGradient>
      </defs>
      <!-- Верхние крылья -->
      <path d="M116 74 C76 12 18 6 14 48 C10 82 60 94 112 86 Z" fill="url(#ma20)" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <path d="M124 74 C164 12 222 6 226 48 C230 82 180 94 128 86 Z" fill="url(#ma21)" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <!-- Нижние крылья -->
      <path d="M114 88 C68 88 28 118 42 142 C56 158 98 134 116 102 Z" fill="url(#ma20)" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <path d="M126 88 C172 88 212 118 198 142 C184 158 142 134 124 102 Z" fill="url(#ma21)" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <!-- Узоры-глазки и блеск -->
      <circle cx="52" cy="48" r="14" fill="#fef08a" opacity="0.85" stroke="#5b21b6" stroke-width="2.5"/>
      <circle cx="52" cy="48" r="6" fill="#ffffff"/>
      <circle cx="188" cy="48" r="14" fill="#fef08a" opacity="0.85" stroke="#5b21b6" stroke-width="2.5"/>
      <circle cx="188" cy="48" r="6" fill="#ffffff"/>
      <circle cx="64" cy="122" r="8" fill="#ffffff" opacity="0.75"/>
      <circle cx="176" cy="122" r="8" fill="#ffffff" opacity="0.75"/>
      <path d="M32 34 Q68 48 102 72 M208 34 Q172 48 138 72" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    </svg>`,
  },

  {
    id: 'mega_acc_angel_wings',
    name: 'Белые крылья ангела',
    category: 'accessory',
    colors: ['white', 'pastel', 'blue'],
    styles: ['pastel', 'cute'],
    pos: { top: 34, left: 50, width: 84, zIndex: 14 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 155" aria-hidden="true">
      <defs>
        <linearGradient id="ma22" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="70%" stop-color="#f0f9ff"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>
      <!-- Левое крыло (перья) -->
      <path d="M114 68 C88 22 36 12 12 36 C24 52 38 56 48 58 C24 62 18 76 30 88 C42 94 56 90 66 86 C48 98 48 114 64 120 C82 124 102 104 114 86 Z" fill="url(#ma22)" stroke="#64748b" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Правое крыло (перья) -->
      <path d="M126 68 C152 22 204 12 228 36 C216 52 202 56 192 58 C216 62 222 76 210 88 C198 94 184 90 174 86 C192 98 192 114 176 120 C158 124 138 104 126 86 Z" fill="url(#ma22)" stroke="#64748b" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Прорисовка внутренних перьев -->
      <path d="M44 40 Q74 48 102 68 M48 70 Q76 72 102 78 M68 100 Q88 94 104 84" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M196 40 Q166 48 138 68 M192 70 Q164 72 138 78 M172 100 Q152 94 136 84" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },

  {
    id: 'mega_acc_satin_neck_bow',
    name: 'Атласный бант на шею',
    category: 'accessory',
    colors: ['pink', 'red', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 36, left: 50, width: 34, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 90" aria-hidden="true">
      <defs>
        <linearGradient id="ma23" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffb3d9"/>
          <stop offset="55%" stop-color="#f43f8e"/>
          <stop offset="100%" stop-color="#be185d"/>
        </linearGradient>
      </defs>
      <!-- Ленты вниз -->
      <path d="M66 42 L46 82 L60 76 L72 46 Z" fill="url(#ma23)" stroke="#831843" stroke-width="3" stroke-linejoin="round"/>
      <path d="M84 42 L104 82 L90 76 L78 46 Z" fill="url(#ma23)" stroke="#831843" stroke-width="3" stroke-linejoin="round"/>
      <!-- Левое и правое крылья банта -->
      <path d="M72 34 C46 10 14 16 18 38 C22 58 48 56 72 40 Z" fill="url(#ma23)" stroke="#831843" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M78 34 C104 10 136 16 132 38 C128 58 102 56 78 40 Z" fill="url(#ma23)" stroke="#831843" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Атласные блики -->
      <path d="M32 30 Q48 26 62 34" fill="none" stroke="#ffe4f1" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      <path d="M118 30 Q102 26 88 34" fill="none" stroke="#ffe4f1" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      <!-- Узел с жемчужиной -->
      <rect x="65" y="26" width="20" height="22" rx="8" fill="#fb7185" stroke="#831843" stroke-width="3"/>
      <circle cx="75" cy="37" r="5" fill="#ffffff" stroke="#831843" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_acc_flower_crown',
    name: 'Цветочный венок',
    category: 'accessory',
    colors: ['pink', 'green', 'pastel', 'white'],
    styles: ['pastel', 'cute', 'cozy'],
    pos: { top: 4, left: 50, width: 54, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 85" aria-hidden="true">
      <!-- Зелёная основа и листочки -->
      <path d="M22 64 Q95 28 168 64" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="42" cy="48" rx="12" ry="6" transform="rotate(-24 42 48)" fill="#4ade80" stroke="#166534" stroke-width="2.2"/>
      <ellipse cx="74" cy="38" rx="12" ry="6" transform="rotate(-10 74 38)" fill="#4ade80" stroke="#166534" stroke-width="2.2"/>
      <ellipse cx="116" cy="38" rx="12" ry="6" transform="rotate(10 116 38)" fill="#4ade80" stroke="#166534" stroke-width="2.2"/>
      <ellipse cx="148" cy="48" rx="12" ry="6" transform="rotate(24 148 48)" fill="#4ade80" stroke="#166534" stroke-width="2.2"/>
      <!-- Цветочки -->
      <g>
        <circle cx="30" cy="58" r="13" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/>
        <circle cx="30" cy="58" r="4.5" fill="#fde047"/>
      </g>
      <g>
        <circle cx="62" cy="44" r="15" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>
        <circle cx="62" cy="44" r="5" fill="#facc15"/>
      </g>
      <g>
        <circle cx="95" cy="36" r="17" fill="#f472b6" stroke="#9d174d" stroke-width="2.8"/>
        <circle cx="95" cy="36" r="6" fill="#fef08a"/>
      </g>
      <g>
        <circle cx="128" cy="44" r="15" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2.5"/>
        <circle cx="128" cy="44" r="5" fill="#fef08a"/>
      </g>
      <g>
        <circle cx="160" cy="58" r="13" fill="#bae6fd" stroke="#0369a1" stroke-width="2.5"/>
        <circle cx="160" cy="58" r="4.5" fill="#fde047"/>
      </g>
    </svg>`,
  },

  {
    id: 'mega_acc_plaid_scarf',
    name: 'Клетчатый шарф',
    category: 'accessory',
    colors: ['red', 'white', 'green'],
    styles: ['winter', 'cozy', 'casual'],
    pos: { top: 35, left: 50, width: 46, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 120" aria-hidden="true">
      <defs>
        <pattern id="ma24" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#e11d48"/>
          <rect width="16" height="4" y="6" fill="#166534" opacity="0.75"/>
          <rect width="4" height="16" x="6" fill="#166534" opacity="0.75"/>
          <line x1="0" y1="2" x2="16" y2="2" stroke="#fef08a" stroke-width="1.5"/>
          <line x1="2" y1="0" x2="2" y2="16" stroke="#fef08a" stroke-width="1.5"/>
        </pattern>
      </defs>
      <!-- Свисающий конец шарфа -->
      <path d="M98 44 L130 44 L138 104 L104 104 Z" fill="url(#ma24)" stroke="#7f1d1d" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Бахрома -->
      <path d="M108 104 L106 116 M116 104 L116 116 M124 104 L126 116 M132 104 L136 116" stroke="#fef3c7" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Объёмный воротник-шарф -->
      <path d="M22 22 Q85 40 148 22 C154 34 150 54 138 58 Q85 72 32 58 C20 54 16 34 22 22 Z" fill="url(#ma24)" stroke="#7f1d1d" stroke-width="4" stroke-linejoin="round"/>
      <!-- Мягкая складка -->
      <path d="M36 42 Q85 56 134 42" fill="none" stroke="#881337" stroke-width="2.5" opacity="0.6"/>
    </svg>`,
  },

  {
    id: 'mega_acc_star_hairclips',
    name: 'Заколки-звёздочки',
    category: 'accessory',
    colors: ['pastel', 'pink', 'blue'],
    styles: ['cute', 'pastel', 'casual'],
    pos: { top: 6, left: 50, width: 48, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 70" aria-hidden="true">
      <defs>
        <linearGradient id="ma25" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
        <linearGradient id="ma26" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#a855f7"/>
        </linearGradient>
      </defs>
      <!-- Левая пара заколок -->
      <polygon points="32,12 38,26 53,27 41,37 45,52 32,44 19,52 23,37 11,27 26,26" fill="url(#ma25)" stroke="#9d174d" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="32" cy="33" r="4" fill="#ffffff"/>
      <polygon points="62,22 66,31 76,32 68,38 71,48 62,43 53,48 56,38 48,32 58,31" fill="#fef08a" stroke="#a16207" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Правая пара заколок -->
      <polygon points="148,12 154,26 169,27 157,37 161,52 148,44 135,52 139,37 127,27 142,26" fill="url(#ma26)" stroke="#5b21b6" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="148" cy="33" r="4" fill="#ffffff"/>
      <polygon points="118,22 122,31 132,32 124,38 127,48 118,43 109,48 112,38 104,32 114,31" fill="#fbcfe8" stroke="#9d174d" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },

  {
    id: 'mega_acc_witch_hat',
    name: 'Шляпка ведьмочки',
    category: 'accessory',
    colors: ['purple', 'black'],
    styles: ['gothic', 'cute'],
    pos: { top: 0, left: 50, width: 64, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 135" aria-hidden="true">
      <defs>
        <linearGradient id="ma27" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6d28d9"/>
          <stop offset="60%" stop-color="#3b0764"/>
          <stop offset="100%" stop-color="#1e1b2e"/>
        </linearGradient>
      </defs>
      <!-- Широкие изогнутые поля -->
      <ellipse cx="105" cy="108" rx="92" ry="20" fill="#2e1065" stroke="#0f0720" stroke-width="4"/>
      <ellipse cx="105" cy="106" rx="82" ry="14" fill="#4c1d95"/>
      <!-- Конус шляпы с загнутым кончиком -->
      <path d="M52 104 L88 28 C98 10 124 8 136 22 C122 24 118 32 126 48 L158 104 Q105 116 52 104 Z" fill="url(#ma27)" stroke="#0f0720" stroke-width="4" stroke-linejoin="round"/>
      <!-- Лента и золотая пряжка -->
      <path d="M58 88 Q105 100 152 88 L156 102 Q105 114 54 102 Z" fill="#ec4899" stroke="#0f0720" stroke-width="3"/>
      <rect x="92" y="88" width="26" height="20" rx="5" fill="#fde047" stroke="#854d0e" stroke-width="3"/>
      <rect x="98" y="93" width="14" height="10" rx="2" fill="#ec4899"/>
      <!-- Звёздочки на шляпке -->
      <circle cx="88" cy="64" r="3.5" fill="#fef08a"/>
      <circle cx="118" cy="54" r="3" fill="#f9a8d4"/>
      <circle cx="102" cy="40" r="2.5" fill="#ffffff"/>
    </svg>`,
  },

  // ==================== 20 ПРЕДМЕТОВ В РУКИ (category: 'hand') ====================

  {
    id: 'mega_hand_plush_bear',
    name: 'Плюшевый мишка',
    category: 'hand',
    colors: ['pastel', 'pink'],
    styles: ['cozy', 'animal', 'cute'],
    pos: { top: 52, left: 78, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3cba5"/>
          <stop offset="100%" stop-color="#d49a6a"/>
        </linearGradient>
      </defs>
      <!-- Ушки -->
      <circle cx="34" cy="24" r="13" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.5"/>
      <circle cx="34" cy="24" r="6.5" fill="#fbcfe8"/>
      <circle cx="86" cy="24" r="13" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.5"/>
      <circle cx="86" cy="24" r="6.5" fill="#fbcfe8"/>
      <!-- Тело и лапки -->
      <ellipse cx="60" cy="96" rx="30" ry="30" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.5"/>
      <ellipse cx="60" cy="98" rx="17" ry="18" fill="#fef3c7"/>
      <ellipse cx="32" cy="88" rx="11" ry="14" transform="rotate(24 32 88)" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.2"/>
      <ellipse cx="88" cy="88" rx="11" ry="14" transform="rotate(-24 88 88)" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.2"/>
      <circle cx="42" cy="120" r="12" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.2"/>
      <circle cx="78" cy="120" r="12" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.2"/>
      <!-- Голова -->
      <circle cx="60" cy="48" r="28" fill="url(#mhnd1)" stroke="#7c4a21" stroke-width="3.5"/>
      <ellipse cx="60" cy="54" rx="12" ry="9" fill="#fef3c7"/>
      <circle cx="48" cy="45" r="3.5" fill="#3b200d"/>
      <circle cx="72" cy="45" r="3.5" fill="#3b200d"/>
      <circle cx="47" cy="44" r="1.2" fill="#ffffff"/>
      <circle cx="71" cy="44" r="1.2" fill="#ffffff"/>
      <ellipse cx="60" cy="51" rx="4.5" ry="3.2" fill="#5c3317"/>
      <circle cx="41" cy="53" r="4" fill="#f9a8d4" opacity="0.65"/>
      <circle cx="79" cy="53" r="4" fill="#f9a8d4" opacity="0.65"/>
      <!-- Бантик на шее -->
      <path d="M60 74 L46 67 L48 80 Z M60 74 L74 67 L72 80 Z" fill="#ff669c" stroke="#831843" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="60" cy="74" r="4" fill="#fde047" stroke="#831843" stroke-width="1.8"/>
    </svg>`,
  },

  {
    id: 'mega_hand_plush_bunny',
    name: 'Плюшевый зайка',
    category: 'hand',
    colors: ['white', 'pink', 'pastel'],
    styles: ['animal', 'cute', 'cozy'],
    pos: { top: 50, left: 78, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 145" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#fce7f3"/>
        </linearGradient>
      </defs>
      <!-- Длинные ушки -->
      <ellipse cx="44" cy="28" rx="10" ry="24" transform="rotate(-12 44 28)" fill="url(#mhnd2)" stroke="#9d4b75" stroke-width="3.2"/>
      <ellipse cx="44" cy="28" rx="5" ry="16" transform="rotate(-12 44 28)" fill="#f9a8d4"/>
      <ellipse cx="76" cy="28" rx="10" ry="24" transform="rotate(12 76 28)" fill="url(#mhnd2)" stroke="#9d4b75" stroke-width="3.2"/>
      <ellipse cx="76" cy="28" rx="5" ry="16" transform="rotate(12 76 28)" fill="#f9a8d4"/>
      <!-- Тело в пастельном платьице -->
      <path d="M36 92 L84 92 L92 130 Q60 138 28 130 Z" fill="#fbcfe8" stroke="#9d4b75" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="34" cy="100" r="9" fill="url(#mhnd2)" stroke="#9d4b75" stroke-width="3"/>
      <circle cx="86" cy="100" r="9" fill="url(#mhnd2)" stroke="#9d4b75" stroke-width="3"/>
      <!-- Голова -->
      <circle cx="60" cy="68" r="26" fill="url(#mhnd2)" stroke="#9d4b75" stroke-width="3.5"/>
      <circle cx="50" cy="66" r="3.5" fill="#4a253b"/>
      <circle cx="70" cy="66" r="3.5" fill="#4a253b"/>
      <circle cx="49" cy="65" r="1.2" fill="#ffffff"/>
      <circle cx="69" cy="65" r="1.2" fill="#ffffff"/>
      <polygon points="60,71 56,75 64,75" fill="#ff7aa8"/>
      <circle cx="43" cy="74" r="4" fill="#f9a8d4" opacity="0.7"/>
      <circle cx="77" cy="74" r="4" fill="#f9a8d4" opacity="0.7"/>
      <!-- Сердечко на груди -->
      <path d="M60 104 C57 99 51 101 53 107 C55 111 60 114 60 114 C60 114 65 111 67 107 C69 101 63 99 60 104 Z" fill="#ff4d94"/>
    </svg>`,
  },

  {
    id: 'mega_hand_pink_roses',
    name: 'Букет розовых роз',
    category: 'hand',
    colors: ['pink', 'green', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 50, left: 78, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff1f2"/>
          <stop offset="100%" stop-color="#fecdd3"/>
        </linearGradient>
      </defs>
      <!-- Листья -->
      <ellipse cx="26" cy="54" rx="14" ry="8" transform="rotate(-30 26 54)" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>
      <ellipse cx="94" cy="54" rx="14" ry="8" transform="rotate(30 94 54)" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>
      <ellipse cx="60" cy="24" rx="12" ry="7" fill="#4ade80" stroke="#166534" stroke-width="2.5"/>
      <!-- Обёртка букета -->
      <path d="M22 58 L98 58 L60 132 Z" fill="url(#mhnd3)" stroke="#9d174d" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Розы -->
      <g>
        <circle cx="40" cy="46" r="16" fill="#f472b6" stroke="#831843" stroke-width="3"/>
        <path d="M33 46 Q40 38 47 46 Q40 53 35 47" fill="none" stroke="#ffe4f1" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <g>
        <circle cx="80" cy="46" r="16" fill="#fb7185" stroke="#831843" stroke-width="3"/>
        <path d="M73 46 Q80 38 87 46 Q80 53 75 47" fill="none" stroke="#ffe4f1" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <g>
        <circle cx="60" cy="36" r="18" fill="#ec4899" stroke="#831843" stroke-width="3"/>
        <path d="M52 36 Q60 27 68 36 Q60 44 54 37" fill="none" stroke="#ffe4f1" stroke-width="2.8" stroke-linecap="round"/>
      </g>
      <!-- Бантик на букете -->
      <path d="M60 90 L42 82 L46 98 Z M60 90 L78 82 L74 98 Z" fill="#f43f5e" stroke="#881337" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="60" cy="90" r="5" fill="#fef08a" stroke="#881337" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_ice_cream_cone',
    name: 'Мороженое-рожок',
    category: 'hand',
    colors: ['pink', 'pastel', 'white'],
    styles: ['cute', 'pastel', 'casual'],
    pos: { top: 51, left: 77, width: 28, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 140" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <linearGradient id="mhnd5" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
      </defs>
      <!-- Вафельный рожок -->
      <path d="M28 68 L82 68 L55 132 Z" fill="url(#mhnd4)" stroke="#92400e" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M38 74 L68 104 M46 68 L74 94 M72 74 L42 104 M64 68 L36 94" stroke="#b45309" stroke-width="2" opacity="0.6"/>
      <!-- Нижний шарик (мятный) -->
      <circle cx="42" cy="60" r="19" fill="#a7f3d0" stroke="#047857" stroke-width="3"/>
      <!-- Правый шарик (ванильный) -->
      <circle cx="68" cy="60" r="19" fill="#fef9c3" stroke="#a16207" stroke-width="3"/>
      <!-- Верхний шарик (клубничный) -->
      <circle cx="55" cy="40" r="21" fill="url(#mhnd5)" stroke="#9d174d" stroke-width="3.2"/>
      <!-- Посыпка и вишенка -->
      <rect x="44" y="34" width="6" height="2.8" rx="1.4" transform="rotate(-20 44 34)" fill="#fef08a"/>
      <rect x="62" y="36" width="6" height="2.8" rx="1.4" transform="rotate(25 62 36)" fill="#38bdf8"/>
      <rect x="53" y="46" width="6" height="2.8" rx="1.4" transform="rotate(10 53 46)" fill="#ffffff"/>
      <path d="M55 18 Q62 8 68 10" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="55" cy="20" r="7.5" fill="#e11d48" stroke="#881337" stroke-width="2.5"/>
      <circle cx="53" cy="18" r="2" fill="#ffffff"/>
    </svg>`,
  },

  {
    id: 'mega_hand_bubble_tea',
    name: 'Стаканчик бабл-ти',
    category: 'hand',
    colors: ['purple', 'pastel', 'white'],
    styles: ['casual', 'cozy', 'cute'],
    pos: { top: 52, left: 77, width: 28, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 140" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd6" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5d0fe"/>
          <stop offset="100%" stop-color="#c084fc"/>
        </linearGradient>
      </defs>
      <!-- Широкая трубочка -->
      <path d="M62 10 L54 48" stroke="#f472b6" stroke-width="10" stroke-linecap="round"/>
      <path d="M62 10 L54 48" stroke="#9d174d" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Купольная крышка -->
      <path d="M24 52 C24 28 86 28 86 52 Z" fill="#ffffff" fill-opacity="0.82" stroke="#6b21a8" stroke-width="3.2"/>
      <!-- Стаканчик с таро-бабл-ти -->
      <path d="M24 52 L86 52 L76 128 Q55 134 34 128 Z" fill="url(#mhnd6)" stroke="#6b21a8" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Ободок крышки -->
      <rect x="20" y="48" width="70" height="9" rx="4.5" fill="#ffffff" stroke="#6b21a8" stroke-width="3"/>
      <!-- Шарики тапиоки -->
      <circle cx="42" cy="116" r="5.5" fill="#3b0764"/>
      <circle cx="55" cy="120" r="5.5" fill="#3b0764"/>
      <circle cx="67" cy="114" r="5.5" fill="#3b0764"/>
      <circle cx="48" cy="106" r="5" fill="#3b0764"/>
      <circle cx="62" cy="104" r="5" fill="#3b0764"/>
      <!-- Кавайная мордочка на стаканчике -->
      <circle cx="45" cy="78" r="2.8" fill="#3b0764"/>
      <circle cx="65" cy="78" r="2.8" fill="#3b0764"/>
      <path d="M51 82 Q55 86 59 82" fill="none" stroke="#3b0764" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="39" cy="82" r="3.5" fill="#f9a8d4" opacity="0.75"/>
      <circle cx="71" cy="82" r="3.5" fill="#f9a8d4" opacity="0.75"/>
    </svg>`,
  },

  {
    id: 'mega_hand_rainbow_lollipop',
    name: 'Радужный леденец',
    category: 'hand',
    colors: ['rainbow', 'pastel', 'pink'],
    styles: ['cute', 'pastel'],
    pos: { top: 49, left: 78, width: 30, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 145" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd7" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff80b5"/>
          <stop offset="28%" stop-color="#fde047"/>
          <stop offset="56%" stop-color="#6ee7b7"/>
          <stop offset="80%" stop-color="#7dd3fc"/>
          <stop offset="100%" stop-color="#c084fc"/>
        </linearGradient>
      </defs>
      <!-- Палочка -->
      <rect x="55" y="78" width="10" height="60" rx="5" fill="#ffffff" stroke="#9d4b75" stroke-width="3"/>
      <!-- Радужный круг -->
      <circle cx="60" cy="48" r="36" fill="url(#mhnd7)" stroke="#7c3aed" stroke-width="3.8"/>
      <!-- Белая спираль -->
      <path d="M60 48 C60 40 70 40 70 48 C70 60 48 62 46 48 C44 30 78 26 82 48 C85 66 56 76 38 64" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
      <!-- Блик -->
      <path d="M36 28 Q44 20 56 18" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <!-- Бантик под леденцом -->
      <path d="M60 88 L44 80 L48 96 Z M60 88 L76 80 L72 96 Z" fill="#f472b6" stroke="#831843" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="60" cy="88" r="4.5" fill="#fef08a" stroke="#831843" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_skateboard',
    name: 'Скейтборд',
    category: 'hand',
    colors: ['blue', 'pink', 'pastel'],
    styles: ['sporty', 'casual'],
    pos: { top: 48, left: 80, width: 34, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd8" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7dd3fc"/>
          <stop offset="50%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#f9a8d4"/>
        </linearGradient>
      </defs>
      <g transform="rotate(14 60 75)">
        <!-- Колёса -->
        <rect x="26" y="34" width="12" height="16" rx="4" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
        <rect x="82" y="34" width="12" height="16" rx="4" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
        <rect x="26" y="100" width="12" height="16" rx="4" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
        <rect x="82" y="100" width="12" height="16" rx="4" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
        <!-- Дека -->
        <rect x="34" y="12" width="52" height="126" rx="26" fill="url(#mhnd8)" stroke="#4c1d95" stroke-width="4"/>
        <!-- Графика (молния и звёзды) -->
        <polygon points="64,44 48,76 60,76 54,106 74,70 62,70" fill="#fef08a" stroke="#854d0e" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="52" cy="30" r="4" fill="#ffffff"/>
        <circle cx="68" cy="118" r="4" fill="#ffffff"/>
      </g>
    </svg>`,
  },

  {
    id: 'mega_hand_lace_parasol',
    name: 'Кружевной зонтик',
    category: 'hand',
    colors: ['white', 'pink', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 46, left: 81, width: 38, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 150" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd9" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#fbcfe8"/>
        </linearGradient>
      </defs>
      <!-- Ручка зонтика -->
      <line x1="70" y1="12" x2="70" y2="132" stroke="#be185d" stroke-width="5" stroke-linecap="round"/>
      <path d="M70 132 Q70 144 56 142" fill="none" stroke="#be185d" stroke-width="5" stroke-linecap="round"/>
      <!-- Купол с кружевными фестонами -->
      <path d="M12 66 C20 18 120 18 128 66 Q113 56 98 66 Q84 56 70 66 Q56 56 42 66 Q27 56 12 66 Z" fill="url(#mhnd9)" stroke="#9d174d" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Спицы -->
      <path d="M70 24 Q52 40 42 64 M70 24 Q88 40 98 64 M70 24 L70 64" fill="none" stroke="#f472b6" stroke-width="2.5"/>
      <!-- Кружевные точки по краю -->
      <circle cx="27" cy="56" r="2.5" fill="#ffffff"/>
      <circle cx="56" cy="56" r="2.5" fill="#ffffff"/>
      <circle cx="84" cy="56" r="2.5" fill="#ffffff"/>
      <circle cx="113" cy="56" r="2.5" fill="#ffffff"/>
      <!-- Бантик наверху -->
      <circle cx="70" cy="20" r="5" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_retro_camera',
    name: 'Ретро-фотоаппарат',
    category: 'hand',
    colors: ['pastel', 'pink', 'white'],
    styles: ['casual', 'cute', 'pastel'],
    pos: { top: 54, left: 77, width: 30, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 110" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd10" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
        <radialGradient id="mhnd11" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="60%" stop-color="#3b82f6"/>
          <stop offset="100%" stop-color="#1e1b4b"/>
        </radialGradient>
      </defs>
      <!-- Ремешок -->
      <path d="M22 40 C22 10 98 10 98 40" fill="none" stroke="#9d174d" stroke-width="4" stroke-linecap="round"/>
      <!-- Кнопка спуска и видоискатель -->
      <rect x="24" y="28" width="16" height="10" rx="3" fill="#fef08a" stroke="#854d0e" stroke-width="2.5"/>
      <rect x="48" y="24" width="24" height="14" rx="4" fill="#ffffff" stroke="#831843" stroke-width="3"/>
      <!-- Корпус -->
      <rect x="14" y="36" width="92" height="62" rx="14" fill="url(#mhnd10)" stroke="#831843" stroke-width="3.8"/>
      <rect x="14" y="54" width="92" height="26" fill="#ffffff" opacity="0.45"/>
      <!-- Вспышка -->
      <rect x="82" y="44" width="14" height="10" rx="3" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
      <!-- Объектив -->
      <circle cx="58" cy="68" r="22" fill="#ffffff" stroke="#831843" stroke-width="3.5"/>
      <circle cx="58" cy="68" r="15" fill="url(#mhnd11)" stroke="#1e1b4b" stroke-width="2.5"/>
      <circle cx="53" cy="63" r="4" fill="#ffffff" opacity="0.85"/>
      <circle cx="64" cy="73" r="2" fill="#ffffff" opacity="0.7"/>
    </svg>`,
  },

  {
    id: 'mega_hand_acoustic_guitar',
    name: 'Акустическая гитара',
    category: 'hand',
    colors: ['pastel', 'white', 'pink'],
    styles: ['casual', 'cozy', 'cute'],
    pos: { top: 47, left: 80, width: 36, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 155" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd12" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
      </defs>
      <g transform="rotate(12 60 80)">
        <!-- Головка грифа -->
        <rect x="50" y="8" width="20" height="20" rx="5" fill="#92400e" stroke="#451a03" stroke-width="3"/>
        <circle cx="46" cy="14" r="3" fill="#fef08a"/><circle cx="46" cy="22" r="3" fill="#fef08a"/>
        <circle cx="74" cy="14" r="3" fill="#fef08a"/><circle cx="74" cy="22" r="3" fill="#fef08a"/>
        <!-- Гриф -->
        <rect x="54" y="26" width="12" height="52" fill="#78350f" stroke="#451a03" stroke-width="2.8"/>
        <!-- Корпус гитары -->
        <path d="M60 66 C40 66 32 82 40 94 C26 106 28 138 60 138 C92 138 94 106 80 94 C88 82 80 66 60 66 Z" fill="url(#mhnd12)" stroke="#78350f" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Резонаторное отверстие -->
        <circle cx="60" cy="96" r="12" fill="#451a03" stroke="#fef3c7" stroke-width="3"/>
        <!-- Подставка -->
        <rect x="46" y="116" width="28" height="7" rx="3" fill="#78350f"/>
        <!-- Струны -->
        <line x1="57" y1="26" x2="57" y2="116" stroke="#ffffff" stroke-width="1.2" opacity="0.85"/>
        <line x1="60" y1="26" x2="60" y2="116" stroke="#ffffff" stroke-width="1.2" opacity="0.85"/>
        <line x1="63" y1="26" x2="63" y2="116" stroke="#ffffff" stroke-width="1.2" opacity="0.85"/>
        <!-- Милая наклейка-сердечко -->
        <path d="M76 112 C74 109 70 110 71 114 C72 116 76 118 76 118 C76 118 80 116 81 114 C82 110 78 109 76 112 Z" fill="#f472b6"/>
      </g>
    </svg>`,
  },

  {
    id: 'mega_hand_heart_wand',
    name: 'Волшебная палочка-сердечко',
    category: 'hand',
    colors: ['pink', 'pastel', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 46, left: 80, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 155" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd13" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="55%" stop-color="#ec4899"/>
          <stop offset="100%" stop-color="#be185d"/>
        </linearGradient>
      </defs>
      <!-- Рукоять палочки -->
      <rect x="55" y="64" width="10" height="82" rx="5" fill="#fbcfe8" stroke="#9d174d" stroke-width="3"/>
      <circle cx="60" cy="144" r="7" fill="#fde047" stroke="#92400e" stroke-width="2.5"/>
      <!-- Белые крылышки -->
      <path d="M46 58 C20 42 10 56 20 68 C28 76 42 70 50 64 Z" fill="#ffffff" stroke="#a855f7" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M74 58 C100 42 110 56 100 68 C92 76 78 70 70 64 Z" fill="#ffffff" stroke="#a855f7" stroke-width="2.8" stroke-linejoin="round"/>
      <!-- Золотая оправа и большое сердце -->
      <path d="M60 66 C34 48 26 24 40 14 C50 8 57 16 60 24 C63 16 70 8 80 14 C94 24 86 48 60 66 Z" fill="url(#mhnd13)" stroke="#eab308" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M44 26 Q50 20 56 26" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
      <!-- Звёздочка-блик -->
      <circle cx="88" cy="18" r="3.5" fill="#fef08a"/>
      <circle cx="30" cy="20" r="3" fill="#fef08a"/>
    </svg>`,
  },

  {
    id: 'mega_hand_knight_rapier',
    name: 'Рыцарская рапира',
    category: 'hand',
    colors: ['white', 'blue', 'pastel'],
    styles: ['sporty', 'pastel', 'cute'],
    pos: { top: 46, left: 82, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 170" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd14" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="50%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="mhnd15" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
      </defs>
      <!-- Тонкий изящный клинок -->
      <polygon points="55,8 61,28 59,116 51,116 49,28" fill="url(#mhnd14)" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
      <line x1="55" y1="18" x2="55" y2="112" stroke="#ffffff" stroke-width="2"/>
      <!-- Ажурная золотая гарда-корзина -->
      <path d="M26 116 Q55 104 84 116 Q76 132 55 128 Q34 132 26 116 Z" fill="url(#mhnd15)" stroke="#854d0e" stroke-width="3" stroke-linejoin="round"/>
      <path d="M36 122 C28 136 38 152 55 152" fill="none" stroke="url(#mhnd15)" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Синий сапфир -->
      <polygon points="55,111 62,119 55,127 48,119" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
      <!-- Рукоять и навершие -->
      <rect x="50" y="128" width="10" height="24" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5"/>
      <circle cx="55" cy="157" r="7.5" fill="url(#mhnd15)" stroke="#854d0e" stroke-width="2.5"/>
    </svg>`,
  },

  {
    id: 'mega_hand_princess_shield',
    name: 'Щит принцессы',
    category: 'hand',
    colors: ['pink', 'pastel', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 50, left: 79, width: 34, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd16" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="55%" stop-color="#f472b6"/>
          <stop offset="100%" stop-color="#c084fc"/>
        </linearGradient>
        <linearGradient id="mhnd17" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#eab308"/>
        </linearGradient>
      </defs>
      <!-- Внешняя золотая окантовка -->
      <path d="M18 24 Q60 8 102 24 L98 76 C94 106 76 122 60 130 C44 122 26 106 22 76 Z" fill="url(#mhnd17)" stroke="#854d0e" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Внутреннее поле щита -->
      <path d="M26 30 Q60 18 94 30 L90 74 C87 98 72 112 60 119 C48 112 33 98 30 74 Z" fill="url(#mhnd16)" stroke="#9d174d" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Корона и сердечко в центре -->
      <path d="M44 46 L48 34 L55 42 L60 32 L65 42 L72 34 L76 46 Z" fill="#fef08a" stroke="#854d0e" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M60 66 C53 56 40 60 44 73 C48 82 60 90 60 90 C60 90 72 82 76 73 C80 60 67 56 60 66 Z" fill="#ffffff" stroke="#be185d" stroke-width="2.5"/>
    </svg>`,
  },

  {
    id: 'mega_hand_heart_purse',
    name: 'Сумочка-сердечко',
    category: 'hand',
    colors: ['pink', 'red', 'pastel'],
    styles: ['cute', 'pastel', 'casual'],
    pos: { top: 56, left: 76, width: 29, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd18" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffb3d9"/>
          <stop offset="100%" stop-color="#ec4899"/>
        </linearGradient>
      </defs>
      <!-- Золотая цепочка-ручка -->
      <path d="M34 46 C34 10 86 10 86 46" fill="none" stroke="#eab308" stroke-width="6" stroke-dasharray="6 4" stroke-linecap="round"/>
      <!-- Сумочка-сердце -->
      <path d="M60 116 C18 90 12 46 38 42 C50 40 57 50 60 54 C63 50 70 40 82 42 C108 46 102 90 60 116 Z" fill="url(#mhnd18)" stroke="#831843" stroke-width="4" stroke-linejoin="round"/>
      <!-- Стёганые линии -->
      <path d="M32 66 L88 66 M40 84 L80 84" stroke="#fbcfe8" stroke-width="2" opacity="0.6"/>
      <!-- Застёжка-бантик -->
      <path d="M60 66 L48 60 L50 72 Z M60 66 L72 60 L70 72 Z" fill="#fef08a" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="60" cy="66" r="4.5" fill="#ffffff" stroke="#92400e" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_cat_backpack',
    name: 'Рюкзачок-котик',
    category: 'hand',
    colors: ['purple', 'white', 'pastel'],
    styles: ['animal', 'cute', 'casual'],
    pos: { top: 53, left: 78, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 135" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd19" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e9d5ff"/>
          <stop offset="100%" stop-color="#c084fc"/>
        </linearGradient>
      </defs>
      <!-- Верхняя петелька -->
      <path d="M48 30 C48 14 72 14 72 30" fill="none" stroke="#6b21a8" stroke-width="5" stroke-linecap="round"/>
      <!-- Кошачьи ушки -->
      <path d="M26 48 L32 18 L52 36 Z" fill="url(#mhnd19)" stroke="#6b21a8" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 42 L35 26 L46 36 Z" fill="#f9a8d4"/>
      <path d="M94 48 L88 18 L68 36 Z" fill="url(#mhnd19)" stroke="#6b21a8" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M88 42 L85 26 L74 36 Z" fill="#f9a8d4"/>
      <!-- Основной корпус -->
      <rect x="20" y="34" width="80" height="86" rx="26" fill="url(#mhnd19)" stroke="#6b21a8" stroke-width="3.8"/>
      <!-- Карман спереди -->
      <rect x="30" y="76" width="60" height="34" rx="14" fill="#ffffff" stroke="#6b21a8" stroke-width="3"/>
      <!-- Мордочка котика -->
      <circle cx="46" cy="58" r="3.5" fill="#3b0764"/>
      <circle cx="74" cy="58" r="3.5" fill="#3b0764"/>
      <polygon points="60,62 56,66 64,66" fill="#f472b6"/>
      <path d="M28 60 L38 62 M28 66 L38 66 M92 60 L82 62 M92 66 L82 66" stroke="#6b21a8" stroke-width="2" stroke-linecap="round"/>
      <!-- Замочек-сердечко на кармане -->
      <circle cx="60" cy="84" r="4.5" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_strawberry_basket',
    name: 'Корзинка с клубникой',
    category: 'hand',
    colors: ['red', 'pink', 'green'],
    styles: ['strawberry', 'cute', 'cozy'],
    pos: { top: 54, left: 77, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd20" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde68a"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
      </defs>
      <!-- Ручка корзинки -->
      <path d="M24 64 C24 14 96 14 96 64" fill="none" stroke="#b45309" stroke-width="7" stroke-linecap="round"/>
      <!-- Клубнички внутри -->
      <g>
        <path d="M40 72 C26 62 28 42 42 42 C56 42 56 62 40 72 Z" fill="#f43f5e" stroke="#881337" stroke-width="2.8"/>
        <path d="M32 45 L42 38 L52 45 L42 48 Z" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <circle cx="38" cy="54" r="1.5" fill="#fef08a"/><circle cx="45" cy="58" r="1.5" fill="#fef08a"/>
      </g>
      <g>
        <path d="M80 72 C64 62 66 42 80 42 C94 42 94 62 80 72 Z" fill="#f43f5e" stroke="#881337" stroke-width="2.8"/>
        <path d="M70 45 L80 38 L90 45 L80 48 Z" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <circle cx="76" cy="54" r="1.5" fill="#fef08a"/><circle cx="83" cy="58" r="1.5" fill="#fef08a"/>
      </g>
      <g>
        <path d="M60 74 C44 64 46 38 60 38 C74 38 76 64 60 74 Z" fill="#e11d48" stroke="#881337" stroke-width="3"/>
        <path d="M49 42 L60 34 L71 42 L60 46 Z" fill="#4ade80" stroke="#166534" stroke-width="2"/>
        <circle cx="56" cy="52" r="1.8" fill="#fef08a"/><circle cx="64" cy="54" r="1.8" fill="#fef08a"/><circle cx="60" cy="61" r="1.8" fill="#fef08a"/>
      </g>
      <!-- Корзинка -->
      <path d="M18 64 L102 64 L90 116 Q60 124 30 116 Z" fill="url(#mhnd20)" stroke="#78350f" stroke-width="3.8" stroke-linejoin="round"/>
      <!-- Плетение -->
      <path d="M22 78 L98 78 M26 94 L94 94 M42 64 L46 118 M60 64 L60 120 M78 64 L74 118" stroke="#92400e" stroke-width="2.2" opacity="0.65"/>
      <!-- Кружевная салфеточка по краю -->
      <path d="M18 64 Q28 74 38 64 Q49 74 60 64 Q71 74 82 64 Q92 74 102 64" fill="#ffffff" stroke="#9d174d" stroke-width="2.2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_spellbook',
    name: 'Книга заклинаний',
    category: 'hand',
    colors: ['purple', 'black', 'pastel'],
    styles: ['gothic', 'pastel', 'cute'],
    pos: { top: 52, left: 78, width: 32, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd21" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7c3aed"/>
          <stop offset="100%" stop-color="#3b0764"/>
        </linearGradient>
      </defs>
      <!-- Белые страницы сбоку -->
      <rect x="26" y="18" width="76" height="106" rx="10" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>
      <!-- Обложка гримуара -->
      <rect x="18" y="22" width="76" height="106" rx="10" fill="url(#mhnd21)" stroke="#1e1b4b" stroke-width="3.8"/>
      <!-- Корешок -->
      <rect x="18" y="22" width="14" height="106" rx="5" fill="#4c1d95" stroke="#1e1b4b" stroke-width="3"/>
      <!-- Золотые уголки -->
      <path d="M78 22 L94 22 L94 38 Z M78 128 L94 128 L94 112 Z" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
      <!-- Магический полумесяц и звёздочка -->
      <path d="M64 56 A18 18 0 1 0 64 92 A13 13 0 1 1 64 56 Z" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
      <polygon points="72,62 74,69 81,70 75,74 77,81 72,77 67,81 69,74 63,70 70,69" fill="#f9a8d4" stroke="#831843" stroke-width="1.8"/>
      <!-- Закладка-лента -->
      <path d="M54 128 L54 138 L60 134 L66 138 L66 128 Z" fill="#ec4899" stroke="#831843" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_star_lantern',
    name: 'Светящийся фонарик-звезда',
    category: 'hand',
    colors: ['pastel', 'blue', 'white'],
    styles: ['pastel', 'cute', 'winter'],
    pos: { top: 48, left: 79, width: 30, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" aria-hidden="true">
      <defs>
        <radialGradient id="mhnd22" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/>
          <stop offset="65%" stop-color="#fde047" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="mhnd23" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
      </defs>
      <!-- Ручка-дуга -->
      <path d="M44 38 C44 12 76 12 76 38" fill="none" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Ореол свечения -->
      <circle cx="60" cy="86" r="46" fill="url(#mhnd22)"/>
      <!-- Крышка и донышко фонарика -->
      <path d="M36 46 Q60 32 84 46 Z" fill="#a855f7" stroke="#4c1d95" stroke-width="3" stroke-linejoin="round"/>
      <rect x="34" y="46" width="52" height="8" rx="4" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
      <rect x="34" y="116" width="52" height="9" rx="4" fill="#fde047" stroke="#854d0e" stroke-width="2.5"/>
      <!-- Стеклянный корпус -->
      <rect x="38" y="54" width="44" height="62" rx="10" fill="#fffbeb" fill-opacity="0.82" stroke="#b45309" stroke-width="3.2"/>
      <!-- Светящаяся звезда внутри -->
      <polygon points="60,64 65,78 80,79 68,88 72,102 60,94 48,102 52,88 40,79 55,78" fill="url(#mhnd23)" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Кисточка снизу -->
      <path d="M60 125 L54 142 M60 125 L60 144 M60 125 L66 142" stroke="#f472b6" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  {
    id: 'mega_hand_balloon_bunch',
    name: 'Связка воздушных шариков',
    category: 'hand',
    colors: ['rainbow', 'pink', 'blue', 'pastel'],
    styles: ['cute', 'pastel', 'casual'],
    pos: { top: 46, left: 81, width: 36, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 160" aria-hidden="true">
      <defs>
        <radialGradient id="mhnd24" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#f9a8d4"/>
          <stop offset="100%" stop-color="#ec4899"/>
        </radialGradient>
        <radialGradient id="mhnd25" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#bae6fd"/>
          <stop offset="100%" stop-color="#38bdf8"/>
        </radialGradient>
        <radialGradient id="mhnd26" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#facc15"/>
        </radialGradient>
      </defs>
      <!-- Ниточки -->
      <path d="M38 78 Q50 112 65 148 M92 78 Q80 112 65 148 M65 66 L65 148" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Голубой шарик слева -->
      <ellipse cx="36" cy="54" rx="22" ry="26" fill="url(#mhnd25)" stroke="#0369a1" stroke-width="3"/>
      <ellipse cx="29" cy="44" rx="4" ry="7" transform="rotate(-20 29 44)" fill="#ffffff" opacity="0.8"/>
      <!-- Жёлтый шарик справа -->
      <ellipse cx="94" cy="54" rx="22" ry="26" fill="url(#mhnd26)" stroke="#a16207" stroke-width="3"/>
      <ellipse cx="87" cy="44" rx="4" ry="7" transform="rotate(-20 87 44)" fill="#ffffff" opacity="0.8"/>
      <!-- Центральный розовый шарик -->
      <ellipse cx="65" cy="40" rx="24" ry="28" fill="url(#mhnd24)" stroke="#9d174d" stroke-width="3.2"/>
      <ellipse cx="57" cy="30" rx="4.5" ry="8" transform="rotate(-20 57 30)" fill="#ffffff" opacity="0.85"/>
      <!-- Бантик внизу связки -->
      <path d="M65 142 L53 136 L55 148 Z M65 142 L77 136 L75 148 Z" fill="#f472b6" stroke="#9d174d" stroke-width="2"/>
    </svg>`,
  },

  {
    id: 'mega_hand_gift_box',
    name: 'Подарочная коробочка-сюрприз',
    category: 'hand',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cute', 'pastel', 'winter'],
    pos: { top: 54, left: 78, width: 30, zIndex: 36 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <linearGradient id="mhnd27" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fbcfe8"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
      </defs>
      <!-- Пышный бант сверху -->
      <path d="M60 40 C38 14 20 26 30 42 C38 48 52 44 60 42 Z" fill="#fde047" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>
      <path d="M60 40 C82 14 100 26 90 42 C82 48 68 44 60 42 Z" fill="#fde047" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>
      <!-- Основа коробки -->
      <rect x="22" y="56" width="76" height="62" rx="10" fill="url(#mhnd27)" stroke="#9d174d" stroke-width="3.5"/>
      <!-- Крышка -->
      <rect x="16" y="40" width="88" height="20" rx="7" fill="#ff85bf" stroke="#9d174d" stroke-width="3.5"/>
      <!-- Вертикальная и горизонтальная ленты -->
      <rect x="52" y="40" width="16" height="78" fill="#fef08a" stroke="#a16207" stroke-width="2.5"/>
      <rect x="22" y="80" width="76" height="14" fill="#fef08a" stroke="#a16207" stroke-width="2.5"/>
      <!-- Узел банта -->
      <circle cx="60" cy="40" r="7" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>
      <!-- Горошек на коробке -->
      <circle cx="36" cy="68" r="3" fill="#ffffff" opacity="0.8"/>
      <circle cx="84" cy="68" r="3" fill="#ffffff" opacity="0.8"/>
      <circle cx="36" cy="106" r="3" fill="#ffffff" opacity="0.8"/>
      <circle cx="84" cy="106" r="3" fill="#ffffff" opacity="0.8"/>
    </svg>`,
  },
];
