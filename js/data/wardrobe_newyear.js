// Новогодний комплект для магазина кукол (все 8 категорий) + 8 новых пар обуви
// Чистая векторная аниме/гача-графика (SVG)

const FACE_POS = { top: 19, left: 50, width: 46, zIndex: 12 };
const SKIN_MASK = `<ellipse cx="90" cy="54" rx="89" ry="50" fill="#fffaf8"/>`;

export const NEWYEAR_AND_SHOES_ITEMS = [
  // ================= НОВОГОДНИЕ ПРИЧЁСКИ (+2 -> 16) =================
  {
    id: 'hair_snow_maiden_braid',
    name: 'Снежная коса Снегурочки',
    category: 'hair',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { top: 2, left: 50, width: 76, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 215" xmlns="http://www.w3.org/2000/svg">
      <!-- Длинная светло-ледяная коса сбоку -->
      <path d="M150 94 C176 112 184 152 174 196 C168 206 154 204 150 192 C146 164 148 134 140 112 Z" fill="#e6f5ff" stroke="#5a88b5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M154 122 Q166 130 176 122 M154 148 Q166 156 176 148 M152 172 Q164 180 174 172" fill="none" stroke="#85b7e0" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Голубой бантик на конце косы -->
      <path d="M162 186 L146 178 L146 196 Z M162 186 L178 178 L178 196 Z" fill="#60a5fa" stroke="#2d5f9e" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="162" cy="186" r="5" fill="#ffffff" stroke="#2d5f9e" stroke-width="2.5"/>
      <!-- Верх волос и пушистая чёлка -->
      <path d="M46 84 C42 28 76 10 110 10 C144 10 178 28 174 84 C170 106 162 120 152 124 C158 94 152 68 142 62 C134 80 124 84 120 66 C114 84 104 84 98 66 C94 84 84 80 76 62 C66 68 60 94 66 124 C56 120 50 106 46 84 Z" fill="#f0f9ff" stroke="#5a88b5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 34 Q110 22 146 34" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
      <!-- Снежинка в волосах -->
      <path d="M62 42 L62 56 M55 49 L69 49 M57 44 L67 54 M67 44 L57 54" stroke="#60a5fa" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_holiday_curls_bow',
    name: 'Новогодние локоны с бантом',
    category: 'hair',
    colors: ['red', 'white', 'pastel'],
    styles: ['winter', 'cozy', 'cute'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Пышные каштановые локоны -->
      <path d="M46 72 C24 94 20 144 38 178 C52 192 68 178 66 152 C64 126 56 102 64 84 Z" fill="#9c5a44" stroke="#592c20" stroke-width="4" stroke-linejoin="round"/>
      <path d="M174 72 C196 94 200 144 182 178 C168 192 152 178 154 152 C156 126 164 102 156 84 Z" fill="#9c5a44" stroke="#592c20" stroke-width="4" stroke-linejoin="round"/>
      <path d="M48 84 C44 28 78 10 110 10 C142 10 176 28 172 84 C168 104 160 118 152 122 C158 92 152 68 142 62 C136 78 126 84 122 66 C116 84 104 84 98 66 C94 84 84 78 78 62 C68 68 62 92 68 122 C60 118 52 104 48 84 Z" fill="#b36b52" stroke="#592c20" stroke-width="4" stroke-linejoin="round"/>
      <!-- Красный новогодний бантик сверху -->
      <path d="M110 20 L84 8 L88 30 Z M110 20 L136 8 L132 30 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="110" cy="20" r="7" fill="#fde047" stroke="#8c1c2a" stroke-width="2.5"/>
    </svg>`,
  },

  // ================= НОВОГОДНИЕ ЛИЦА (+2 -> 17) =================
  {
    id: 'face_snowflake_eyes',
    name: 'Снежные глазки-снежинки',
    category: 'face',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M30 22 Q48 15 64 22" fill="none" stroke="#5b8cc4" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 22 Q132 15 150 22" fill="none" stroke="#5b8cc4" stroke-width="4" stroke-linecap="round"/>
      <!-- Левый ледяной глаз со снежинкой -->
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#3b6ea5" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="#60a5fa"/>
      <ellipse cx="48" cy="60" rx="12" ry="10" fill="#dbeafe"/>
      <path d="M48 45 L48 61 M40 53 L56 53 M42 47 L54 59 M54 47 L42 59" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="39" cy="43" r="4.5" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#254d7a" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Правый ледяной глаз со снежинкой -->
      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#3b6ea5" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="#60a5fa"/>
      <ellipse cx="132" cy="60" rx="12" ry="10" fill="#dbeafe"/>
      <path d="M132 45 L132 61 M124 53 L140 53 M126 47 L138 59 M138 47 L126 59" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="123" cy="43" r="4.5" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#254d7a" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Морозный румянец -->
      <ellipse cx="32" cy="76" rx="14" ry="6.5" fill="#ff9ec4" opacity="0.7"/>
      <ellipse cx="148" cy="76" rx="14" ry="6.5" fill="#ff9ec4" opacity="0.7"/>
      <path d="M80 79 Q90 90 100 79" fill="none" stroke="#8a3d5e" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'face_holiday_sparkle',
    name: 'Праздничный огонёк',
    category: 'face',
    colors: ['red', 'green', 'pastel'],
    styles: ['winter', 'cute', 'cozy'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M30 22 Q48 14 64 22" fill="none" stroke="#9e4838" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 22 Q132 14 150 22" fill="none" stroke="#9e4838" stroke-width="4" stroke-linecap="round"/>
      <!-- Золотисто-изумрудные праздничные глаза -->
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#5c2d24" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="#22c55e"/>
      <ellipse cx="48" cy="60" rx="12" ry="10" fill="#fef08a"/>
      <circle cx="48" cy="52" r="5.5" fill="#14532d"/>
      <polygon points="56,42 58,47 63,49 58,51 56,56 54,51 49,49 54,47" fill="#ffffff"/>
      <circle cx="39" cy="44" r="4.8" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#451e18" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#5c2d24" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="#22c55e"/>
      <ellipse cx="132" cy="60" rx="12" ry="10" fill="#fef08a"/>
      <circle cx="132" cy="52" r="5.5" fill="#14532d"/>
      <polygon points="140,42 142,47 147,49 142,51 140,56 138,51 133,49 138,47" fill="#ffffff"/>
      <circle cx="123" cy="44" r="4.8" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#451e18" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="32" cy="76" rx="13" ry="6.5" fill="#ff8fa3" opacity="0.65"/>
      <ellipse cx="148" cy="76" rx="13" ry="6.5" fill="#ff8fa3" opacity="0.65"/>
      <path d="M77 77 Q90 94 103 77 Z" fill="#ff6b8a" stroke="#8a3048" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },

  // ================= НОВОГОДНИЕ ПЛАТЬЯ (+2 -> 16) =================
  {
    id: 'outfit_snow_maiden',
    name: 'Платье Снегурочки',
    category: 'outfit',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { top: 40, left: 50, width: 64, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 210" xmlns="http://www.w3.org/2000/svg">
      <!-- Нежно-голубая шубка-платье -->
      <path d="M56 26 L124 26 L138 74 L162 178 Q90 198 18 178 L42 74 Z" fill="#93c5fd" stroke="#3b6ea5" stroke-width="4" stroke-linejoin="round"/>
      <!-- Белая меховая центральная полоса -->
      <rect x="78" y="26" width="24" height="156" rx="10" fill="#ffffff" stroke="#60a5fa" stroke-width="3"/>
      <!-- Белый меховой воротник -->
      <path d="M46 28 Q90 48 134 28 Q128 10 90 16 Q52 10 46 28 Z" fill="#ffffff" stroke="#5a88b5" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Меховой подол -->
      <path d="M16 176 Q40 164 64 176 Q90 164 116 176 Q140 164 164 176 Q162 192 140 194 Q90 202 40 194 Q18 192 16 176 Z" fill="#ffffff" stroke="#5a88b5" stroke-width="3.5"/>
      <!-- Снежинки -->
      <path d="M54 128 L54 144 M46 136 L62 136 M126 128 L126 144 M118 136 L134 136" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'outfit_santa_dress',
    name: 'Платье-шубка Санты',
    category: 'outfit',
    colors: ['red', 'white'],
    styles: ['winter', 'cute', 'cozy'],
    pos: { top: 40, left: 50, width: 64, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 210" xmlns="http://www.w3.org/2000/svg">
      <!-- Алое платье Санты -->
      <path d="M56 26 L124 26 L136 78 L160 176 Q90 196 20 176 L44 78 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="4" stroke-linejoin="round"/>
      <!-- Белый пушистый воротник и помпоны -->
      <path d="M46 28 Q90 48 134 28 Q128 12 90 16 Q52 12 46 28 Z" fill="#ffffff" stroke="#b85a6a" stroke-width="3.5"/>
      <circle cx="80" cy="48" r="6" fill="#ffffff" stroke="#b85a6a" stroke-width="2"/>
      <circle cx="100" cy="48" r="6" fill="#ffffff" stroke="#b85a6a" stroke-width="2"/>
      <!-- Чёрный пояс с золотой пряжкой -->
      <rect x="44" y="80" width="92" height="16" rx="4" fill="#261c24" stroke="#120c10" stroke-width="3"/>
      <rect x="78" y="76" width="24" height="24" rx="5" fill="#fde047" stroke="#a16207" stroke-width="3.5"/>
      <rect x="85" y="83" width="10" height="10" rx="2" fill="#261c24"/>
      <!-- Белая меховая кайма снизу -->
      <path d="M18 174 Q45 164 72 174 Q90 164 108 174 Q135 164 162 174 Q160 190 138 192 Q90 200 42 192 Q20 190 18 174 Z" fill="#ffffff" stroke="#b85a6a" stroke-width="3.5"/>
    </svg>`,
  },

  // ================= НОВОГОДНИЕ КОФТЫ (+2 -> 21) =================
  {
    id: 'top_ny_reindeer_sweater',
    name: 'Новогодний свитер с оленем',
    category: 'top',
    colors: ['red', 'green', 'white'],
    styles: ['winter', 'cozy', 'animal'],
    pos: { top: 41, left: 50, width: 58, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 130" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 18 L134 18 L166 56 L146 76 L132 58 L132 114 L48 114 L48 58 L34 76 L14 56 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="4" stroke-linejoin="round"/>
      <!-- Зелёная резинка и ворот -->
      <rect x="48" y="102" width="84" height="12" rx="4" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
      <path d="M64 18 Q90 34 116 18" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
      <!-- Милый олень на груди -->
      <path d="M78 44 L72 32 M74 36 L68 38 M102 44 L108 32 M106 36 L112 38" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="90" cy="64" r="18" fill="#c28554" stroke="#6b3e1e" stroke-width="3"/>
      <circle cx="83" cy="60" r="2.8" fill="#2b1810"/><circle cx="97" cy="60" r="2.8" fill="#2b1810"/>
      <circle cx="90" cy="69" r="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'top_winter_fur_cardigan',
    name: 'Зимний меховой кардиган',
    category: 'top',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'cozy', 'pastel'],
    pos: { top: 41, left: 50, width: 58, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 130" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 18 L134 18 L166 56 L146 76 L132 58 L132 114 L48 114 L48 58 L34 76 L14 56 Z" fill="#bae6fd" stroke="#3b6ea5" stroke-width="4" stroke-linejoin="round"/>
      <rect x="78" y="20" width="24" height="94" fill="#ffffff" stroke="#60a5fa" stroke-width="3"/>
      <circle cx="90" cy="44" r="4" fill="#60a5fa"/><circle cx="90" cy="68" r="4" fill="#60a5fa"/><circle cx="90" cy="92" r="4" fill="#60a5fa"/>
      <path d="M64 46 L64 58 M58 52 L70 52 M116 46 L116 58 M110 52 L122 52" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  // ================= НОВОГОДНИЕ ЮБКИ (+2 -> 21) =================
  {
    id: 'skirt_santa_fur',
    name: 'Новогодняя юбка Санты',
    category: 'skirt',
    colors: ['red', 'white'],
    styles: ['winter', 'cute'],
    pos: { top: 61, left: 50, width: 54, zIndex: 18 },
    svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 12 L124 12 L146 80 Q80 94 14 80 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M12 76 Q38 66 64 76 Q80 68 96 76 Q122 66 148 76 Q146 90 124 92 Q80 98 36 92 Q14 90 12 76 Z" fill="#ffffff" stroke="#b85a6a" stroke-width="3.5"/>
      <rect x="34" y="10" width="92" height="14" rx="4" fill="#261c24" stroke="#120c10" stroke-width="3"/>
      <rect x="70" y="7" width="20" height="20" rx="4" fill="#fde047" stroke="#a16207" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'skirt_snowflake_tulle',
    name: 'Зимняя юбка со снежинками',
    category: 'skirt',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { top: 61, left: 50, width: 56, zIndex: 18 },
    svg: `<svg viewBox="0 0 160 104" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 12 L124 12 L148 82 Q122 94 100 84 Q80 96 60 84 Q38 94 12 82 Z" fill="#93c5fd" stroke="#3b6ea5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M40 12 L120 12 L134 56 Q80 68 26 56 Z" fill="#dbeafe" opacity="0.75"/>
      <path d="M54 44 L54 58 M47 51 L61 51 M106 44 L106 58 M99 51 L113 51 M80 64 L80 78 M73 71 L87 71" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },

  // ================= 8 НОВЫХ ПАР ОБУВИ (+8 -> 20) =================
  // --- 4 зимне-новогодних ---
  {
    id: 'shoes_santa_boots',
    name: 'Сапожки Санты с мехом',
    category: 'shoes',
    colors: ['red', 'white'],
    styles: ['winter', 'cute', 'cozy'],
    pos: { top: 75, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 22 L66 22 L70 86 Q44 94 18 86 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 22 L138 22 L142 86 Q116 94 90 86 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="4" stroke-linejoin="round"/>
      <rect x="18" y="12" width="52" height="16" rx="8" fill="#ffffff" stroke="#b85a6a" stroke-width="3.5"/>
      <rect x="90" y="12" width="52" height="16" rx="8" fill="#ffffff" stroke="#b85a6a" stroke-width="3.5"/>
      <rect x="20" y="84" width="48" height="10" rx="4" fill="#261c24"/>
      <rect x="92" y="84" width="48" height="10" rx="4" fill="#261c24"/>
    </svg>`,
  },
  {
    id: 'shoes_snow_maiden_heels',
    name: 'Ледяные туфельки Снегурочки',
    category: 'shoes',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { top: 76, left: 50, width: 45, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 14 L64 14 L68 78 Q44 88 20 78 Z" fill="#e0f2fe" stroke="#3b6ea5" stroke-width="3.5"/>
      <path d="M96 14 L136 14 L140 78 Q116 88 92 78 Z" fill="#e0f2fe" stroke="#3b6ea5" stroke-width="3.5"/>
      <path d="M20 56 L68 56 L70 84 Q44 92 18 84 Z" fill="#60a5fa" stroke="#254d7a" stroke-width="4"/>
      <path d="M92 56 L140 56 L142 84 Q116 92 90 84 Z" fill="#60a5fa" stroke="#254d7a" stroke-width="4"/>
      <path d="M44 64 L44 76 M38 70 L50 70 M116 64 L116 76 M110 70 L122 70" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'shoes_pink_uggs',
    name: 'Уютные розовые угги',
    category: 'shoes',
    colors: ['pink', 'white', 'pastel'],
    styles: ['winter', 'cozy', 'cute'],
    pos: { top: 76, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 22 L66 22 L70 84 Q44 92 16 84 Z" fill="#f9a8d4" stroke="#9d4170" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 22 L140 22 L144 84 Q116 92 90 84 Z" fill="#f9a8d4" stroke="#9d4170" stroke-width="4" stroke-linejoin="round"/>
      <rect x="16" y="14" width="54" height="16" rx="8" fill="#fff5f8" stroke="#9d4170" stroke-width="3.5"/>
      <rect x="90" y="14" width="54" height="16" rx="8" fill="#fff5f8" stroke="#9d4170" stroke-width="3.5"/>
      <circle cx="43" cy="54" r="5" fill="#fff5f8" stroke="#9d4170" stroke-width="2"/>
      <circle cx="117" cy="54" r="5" fill="#fff5f8" stroke="#9d4170" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'shoes_ice_skates',
    name: 'Белые фигурные коньки',
    category: 'shoes',
    colors: ['white', 'blue', 'pastel'],
    styles: ['winter', 'sporty', 'pastel'],
    pos: { top: 75, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 108" xmlns="http://www.w3.org/2000/svg">
      <!-- Ботинки коньков -->
      <path d="M24 14 L64 14 L68 78 L20 78 Z" fill="#ffffff" stroke="#5a88b5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 14 L136 14 L140 78 L92 78 Z" fill="#ffffff" stroke="#5a88b5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M36 28 L52 28 M36 42 L52 42 M36 56 L52 56 M108 28 L124 28 M108 42 L124 42 M108 56 L124 56" stroke="#93c5fd" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Лезвия -->
      <path d="M16 92 L72 92 M30 78 L30 92 M58 78 L58 92" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M88 92 L144 92 M102 78 L102 92 M130 78 L130 92" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,
  },
  // --- 4 нарядных и повседневных ---
  {
    id: 'shoes_ballet_ribbons',
    name: 'Балетки с атласными лентами',
    category: 'shoes',
    colors: ['pink', 'pastel', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 75, left: 50, width: 45, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 105" xmlns="http://www.w3.org/2000/svg">
      <!-- Крест-накрест ленты -->
      <path d="M28 16 L60 44 M60 16 L28 44 M28 40 L60 66 M60 40 L28 66" stroke="#f472b6" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M100 16 L132 44 M132 16 L100 44 M100 40 L132 66 M132 40 L100 66" stroke="#f472b6" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Балетки -->
      <path d="M20 66 L68 66 L70 88 Q44 96 18 88 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M92 66 L140 66 L142 88 Q116 96 90 88 Z" fill="#fbcfe8" stroke="#9d174d" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'shoes_goth_thigh_boots',
    name: 'Готические ботфорты',
    category: 'shoes',
    colors: ['black', 'purple'],
    styles: ['gothic'],
    pos: { top: 72, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 10 L66 10 L70 104 Q44 112 18 104 Z" fill="#231c2b" stroke="#0d0912" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 10 L138 10 L142 104 Q116 112 90 104 Z" fill="#231c2b" stroke="#0d0912" stroke-width="4" stroke-linejoin="round"/>
      <path d="M34 26 L54 38 M54 26 L34 38 M34 52 L54 64 M54 52 L34 64 M106 26 L126 38 M126 26 L106 38 M106 52 L126 64 M126 52 L106 64" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
      <rect x="18" y="96" width="52" height="12" rx="4" fill="#0d0912"/>
      <rect x="90" y="96" width="52" height="12" rx="4" fill="#0d0912"/>
    </svg>`,
  },
  {
    id: 'shoes_school_loafers',
    name: 'Школьные лоферы с бантиками',
    category: 'shoes',
    colors: ['black', 'white'],
    styles: ['casual', 'cute'],
    pos: { top: 75, left: 50, width: 45, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 102" xmlns="http://www.w3.org/2000/svg">
      <!-- Белые гольфы -->
      <rect x="26" y="10" width="36" height="58" rx="6" fill="#ffffff" stroke="#8a7a85" stroke-width="3.5"/>
      <rect x="98" y="10" width="36" height="58" rx="6" fill="#ffffff" stroke="#8a7a85" stroke-width="3.5"/>
      <!-- Тёмно-коричневые/чёрные лоферы -->
      <path d="M18 64 L70 64 L72 88 Q44 96 16 88 Z" fill="#4a2c2a" stroke="#241210" stroke-width="4"/>
      <path d="M90 64 L142 64 L144 88 Q116 96 88 88 Z" fill="#4a2c2a" stroke="#241210" stroke-width="4"/>
      <circle cx="44" cy="70" r="5" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
      <circle cx="116" cy="70" r="5" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'shoes_pastel_high_tops',
    name: 'Высокие пастельные кеды',
    category: 'shoes',
    colors: ['purple', 'blue', 'pastel'],
    styles: ['sporty', 'casual', 'pastel'],
    pos: { top: 76, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 18 L66 18 L70 80 L18 80 Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 18 L138 18 L142 80 L90 80 Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="4" stroke-linejoin="round"/>
      <rect x="18" y="76" width="52" height="14" rx="6" fill="#ffffff" stroke="#5b21b6" stroke-width="3.5"/>
      <rect x="90" y="76" width="52" height="14" rx="6" fill="#ffffff" stroke="#5b21b6" stroke-width="3.5"/>
      <path d="M34 32 L54 32 M34 46 L54 46 M34 60 L54 60 M106 32 L126 32 M106 46 L126 46 M106 60 L126 60" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },

  // ================= НОВОГОДНИЕ АКСЕССУАРЫ (+3 -> 27) =================
  {
    id: 'acc_santa_hat',
    name: 'Шапка Санты с помпоном',
    category: 'accessory',
    colors: ['red', 'white'],
    styles: ['winter', 'cute', 'cozy'],
    pos: { top: 0, left: 52, width: 52, zIndex: 40 },
    svg: `<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 76 C34 22 86 8 124 30 C138 38 144 52 142 64 L118 68 C114 48 94 42 78 52 L122 76 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="4" stroke-linejoin="round"/>
      <rect x="18" y="68" width="110" height="24" rx="12" fill="#ffffff" stroke="#b85a6a" stroke-width="4"/>
      <circle cx="138" cy="64" r="14" fill="#ffffff" stroke="#b85a6a" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'acc_reindeer_antlers',
    name: 'Ободок с рожками оленя',
    category: 'accessory',
    colors: ['red', 'green', 'pastel'],
    styles: ['winter', 'animal', 'cute'],
    pos: { top: 0, left: 50, width: 52, zIndex: 40 },
    svg: `<svg viewBox="0 0 160 95" xmlns="http://www.w3.org/2000/svg">
      <!-- Ободок -->
      <path d="M30 84 Q80 46 130 84" fill="none" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>
      <!-- Рожки -->
      <path d="M52 60 L38 18 M44 36 L26 28 M48 44 L60 24" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
      <path d="M108 60 L122 18 M116 36 L134 28 M112 44 L100 24" fill="none" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
      <!-- Ягодки остролиста -->
      <ellipse cx="70" cy="62" rx="10" ry="6" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <ellipse cx="90" cy="62" rx="10" ry="6" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <circle cx="80" cy="64" r="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'acc_ice_crown',
    name: 'Ледяная корона-снежинка',
    category: 'accessory',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { top: 1, left: 50, width: 40, zIndex: 40 },
    svg: `<svg viewBox="0 0 140 85" xmlns="http://www.w3.org/2000/svg">
      <polygon points="18,70 28,28 52,50 70,12 88,50 112,28 122,70" fill="#bae6fd" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="70" cy="48" r="9" fill="#ffffff" stroke="#2563eb" stroke-width="3"/>
      <circle cx="70" cy="12" r="6" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>
      <circle cx="28" cy="28" r="5" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>
      <circle cx="112" cy="28" r="5" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>
    </svg>`,
  },

  // ================= НОВОГОДНИЕ ПРЕДМЕТЫ В РУКИ (+3 -> 16) =================
  {
    id: 'hand_gift_box',
    name: 'Праздничный подарок с бантом',
    category: 'hand',
    colors: ['red', 'green', 'white'],
    styles: ['winter', 'cute'],
    pos: { top: 52, left: 79, width: 32, zIndex: 35 },
    svg: `<svg viewBox="0 0 120 125" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="42" width="84" height="72" rx="10" fill="#ef4444" stroke="#8c1c2a" stroke-width="4"/>
      <rect x="12" y="32" width="96" height="22" rx="7" fill="#f87171" stroke="#8c1c2a" stroke-width="4"/>
      <rect x="52" y="32" width="16" height="82" fill="#fde047" stroke="#a16207" stroke-width="3"/>
      <rect x="18" y="70" width="84" height="14" fill="#fde047" stroke="#a16207" stroke-width="3"/>
      <path d="M60 32 C40 6 22 22 44 34 Z M60 32 C80 6 98 22 76 34 Z" fill="#fde047" stroke="#a16207" stroke-width="3.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'hand_candy_cane',
    name: 'Новогодний леденец-трость',
    category: 'hand',
    colors: ['red', 'white'],
    styles: ['winter', 'cute'],
    pos: { top: 34, left: 80, width: 28, zIndex: 35 },
    svg: `<svg viewBox="0 0 100 175" xmlns="http://www.w3.org/2000/svg">
      <path d="M68 158 L68 54 C68 22 26 22 26 52" fill="none" stroke="#ffffff" stroke-width="22" stroke-linecap="round"/>
      <path d="M68 158 L68 54 C68 22 26 22 26 52" fill="none" stroke="#ef4444" stroke-width="18" stroke-dasharray="16 16" stroke-linecap="round"/>
      <path d="M68 158 L68 54 C68 22 26 22 26 52" fill="none" stroke="#8c1c2a" stroke-width="4" stroke-linecap="round" opacity="0.25"/>
      <!-- Зелёный бантик -->
      <path d="M68 96 L48 86 L48 106 Z M68 96 L88 86 L88 106 Z" fill="#22c55e" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="68" cy="96" r="5" fill="#fde047" stroke="#14532d" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'hand_snow_globe',
    name: 'Волшебный снежный шар',
    category: 'hand',
    colors: ['blue', 'white', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { top: 50, left: 79, width: 32, zIndex: 35 },
    svg: `<svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="54" r="42" fill="#dbeafe" stroke="#3b6ea5" stroke-width="4"/>
      <!-- Ёлочка внутри -->
      <polygon points="60,26 42,58 78,58" fill="#22c55e" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="60,42 38,76 82,76" fill="#22c55e" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="60" cy="24" r="4" fill="#fde047"/>
      <!-- Снежинки -->
      <circle cx="38" cy="40" r="3" fill="#ffffff"/><circle cx="82" cy="38" r="3" fill="#ffffff"/>
      <circle cx="48" cy="64" r="2.5" fill="#ffffff"/><circle cx="76" cy="56" r="2.5" fill="#ffffff"/>
      <!-- Подставка -->
      <path d="M28 90 L92 90 L100 116 L20 116 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="4" stroke-linejoin="round"/>
      <rect x="38" y="98" width="44" height="10" rx="4" fill="#fde047"/>
    </svg>`,
  },
];
