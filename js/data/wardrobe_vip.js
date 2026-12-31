// 3 эксклюзивных VIP-предмета с детализированной векторной графикой (градиенты, блики, мягкие объёмы по svg-skill)

export const VIP_WARDROBE_ITEMS = [
  {
    id: 'outfit_royal_star_gown',
    name: 'Королевское звёздное платье',
    category: 'outfit',
    colors: ['purple', 'pink', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 40, left: 50, width: 68, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 220" aria-hidden="true">
      <defs>
        <linearGradient id="vipGownGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f9a8d4"/>
          <stop offset="52%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#818cf8"/>
        </linearGradient>
        <linearGradient id="vipGoldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="100%" stop-color="#eab308"/>
        </linearGradient>
      </defs>
      <!-- Пышная юбка-колокол -->
      <path d="M58 26 L132 26 L142 78 L174 186 Q135 204 95 198 Q55 204 16 186 L48 78 Z" fill="url(#vipGownGrad)" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <!-- Полупрозрачный верхний слой фатина -->
      <path d="M50 82 Q95 94 140 82 L158 156 Q128 172 95 162 Q62 172 32 156 Z" fill="#ffffff" opacity="0.28"/>
      <!-- Золотой лиф и пояс -->
      <path d="M58 26 Q95 44 132 26 L138 78 Q95 88 52 78 Z" fill="#f472b6" stroke="#5b21b6" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="49" y="72" width="92" height="14" rx="7" fill="url(#vipGoldGrad)" stroke="#854d0e" stroke-width="3"/>
      <!-- Сияющие звёздочки на подоле -->
      <polygon points="95,102 99,113 110,113 101,120 104,131 95,124 86,131 89,120 80,113 91,113" fill="#fef08a" stroke="#a16207" stroke-width="2"/>
      <circle cx="56" cy="148" r="4.5" fill="#fef08a"/>
      <circle cx="134" cy="148" r="4.5" fill="#fef08a"/>
      <circle cx="95" cy="166" r="5" fill="#ffffff"/>
      <!-- Кружевной край -->
      <path d="M18 186 Q38 198 56 188 Q75 202 95 190 Q115 202 134 188 Q152 198 172 186" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'acc_crystal_fairy_wings',
    name: 'Хрустальные крылья феи',
    category: 'accessory',
    colors: ['blue', 'purple', 'pastel', 'white'],
    styles: ['pastel', 'cute'],
    pos: { top: 36, left: 50, width: 92, zIndex: 15 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" aria-hidden="true">
      <defs>
        <linearGradient id="vipWingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92"/>
          <stop offset="50%" stop-color="#f5d0fe" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.92"/>
        </linearGradient>
      </defs>
      <!-- Верхние крылья -->
      <path d="M116 74 C76 12 16 6 12 46 C8 76 58 88 112 82 Z" fill="url(#vipWingGrad)" stroke="#7c3aed" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M124 74 C164 12 224 6 228 46 C232 76 182 88 128 82 Z" fill="url(#vipWingGrad)" stroke="#7c3aed" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Нижние крылья -->
      <path d="M114 84 C66 84 26 112 40 134 C54 150 96 126 116 96 Z" fill="url(#vipWingGrad)" stroke="#7c3aed" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M126 84 C174 84 214 112 200 134 C186 150 144 126 124 96 Z" fill="url(#vipWingGrad)" stroke="#7c3aed" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Прожилки и блики -->
      <path d="M36 42 Q70 50 100 68 M204 42 Q170 50 140 68" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
      <circle cx="48" cy="48" r="4" fill="#ffffff"/><circle cx="192" cy="48" r="4" fill="#ffffff"/>
    </svg>`,
  },
  {
    id: 'hand_golden_scepter',
    name: 'Золотой звёздный скипетр',
    category: 'hand',
    colors: ['pastel', 'pink', 'purple'],
    styles: ['cute', 'pastel'],
    pos: { top: 26, left: 80, width: 32, zIndex: 35 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 195" aria-hidden="true">
      <defs>
        <linearGradient id="vipScepterGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#ca8a04"/>
        </linearGradient>
      </defs>
      <!-- Жезл -->
      <rect x="49" y="68" width="12" height="114" rx="6" fill="url(#vipScepterGold)" stroke="#854d0e" stroke-width="3.5"/>
      <circle cx="55" cy="182" r="8" fill="#f472b6" stroke="#854d0e" stroke-width="3"/>
      <!-- Крылышки у навершия -->
      <path d="M46 66 C22 52 10 64 20 76 C28 84 42 78 48 72 Z" fill="#ffffff" stroke="#a855f7" stroke-width="3" stroke-linejoin="round"/>
      <path d="M64 66 C88 52 100 64 90 76 C82 84 68 78 62 72 Z" fill="#ffffff" stroke="#a855f7" stroke-width="3" stroke-linejoin="round"/>
      <!-- Большая золотая звезда с розовым кристаллом -->
      <polygon points="55,10 65,34 92,36 71,52 78,78 55,63 32,78 39,52 18,36 45,34" fill="url(#vipScepterGold)" stroke="#854d0e" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="55" cy="46" r="11" fill="#f472b6" stroke="#9d174d" stroke-width="2.5"/>
      <circle cx="51" cy="42" r="3.5" fill="#ffffff"/>
    </svg>`,
  },
];
