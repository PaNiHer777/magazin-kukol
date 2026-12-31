// 15 сменных гача-лиц для куколок (чистая векторная SVG-графика)
// Каждое лицо имеет мягкую маску цвета кожи куклы (#fffaf8), которая чисто перекрывает базовые глаза и рот,
// при этом слой лица (zIndex: 12) всегда лежит под чёлкой причёски (zIndex: 30) и аксессуарами (zIndex: 40).

const FACE_POS = { top: 19, left: 50, width: 46, zIndex: 12 };
const SKIN_MASK = `<ellipse cx="90" cy="54" rx="89" ry="50" fill="#fffaf8"/>`;

export const FACE_WARDROBE_ITEMS = [
  {
    id: 'face_hearts_pink',
    name: 'Влюблённые сердечки',
    category: 'face',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <!-- Брови -->
      <path d="M28 24 Q46 16 64 23" fill="none" stroke="#b55b80" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 23 Q134 16 152 24" fill="none" stroke="#b55b80" stroke-width="4" stroke-linecap="round"/>
      <!-- Левый глаз -->
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#8a3d5e" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="#ff7db5"/>
      <ellipse cx="48" cy="58" rx="12" ry="12" fill="#ffc4df"/>
      <path d="M48 48 C45 43 38 45 40 51 C42 56 48 59 48 59 C48 59 54 56 56 51 C58 45 51 43 48 48 Z" fill="#ff3e8a"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <circle cx="56" cy="60" r="2.6" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#6b2345" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Правый глаз -->
      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#8a3d5e" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="#ff7db5"/>
      <ellipse cx="132" cy="58" rx="12" ry="12" fill="#ffc4df"/>
      <path d="M132 48 C129 43 122 45 124 51 C126 56 132 59 132 59 C132 59 138 56 140 51 C142 45 135 43 132 48 Z" fill="#ff3e8a"/>
      <circle cx="124" cy="44" r="5" fill="#ffffff"/>
      <circle cx="140" cy="60" r="2.6" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#6b2345" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Румянец и рот -->
      <ellipse cx="32" cy="76" rx="13" ry="6.5" fill="#ff9ec4" opacity="0.65"/>
      <ellipse cx="148" cy="76" rx="13" ry="6.5" fill="#ff9ec4" opacity="0.65"/>
      <path d="M81 80 Q90 92 99 80 Z" fill="#ff7aa8" stroke="#9e4268" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'face_starry_blue',
    name: 'Сияющие звёздочки',
    category: 'face',
    colors: ['blue', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M30 22 Q48 14 66 22" fill="none" stroke="#5c6fa8" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 22 Q132 14 150 22" fill="none" stroke="#5c6fa8" stroke-width="4" stroke-linecap="round"/>
      <!-- Левый глаз -->
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#3c4c7d" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="#5da9ff"/>
      <ellipse cx="48" cy="60" rx="12" ry="10" fill="#bce6ff"/>
      <polygon points="48,42 51,50 59,50 53,55 55,63 48,58 41,63 43,55 37,50 45,50" fill="#fff59d"/>
      <circle cx="39" cy="43" r="4.8" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#2c355c" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Правый глаз -->
      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#3c4c7d" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="#5da9ff"/>
      <ellipse cx="132" cy="60" rx="12" ry="10" fill="#bce6ff"/>
      <polygon points="132,42 135,50 143,50 137,55 139,63 132,58 125,63 127,55 121,50 129,50" fill="#fff59d"/>
      <circle cx="123" cy="43" r="4.8" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#2c355c" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffb0cf" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffb0cf" opacity="0.6"/>
      <path d="M78 78 Q90 95 102 78 Q90 82 78 78 Z" fill="#ff85ad" stroke="#8a3d5e" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'face_happy_wink',
    name: 'Весёлое подмигивание',
    category: 'face',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'casual'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M30 22 Q48 15 64 23" fill="none" stroke="#9e5b72" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 26 Q134 18 150 26" fill="none" stroke="#9e5b72" stroke-width="4" stroke-linecap="round"/>
      <!-- Открытый левый глаз -->
      <ellipse cx="48" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#6b344d" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="17" fill="#c084fc"/>
      <ellipse cx="48" cy="60" rx="11" ry="9" fill="#f3d4ff"/>
      <circle cx="48" cy="52" r="6" fill="#5b21b6"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <circle cx="55" cy="59" r="2.5" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#4c1d3d" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Подмигивающий правый глаз -->
      <path d="M112 52 Q132 34 152 52" fill="none" stroke="#4c1d3d" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M148 48 L158 43" fill="none" stroke="#4c1d3d" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ff9cc4" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ff9cc4" opacity="0.6"/>
      <path d="M78 78 Q90 93 102 78" fill="#ff85ad" stroke="#8a3d5e" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'face_cat_smile',
    name: 'Кошачья улыбка :3',
    category: 'face',
    colors: ['purple', 'pink'],
    styles: ['animal', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M32 24 Q48 18 64 25" fill="none" stroke="#7d4a8a" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 25 Q132 18 148 24" fill="none" stroke="#7d4a8a" stroke-width="4" stroke-linecap="round"/>
      <!-- Кошачьи глаза -->
      <ellipse cx="48" cy="52" rx="21" ry="21" fill="#ffffff" stroke="#5b3469" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="16" fill="#a855f7"/>
      <ellipse cx="48" cy="54" rx="4.5" ry="13" fill="#3b0764"/>
      <circle cx="40" cy="45" r="4.8" fill="#ffffff"/>
      <circle cx="55" cy="60" r="2.5" fill="#ffffff"/>
      <path d="M23 43 Q48 24 72 46" fill="none" stroke="#3b1b47" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="21" ry="21" fill="#ffffff" stroke="#5b3469" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="16" fill="#a855f7"/>
      <ellipse cx="132" cy="54" rx="4.5" ry="13" fill="#3b0764"/>
      <circle cx="124" cy="45" r="4.8" fill="#ffffff"/>
      <circle cx="139" cy="60" r="2.5" fill="#ffffff"/>
      <path d="M108 46 Q132 24 157 43" fill="none" stroke="#3b1b47" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffb3d9" opacity="0.65"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffb3d9" opacity="0.65"/>
      <!-- Кошачий рот :3 -->
      <path d="M76 80 Q83 89 90 81 Q97 89 104 80" fill="none" stroke="#8a3d5e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'face_shy_blush',
    name: 'Стеснительный румянец',
    category: 'face',
    colors: ['pink', 'pastel'],
    styles: ['pastel', 'cozy'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <!-- Смущённые брови домиком -->
      <path d="M30 28 Q48 24 64 19" fill="none" stroke="#a8627a" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M116 19 Q132 24 150 28" fill="none" stroke="#a8627a" stroke-width="3.8" stroke-linecap="round"/>
      <!-- Глаза с взглядом в сторону -->
      <ellipse cx="48" cy="54" rx="20" ry="20" fill="#ffffff" stroke="#8a4b64" stroke-width="2.5"/>
      <ellipse cx="52" cy="56" rx="13" ry="15" fill="#ff9bc0"/>
      <circle cx="52" cy="56" r="6" fill="#9e325e"/>
      <circle cx="44" cy="48" r="4.5" fill="#ffffff"/>
      <path d="M26 46 Q48 28 70 46" fill="none" stroke="#6b2d47" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="132" cy="54" rx="20" ry="20" fill="#ffffff" stroke="#8a4b64" stroke-width="2.5"/>
      <ellipse cx="136" cy="56" rx="13" ry="15" fill="#ff9bc0"/>
      <circle cx="136" cy="56" r="6" fill="#9e325e"/>
      <circle cx="128" cy="48" r="4.5" fill="#ffffff"/>
      <path d="M110 46 Q132 28 154 46" fill="none" stroke="#6b2d47" stroke-width="6" stroke-linecap="round"/>
      <!-- Яркий румянец с чёрточками -->
      <ellipse cx="34" cy="76" rx="17" ry="8" fill="#ff7db0" opacity="0.55"/>
      <ellipse cx="146" cy="76" rx="17" ry="8" fill="#ff7db0" opacity="0.55"/>
      <path d="M26 78 L30 73 M34 78 L38 73 M142 78 L146 73 M150 78 L154 73" stroke="#e04e85" stroke-width="2" stroke-linecap="round"/>
      <path d="M84 82 Q90 87 96 82" fill="none" stroke="#9e4268" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'face_sleepy_pastel',
    name: 'Сонная лапочка',
    category: 'face',
    colors: ['blue', 'pastel'],
    styles: ['cozy', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M32 26 Q48 24 64 26" fill="none" stroke="#7d84b2" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M116 26 Q132 24 148 26" fill="none" stroke="#7d84b2" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Полуприкрытые сонные глаза -->
      <path d="M28 50 Q48 48 68 50 A20 18 0 0 1 28 50 Z" fill="#ffffff" stroke="#5d6391" stroke-width="2.5"/>
      <path d="M34 50 Q48 49 62 50 A14 14 0 0 1 34 50 Z" fill="#93c5fd"/>
      <circle cx="48" cy="56" r="5" fill="#3b4d82"/>
      <circle cx="41" cy="53" r="3" fill="#ffffff"/>
      <path d="M24 49 Q48 45 72 49" fill="none" stroke="#3c426b" stroke-width="6" stroke-linecap="round"/>

      <path d="M112 50 Q132 48 152 50 A20 18 0 0 1 112 50 Z" fill="#ffffff" stroke="#5d6391" stroke-width="2.5"/>
      <path d="M118 50 Q132 49 146 50 A14 14 0 0 1 118 50 Z" fill="#93c5fd"/>
      <circle cx="132" cy="56" r="5" fill="#3b4d82"/>
      <circle cx="125" cy="53" r="3" fill="#ffffff"/>
      <path d="M108 49 Q132 45 156 49" fill="none" stroke="#3c426b" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffc2dc" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffc2dc" opacity="0.6"/>
      <ellipse cx="90" cy="83" rx="6" ry="5" fill="#ff9eb8" stroke="#8a4b64" stroke-width="2.2"/>
    </svg>`,
  },
  {
    id: 'face_surprised_sparkle',
    name: 'Удивлённый восторг',
    category: 'face',
    colors: ['green', 'pastel'],
    styles: ['cute', 'casual'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M32 18 Q48 10 64 18" fill="none" stroke="#4d8a6f" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 18 Q132 10 148 18" fill="none" stroke="#4d8a6f" stroke-width="4" stroke-linecap="round"/>
      <!-- Широко распахнутые изумрудные глаза -->
      <circle cx="48" cy="52" r="22" fill="#ffffff" stroke="#2d6650" stroke-width="2.5"/>
      <circle cx="48" cy="53" r="16" fill="#4ade80"/>
      <circle cx="48" cy="55" r="10" fill="#bbf7d0"/>
      <circle cx="48" cy="52" r="6" fill="#166534"/>
      <circle cx="39" cy="43" r="5.5" fill="#ffffff"/>
      <circle cx="56" cy="59" r="3" fill="#ffffff"/>
      <path d="M24 42 Q48 18 72 42" fill="none" stroke="#1f4d3b" stroke-width="6.5" stroke-linecap="round"/>

      <circle cx="132" cy="52" r="22" fill="#ffffff" stroke="#2d6650" stroke-width="2.5"/>
      <circle cx="132" cy="53" r="16" fill="#4ade80"/>
      <circle cx="132" cy="55" r="10" fill="#bbf7d0"/>
      <circle cx="132" cy="52" r="6" fill="#166534"/>
      <circle cx="123" cy="43" r="5.5" fill="#ffffff"/>
      <circle cx="140" cy="59" r="3" fill="#ffffff"/>
      <path d="M108 42 Q132 18 156 42" fill="none" stroke="#1f4d3b" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="30" cy="78" rx="11" ry="5.5" fill="#ffb3c9" opacity="0.6"/>
      <ellipse cx="150" cy="78" rx="11" ry="5.5" fill="#ffb3c9" opacity="0.6"/>
      <ellipse cx="90" cy="83" rx="7.5" ry="9" fill="#ff7aa2" stroke="#8a3d5e" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'face_smirk_goth',
    name: 'Дерзкая ухмылка',
    category: 'face',
    colors: ['red', 'black'],
    styles: ['gothic'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <!-- Дерзкие брови -->
      <path d="M26 22 L66 30" fill="none" stroke="#2d1924" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M154 22 L114 30" fill="none" stroke="#2d1924" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Алые глаза с острыми стрелками -->
      <ellipse cx="48" cy="54" rx="21" ry="18" fill="#ffffff" stroke="#1f141c" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="14" ry="15" fill="#ef4444"/>
      <circle cx="48" cy="54" r="6" fill="#450a0a"/>
      <circle cx="41" cy="47" r="4" fill="#ffffff"/>
      <path d="M20 42 L32 42 Q48 34 70 46" fill="none" stroke="#140c12" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="132" cy="54" rx="21" ry="18" fill="#ffffff" stroke="#1f141c" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="14" ry="15" fill="#ef4444"/>
      <circle cx="132" cy="54" r="6" fill="#450a0a"/>
      <circle cx="125" cy="47" r="4" fill="#ffffff"/>
      <path d="M160 42 L148 42 Q132 34 110 46" fill="none" stroke="#140c12" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="32" cy="76" rx="11" ry="5" fill="#f48fb1" opacity="0.45"/>
      <ellipse cx="148" cy="76" rx="11" ry="5" fill="#f48fb1" opacity="0.45"/>
      <!-- Ухмылка -->
      <path d="M78 83 Q92 85 104 75" fill="none" stroke="#3b1929" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'face_cool_serious',
    name: 'Взгляд воительницы',
    category: 'face',
    colors: ['purple', 'black'],
    styles: ['gothic', 'sporty'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M26 24 L66 28" fill="none" stroke="#322347" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M154 24 L114 28" fill="none" stroke="#322347" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Фиолетовые решительные глаза -->
      <ellipse cx="48" cy="54" rx="21" ry="17" fill="#ffffff" stroke="#241838" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="13" ry="14" fill="#7c3aed"/>
      <ellipse cx="48" cy="58" rx="9" ry="7" fill="#c4b5fd"/>
      <circle cx="48" cy="53" r="5.5" fill="#1e1038"/>
      <circle cx="41" cy="47" r="4" fill="#ffffff"/>
      <path d="M22 44 Q48 34 72 45" fill="none" stroke="#1e1038" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="132" cy="54" rx="21" ry="17" fill="#ffffff" stroke="#241838" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="13" ry="14" fill="#7c3aed"/>
      <ellipse cx="132" cy="58" rx="9" ry="7" fill="#c4b5fd"/>
      <circle cx="132" cy="53" r="5.5" fill="#1e1038"/>
      <circle cx="125" cy="47" r="4" fill="#ffffff"/>
      <path d="M108 45 Q132 34 158 44" fill="none" stroke="#1e1038" stroke-width="6.5" stroke-linecap="round"/>

      <path d="M81 82 Q90 80 99 82" fill="none" stroke="#4c2d5c" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'face_tears_joy',
    name: 'Слёзки радости',
    category: 'face',
    colors: ['blue', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M30 24 Q48 18 64 22" fill="none" stroke="#5b72a6" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 22 Q132 18 150 24" fill="none" stroke="#5b72a6" stroke-width="4" stroke-linecap="round"/>
      <!-- Счастливые прищуренные глаза -->
      <path d="M26 52 Q48 30 70 52" fill="none" stroke="#3c4f7a" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M110 52 Q132 30 154 52" fill="none" stroke="#3c4f7a" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Блестящие капельки радости -->
      <path d="M24 58 C18 66 22 74 28 72 C34 70 30 62 24 58 Z" fill="#7dd3fc" stroke="#38bdf8" stroke-width="2"/>
      <path d="M156 58 C162 66 158 74 152 72 C146 70 150 62 156 58 Z" fill="#7dd3fc" stroke="#38bdf8" stroke-width="2"/>
      <ellipse cx="38" cy="76" rx="12" ry="6" fill="#ff9ec4" opacity="0.65"/>
      <ellipse cx="142" cy="76" rx="12" ry="6" fill="#ff9ec4" opacity="0.65"/>
      <path d="M77 75 Q90 95 103 75 Z" fill="#ff7aa8" stroke="#8a3d5e" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'face_sweet_smile',
    name: 'Нежная улыбка',
    category: 'face',
    colors: ['pink', 'white'],
    styles: ['pastel', 'cozy'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M32 23 Q48 18 64 23" fill="none" stroke="#a66876" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M116 23 Q132 18 148 23" fill="none" stroke="#a66876" stroke-width="3.8" stroke-linecap="round"/>
      <!-- Тёплые медово-карие глаза -->
      <ellipse cx="48" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#7d4a57" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="17" fill="#d9916a"/>
      <ellipse cx="48" cy="60" rx="11" ry="9" fill="#ffe1c4"/>
      <circle cx="48" cy="52" r="6" fill="#6b341e"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <circle cx="55" cy="59" r="2.5" fill="#ffffff"/>
      <path d="M25 44 Q48 24 71 44" fill="none" stroke="#5e2e20" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="132" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#7d4a57" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="17" fill="#d9916a"/>
      <ellipse cx="132" cy="60" rx="11" ry="9" fill="#ffe1c4"/>
      <circle cx="132" cy="52" r="6" fill="#6b341e"/>
      <circle cx="124" cy="44" r="5" fill="#ffffff"/>
      <circle cx="139" cy="59" r="2.5" fill="#ffffff"/>
      <path d="M109 44 Q132 24 155 44" fill="none" stroke="#5e2e20" stroke-width="6" stroke-linecap="round"/>

      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffb3c6" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffb3c6" opacity="0.6"/>
      <path d="M80 79 Q90 89 100 79" fill="none" stroke="#9e4860" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'face_strawberry_pop',
    name: 'Клубничный огонёк',
    category: 'face',
    colors: ['red', 'pink'],
    styles: ['strawberry', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M30 22 Q48 15 64 22" fill="none" stroke="#b8324c" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 22 Q132 15 150 22" fill="none" stroke="#b8324c" stroke-width="4" stroke-linecap="round"/>
      <!-- Рубиново-клубничные глаза -->
      <ellipse cx="48" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#8c1c35" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="17" fill="#ff4d6d"/>
      <ellipse cx="48" cy="60" rx="11" ry="9" fill="#ffb3c1"/>
      <circle cx="48" cy="52" r="5.5" fill="#7a0e24"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <circle cx="56" cy="48" r="2.2" fill="#fff0f3"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#6b1025" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="132" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#8c1c35" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="17" fill="#ff4d6d"/>
      <ellipse cx="132" cy="60" rx="11" ry="9" fill="#ffb3c1"/>
      <circle cx="132" cy="52" r="5.5" fill="#7a0e24"/>
      <circle cx="124" cy="44" r="5" fill="#ffffff"/>
      <circle cx="140" cy="48" r="2.2" fill="#fff0f3"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#6b1025" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="32" cy="76" rx="13" ry="6" fill="#ff758f" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="13" ry="6" fill="#ff758f" opacity="0.6"/>
      <path d="M81 79 Q90 91 99 79 Z" fill="#ff4d6d" stroke="#8c1c35" stroke-width="2.4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'face_cheeky_tongue',
    name: 'Озорной язычок',
    category: 'face',
    colors: ['rainbow', 'pink'],
    styles: ['cute', 'sporty'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M30 22 Q48 16 64 24" fill="none" stroke="#8a4b78" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 24 Q132 16 150 22" fill="none" stroke="#8a4b78" stroke-width="4" stroke-linecap="round"/>
      <!-- Разноцветные гача-глаза (гетерохромия: голубой и розовый) -->
      <ellipse cx="48" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#5c2d5e" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="17" fill="#38bdf8"/>
      <ellipse cx="48" cy="60" rx="11" ry="9" fill="#bae6fd"/>
      <circle cx="48" cy="52" r="5.5" fill="#0369a1"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#3b1d45" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="132" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#5c2d5e" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="17" fill="#f472b6"/>
      <ellipse cx="132" cy="60" rx="11" ry="9" fill="#fbcfe8"/>
      <circle cx="132" cy="52" r="5.5" fill="#9d174d"/>
      <circle cx="124" cy="44" r="5" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#3b1d45" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ff9ec4" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ff9ec4" opacity="0.6"/>
      <!-- Озорной язычок -->
      <path d="M77 78 Q90 84 103 78" fill="none" stroke="#8a3d5e" stroke-width="3" stroke-linecap="round"/>
      <path d="M84 80 Q90 98 97 80 Z" fill="#ff6b9d" stroke="#8a3d5e" stroke-width="2.2"/>
    </svg>`,
  },
  {
    id: 'face_angel_closed',
    name: 'Ангельская улыбка',
    category: 'face',
    colors: ['white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M32 24 Q48 18 64 24" fill="none" stroke="#b37a95" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M116 24 Q132 18 148 24" fill="none" stroke="#b37a95" stroke-width="3.6" stroke-linecap="round"/>
      <!-- Нежные закрытые дуги с ресничками -->
      <path d="M26 54 Q48 34 70 54" fill="none" stroke="#7d4160" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M28 50 L20 45 M68 50 L74 46" fill="none" stroke="#7d4160" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M110 54 Q132 34 154 54" fill="none" stroke="#7d4160" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M152 50 L160 45 M112 50 L106 46" fill="none" stroke="#7d4160" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="34" cy="74" rx="13" ry="6.5" fill="#ffb8d4" opacity="0.65"/>
      <ellipse cx="146" cy="74" rx="13" ry="6.5" fill="#ffb8d4" opacity="0.65"/>
      <path d="M81 80 Q90 89 99 80" fill="none" stroke="#9e4d70" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'face_dark_vampire',
    name: 'Загадочный клычок',
    category: 'face',
    colors: ['black', 'purple', 'red'],
    styles: ['gothic'],
    pos: { ...FACE_POS },
    svg: `<svg viewBox="0 0 180 104" xmlns="http://www.w3.org/2000/svg">
      ${SKIN_MASK}
      <path d="M28 24 Q48 20 66 28" fill="none" stroke="#2d1936" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 28 Q132 20 152 24" fill="none" stroke="#2d1936" stroke-width="4" stroke-linecap="round"/>
      <!-- Тёмно-рубиновые вампирские глаза -->
      <ellipse cx="48" cy="53" rx="21" ry="20" fill="#ffffff" stroke="#1f1126" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="16" fill="#be123c"/>
      <ellipse cx="48" cy="54" rx="4" ry="12" fill="#1a0510"/>
      <circle cx="40" cy="46" r="4.5" fill="#ffffff"/>
      <path d="M22 44 Q48 26 72 45" fill="none" stroke="#1a091f" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="132" cy="53" rx="21" ry="20" fill="#ffffff" stroke="#1f1126" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="16" fill="#be123c"/>
      <ellipse cx="132" cy="54" rx="4" ry="12" fill="#1a0510"/>
      <circle cx="124" cy="46" r="4.5" fill="#ffffff"/>
      <path d="M108 45 Q132 26 158 44" fill="none" stroke="#1a091f" stroke-width="6.5" stroke-linecap="round"/>

      <ellipse cx="32" cy="76" rx="11" ry="5" fill="#d8b4fe" opacity="0.5"/>
      <ellipse cx="148" cy="76" rx="11" ry="5" fill="#d8b4fe" opacity="0.5"/>
      <!-- Улыбка с милым клычком -->
      <path d="M77 80 Q90 88 103 80" fill="none" stroke="#3b122c" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="94,82 99,82 97,90" fill="#ffffff" stroke="#3b122c" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`,
  },
];
