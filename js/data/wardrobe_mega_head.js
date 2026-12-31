// Мега-набор головных элементов: 20 уникальных векторных причёсок + 20 сменных гача-лиц
// Чистая векторная SVG-графика в пастельном аниме/Gacha-стиле

const FACE_POS = { top: 19, left: 50, width: 46, zIndex: 12 };
const SKIN_MASK = '<ellipse cx="90" cy="54" rx="89" ry="50" fill="#fffaf8"/>';

export const MEGA_HEAD_ITEMS = [
  // ================= 20 ПРИЧЁСОК (category: 'hair') =================
  {
    id: 'mega_hair_high_ponytail',
    name: 'Высокий конский хвост',
    category: 'hair',
    colors: ['pink', 'pastel'],
    styles: ['sporty', 'cute', 'casual'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffd1e6"/>
          <stop offset="100%" stop-color="#ff8fbe"/>
        </linearGradient>
      </defs>
      <!-- Высокий хвост сзади-справа -->
      <path d="M138 22 C178 4 214 42 204 106 C198 144 176 174 156 176 C172 146 176 108 164 76 C158 58 146 44 134 38 Z" fill="url(#mh1)" stroke="#a84a74" stroke-width="4" stroke-linejoin="round"/>
      <path d="M168 48 C184 74 186 112 174 146" fill="none" stroke="#fff0f7" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
      <!-- Резинка-бант у основания хвоста -->
      <path d="M126 24 L144 14 L152 28 L136 36 Z" fill="#ff5e9c" stroke="#a84a74" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="138" cy="26" r="6" fill="#ffe6f0" stroke="#a84a74" stroke-width="2.5"/>
      <!-- Основная шапка и чёлка с вырезом под лицо -->
      <path d="M48 92 C44 34 78 14 110 14 C142 14 176 34 172 92 C168 112 162 126 154 132 C160 98 154 70 142 62 C136 82 126 86 120 66 C114 86 106 86 100 66 C94 86 84 82 78 62 C66 70 60 98 66 132 C58 126 52 112 48 92 Z" fill="url(#mh1)" stroke="#a84a74" stroke-width="4" stroke-linejoin="round"/>
      <!-- Блики -->
      <path d="M74 38 Q110 26 146 38" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'mega_hair_twin_buns',
    name: 'Два пучка-булочки',
    category: 'hair',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel', 'cozy'],
    pos: { top: 2, left: 50, width: 80, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e5ccff"/>
          <stop offset="100%" stop-color="#b98cff"/>
        </linearGradient>
      </defs>
      <!-- Два пышных пучка-булочки -->
      <circle cx="46" cy="40" r="28" fill="url(#mh2)" stroke="#6d479e" stroke-width="4"/>
      <circle cx="174" cy="40" r="28" fill="url(#mh2)" stroke="#6d479e" stroke-width="4"/>
      <path d="M32 30 Q46 20 60 30" fill="none" stroke="#f7f0ff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
      <path d="M160 30 Q174 20 188 30" fill="none" stroke="#f7f0ff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
      <!-- Ленточки вокруг пучков -->
      <path d="M32 60 Q48 66 64 56" fill="none" stroke="#ff9ed2" stroke-width="6" stroke-linecap="round"/>
      <path d="M156 56 Q172 66 188 60" fill="none" stroke="#ff9ed2" stroke-width="6" stroke-linecap="round"/>
      <!-- Основа и чёлка с вырезом -->
      <path d="M48 94 C44 36 78 16 110 16 C142 16 176 36 172 94 C168 120 158 136 150 140 C156 104 152 74 140 66 C134 84 124 88 118 68 C112 86 108 86 102 68 C96 88 86 84 80 66 C68 74 64 104 70 140 C62 136 52 120 48 94 Z" fill="url(#mh2)" stroke="#6d479e" stroke-width="4" stroke-linejoin="round"/>
      <!-- Звёздочки-заколки -->
      <polygon points="46,56 49,62 56,62 51,66 53,73 46,69 39,73 41,66 36,62 43,62" fill="#fff199" stroke="#6d479e" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="174,56 177,62 184,62 179,66 181,73 174,69 167,73 169,66 164,62 171,62" fill="#fff199" stroke="#6d479e" stroke-width="2" stroke-linejoin="round"/>
      <path d="M74 40 Q110 28 146 40" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'mega_hair_mermaid_waves',
    name: 'Длинные волны русалки',
    category: 'hair',
    colors: ['blue', 'green', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 2, left: 50, width: 82, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a8f0ff"/>
          <stop offset="55%" stop-color="#7ce0e8"/>
          <stop offset="100%" stop-color="#69b8f5"/>
        </linearGradient>
      </defs>
      <!-- Волнистые боковые пряди русалки -->
      <path d="M52 72 C24 90 18 122 30 144 C18 164 26 186 46 190 C62 184 68 162 64 136 C60 112 62 90 66 76 Z" fill="url(#mh3)" stroke="#357d99" stroke-width="4" stroke-linejoin="round"/>
      <path d="M168 72 C196 90 202 122 190 144 C202 164 194 186 174 190 C158 184 152 162 156 136 C160 112 158 90 154 76 Z" fill="url(#mh3)" stroke="#357d99" stroke-width="4" stroke-linejoin="round"/>
      <!-- Основная форма и мягкая чёлка -->
      <path d="M46 92 C42 32 76 12 110 12 C144 12 178 32 174 92 C170 116 160 132 152 138 C158 102 152 72 140 64 C132 84 122 86 116 66 C110 86 104 86 98 66 C92 86 82 84 74 64 C64 72 62 102 68 138 C60 132 50 116 46 92 Z" fill="url(#mh3)" stroke="#357d99" stroke-width="4" stroke-linejoin="round"/>
      <!-- Жемчужины в волнах -->
      <circle cx="42" cy="128" r="5" fill="#fffdf7" stroke="#357d99" stroke-width="2"/>
      <circle cx="178" cy="128" r="5" fill="#fffdf7" stroke="#357d99" stroke-width="2"/>
      <circle cx="146" cy="54" r="5.5" fill="#fffdf7" stroke="#357d99" stroke-width="2"/>
      <!-- Блики -->
      <path d="M72 36 Q110 24 148 36" fill="none" stroke="#f0fdff" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
      <path d="M36 154 Q44 166 40 176" fill="none" stroke="#e6fbff" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
      <path d="M184 154 Q176 166 180 176" fill="none" stroke="#e6fbff" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
    </svg>`,
  },
  {
    id: 'mega_hair_ombre_cascade',
    name: 'Каскад-омбре лаванда',
    category: 'hair',
    colors: ['purple', 'pink', 'pastel'],
    styles: ['pastel', 'cute', 'casual'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh4" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c9b6ff"/>
          <stop offset="55%" stop-color="#f2b8e8"/>
          <stop offset="100%" stop-color="#ffd4c4"/>
        </linearGradient>
      </defs>
      <!-- Многослойные пряди каскада -->
      <path d="M46 84 C30 116 28 156 44 186 C56 178 64 162 66 140 L70 92 Z" fill="url(#mh4)" stroke="#7a568f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M174 84 C190 116 192 156 176 186 C164 178 156 162 154 140 L150 92 Z" fill="url(#mh4)" stroke="#7a568f" stroke-width="4" stroke-linejoin="round"/>
      <!-- Верхний каскадный слой и чёлка -->
      <path d="M46 92 C42 32 76 12 110 12 C144 12 178 32 174 92 C170 126 158 150 144 156 C154 114 152 74 140 64 C132 84 122 86 116 64 C110 86 102 86 96 64 C90 86 80 84 74 64 C64 74 64 114 76 156 C62 150 50 126 46 92 Z" fill="url(#mh4)" stroke="#7a568f" stroke-width="4" stroke-linejoin="round"/>
      <!-- Блики -->
      <path d="M72 36 Q110 24 148 36" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'mega_hair_pixie_cut',
    name: 'Короткая стрижка пикси',
    category: 'hair',
    colors: ['white', 'blue', 'pastel'],
    styles: ['casual', 'sporty', 'winter'],
    pos: { top: 2, left: 50, width: 70, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#d6e6ff"/>
        </linearGradient>
      </defs>
      <!-- Короткий воздушный силуэт пикси -->
      <path d="M48 86 C42 36 74 14 110 14 C146 14 178 36 172 86 C168 104 162 114 154 118 C156 96 152 74 142 64 C132 82 120 84 112 62 C102 82 90 86 80 66 C70 76 64 96 66 118 C58 114 52 104 48 86 Z" fill="url(#mh5)" stroke="#687fa8" stroke-width="4" stroke-linejoin="round"/>
      <!-- Озорные перья сверху -->
      <path d="M106 16 C112 4 128 6 130 16" fill="none" stroke="#687fa8" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Заколка-невидимка -->
      <rect x="136" y="54" width="22" height="7" rx="3.5" transform="rotate(18 147 57)" fill="#7cb8ff" stroke="#4d6794" stroke-width="2.5"/>
      <!-- Блик -->
      <path d="M76 38 Q110 26 144 38" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.95"/>
    </svg>`,
  },
  {
    id: 'mega_hair_ribbon_braids',
    name: 'Две косички с лентами',
    category: 'hair',
    colors: ['green', 'white', 'pastel'],
    styles: ['cozy', 'cute', 'pastel'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh6" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c9fae0"/>
          <stop offset="100%" stop-color="#87dfb4"/>
        </linearGradient>
      </defs>
      <!-- Левая косичка -->
      <ellipse cx="46" cy="116" rx="13" ry="11" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5"/>
      <ellipse cx="42" cy="134" rx="12" ry="11" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5"/>
      <ellipse cx="40" cy="152" rx="11" ry="10" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5"/>
      <path d="M34 166 L46 166 L40 186 Z" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Правая косичка -->
      <ellipse cx="174" cy="116" rx="13" ry="11" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5"/>
      <ellipse cx="178" cy="134" rx="12" ry="11" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5"/>
      <ellipse cx="180" cy="152" rx="11" ry="10" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5"/>
      <path d="M174 166 L186 166 L180 186 Z" fill="url(#mh6)" stroke="#3e8263" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Ленты-бантики -->
      <path d="M28 164 L40 158 L40 170 Z M52 164 L40 158 L40 170 Z" fill="#ffffff" stroke="#3e8263" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M168 164 L180 158 L180 170 Z M192 164 L180 158 L180 170 Z" fill="#ffffff" stroke="#3e8263" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Шапка волос и чёлка -->
      <path d="M48 92 C44 34 78 14 110 14 C142 14 176 34 172 92 C168 112 160 122 152 126 C158 96 152 70 140 62 C134 80 124 84 118 64 C112 84 106 84 100 64 C94 84 84 80 78 62 C66 70 62 96 68 126 C60 122 52 112 48 92 Z" fill="url(#mh6)" stroke="#3e8263" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 38 Q110 26 146 38" fill="none" stroke="#f2fff8" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_braid_crown',
    name: 'Корона из кос',
    category: 'hair',
    colors: ['pastel', 'pink', 'white'],
    styles: ['cute', 'pastel', 'cozy'],
    pos: { top: 2, left: 50, width: 76, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh7" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe7c2"/>
          <stop offset="100%" stop-color="#ffc3b8"/>
        </linearGradient>
      </defs>
      <!-- Основная длина -->
      <path d="M46 96 C40 34 74 14 110 14 C146 14 180 34 174 96 C170 132 158 154 146 160 C154 118 150 76 138 66 C130 84 120 86 114 66 C108 86 102 86 96 66 C90 86 80 84 72 66 C62 76 62 118 72 160 C60 154 50 132 46 96 Z" fill="url(#mh7)" stroke="#a8685c" stroke-width="4" stroke-linejoin="round"/>
      <!-- Плетёная корона из кос сверху -->
      <ellipse cx="70" cy="36" rx="14" ry="9" transform="rotate(-24 70 36)" fill="#ffd8b5" stroke="#a8685c" stroke-width="3.5"/>
      <ellipse cx="90" cy="26" rx="14" ry="9" transform="rotate(-10 90 26)" fill="#ffe4c4" stroke="#a8685c" stroke-width="3.5"/>
      <ellipse cx="110" cy="23" rx="15" ry="9" fill="#ffd8b5" stroke="#a8685c" stroke-width="3.5"/>
      <ellipse cx="130" cy="26" rx="14" ry="9" transform="rotate(10 130 26)" fill="#ffe4c4" stroke="#a8685c" stroke-width="3.5"/>
      <ellipse cx="150" cy="36" rx="14" ry="9" transform="rotate(24 150 36)" fill="#ffd8b5" stroke="#a8685c" stroke-width="3.5"/>
      <!-- Цветочки в косе -->
      <circle cx="80" cy="30" r="6" fill="#ff9ec4" stroke="#a8685c" stroke-width="2"/>
      <circle cx="80" cy="30" r="2.2" fill="#fff6a8"/>
      <circle cx="140" cy="30" r="6" fill="#ff9ec4" stroke="#a8685c" stroke-width="2"/>
      <circle cx="140" cy="30" r="2.2" fill="#fff6a8"/>
      <!-- Блик -->
      <path d="M76 48 Q110 40 144 48" fill="none" stroke="#fff9f2" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'mega_hair_fluffy_curls',
    name: 'Пышные облачные кудряшки',
    category: 'hair',
    colors: ['white', 'blue', 'pastel'],
    styles: ['cute', 'cozy', 'pastel'],
    pos: { top: 2, left: 50, width: 82, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Облачные кудри по бокам -->
      <circle cx="38" cy="108" r="22" fill="#f5f8ff" stroke="#7d8fb5" stroke-width="4"/>
      <circle cx="44" cy="142" r="20" fill="#eef4ff" stroke="#7d8fb5" stroke-width="4"/>
      <circle cx="182" cy="108" r="22" fill="#f5f8ff" stroke="#7d8fb5" stroke-width="4"/>
      <circle cx="176" cy="142" r="20" fill="#eef4ff" stroke="#7d8fb5" stroke-width="4"/>
      <!-- Основная пышная шапка -->
      <path d="M46 92 C40 32 76 12 110 12 C144 12 180 32 174 92 C170 116 160 128 152 132 C158 98 152 70 140 62 C132 82 122 84 116 66 C110 84 102 84 96 66 C90 84 80 82 74 62 C64 70 62 98 68 132 C60 128 50 116 46 92 Z" fill="#ffffff" stroke="#7d8fb5" stroke-width="4" stroke-linejoin="round"/>
      <!-- Голубые бантики -->
      <path d="M48 64 L62 56 L62 72 Z M76 64 L62 56 L62 72 Z" fill="#9cd3ff" stroke="#5b78a8" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M144 64 L158 56 L158 72 Z M172 64 L158 56 L158 72 Z" fill="#9cd3ff" stroke="#5b78a8" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Блик -->
      <path d="M76 34 Q110 22 144 34" fill="none" stroke="#dbeaff" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'mega_hair_clip_bob',
    name: 'Боб-каре с заколками',
    category: 'hair',
    colors: ['red', 'pink'],
    styles: ['casual', 'cute', 'strawberry'],
    pos: { top: 2, left: 50, width: 72, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh9" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff8599"/>
          <stop offset="100%" stop-color="#e34b67"/>
        </linearGradient>
      </defs>
      <!-- Округлое боб-каре -->
      <path d="M44 96 C40 32 76 12 110 12 C144 12 180 32 176 96 C172 132 158 148 146 150 C156 116 154 74 142 64 C134 82 124 84 118 66 C112 84 104 84 98 66 C92 84 82 82 74 64 C64 74 62 116 74 150 C62 148 48 132 44 96 Z" fill="url(#mh9)" stroke="#8c263c" stroke-width="4" stroke-linejoin="round"/>
      <!-- Пара заколок-сердечек справа -->
      <path d="M148 56 C145 51 138 53 140 59 C142 63 148 66 148 66 C148 66 154 63 156 59 C158 53 151 51 148 56 Z" fill="#fff0f5" stroke="#8c263c" stroke-width="2.2"/>
      <path d="M160 72 C158 68 152 70 154 74 C155 78 160 80 160 80 C160 80 165 78 166 74 C168 70 162 68 160 72 Z" fill="#ffe0eb" stroke="#8c263c" stroke-width="2"/>
      <!-- Блик -->
      <path d="M72 36 Q110 24 148 36" fill="none" stroke="#ffdce4" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'mega_hair_malvinka_bow',
    name: 'Мальвинка с бантом',
    category: 'hair',
    colors: ['blue', 'pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh10" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c4e4ff"/>
          <stop offset="100%" stop-color="#87c2ff"/>
        </linearGradient>
      </defs>
      <!-- Распущенные длинные пряди -->
      <path d="M44 96 C32 130 34 166 48 188 C62 180 68 156 68 128 Z" fill="url(#mh10)" stroke="#4473a8" stroke-width="4" stroke-linejoin="round"/>
      <path d="M176 96 C188 130 186 166 172 188 C158 180 152 156 152 128 Z" fill="url(#mh10)" stroke="#4473a8" stroke-width="4" stroke-linejoin="round"/>
      <!-- Верх и чёлка -->
      <path d="M46 92 C42 32 76 14 110 14 C144 14 178 32 174 92 C170 116 160 132 152 136 C158 100 152 72 140 64 C132 82 122 86 116 66 C110 86 102 86 96 66 C90 86 80 82 74 64 C64 72 62 100 68 136 C60 132 50 116 46 92 Z" fill="url(#mh10)" stroke="#4473a8" stroke-width="4" stroke-linejoin="round"/>
      <!-- Большой розовый бант-мальвинка на макушке -->
      <path d="M110 22 C92 4 68 12 76 28 C82 38 98 34 110 26 Z" fill="#ff9cc4" stroke="#9e4369" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M110 22 C128 4 152 12 144 28 C138 38 122 34 110 26 Z" fill="#ff9cc4" stroke="#9e4369" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="110" cy="24" r="7" fill="#ffd6e7" stroke="#9e4369" stroke-width="3"/>
      <!-- Блик -->
      <path d="M74 44 Q110 34 146 44" fill="none" stroke="#f2f9ff" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_spiral_drills',
    name: 'Спиральные локоны принцессы',
    category: 'hair',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 2, left: 50, width: 82, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh11" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffd9eb"/>
          <stop offset="100%" stop-color="#ff9ec8"/>
        </linearGradient>
      </defs>
      <!-- Левая спираль -->
      <path d="M46 66 C18 76 16 106 38 112 C18 120 18 148 40 152 C24 162 28 182 44 188 C58 176 62 154 54 140 C64 124 62 96 54 80 Z" fill="url(#mh11)" stroke="#a84e77" stroke-width="4" stroke-linejoin="round"/>
      <path d="M26 108 Q42 114 54 106" fill="none" stroke="#a84e77" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 148 Q42 154 52 146" fill="none" stroke="#a84e77" stroke-width="3" stroke-linecap="round"/>
      <!-- Правая спираль -->
      <path d="M174 66 C202 76 204 106 182 112 C202 120 202 148 180 152 C196 162 192 182 176 188 C162 176 158 154 166 140 C156 124 158 96 166 80 Z" fill="url(#mh11)" stroke="#a84e77" stroke-width="4" stroke-linejoin="round"/>
      <path d="M194 108 Q178 114 166 106" fill="none" stroke="#a84e77" stroke-width="3" stroke-linecap="round"/>
      <path d="M192 148 Q178 154 168 146" fill="none" stroke="#a84e77" stroke-width="3" stroke-linecap="round"/>
      <!-- Шапка и чёлка -->
      <path d="M48 92 C44 32 78 12 110 12 C142 12 176 32 172 92 C168 114 160 126 152 130 C158 98 152 70 140 62 C132 82 122 84 116 64 C110 84 102 84 96 64 C90 84 80 82 74 62 C64 70 62 98 68 130 C60 126 52 114 48 92 Z" fill="url(#mh11)" stroke="#a84e77" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 36 Q110 24 146 36" fill="none" stroke="#fff5fa" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_asym_bangs',
    name: 'Асимметричная чёлка',
    category: 'hair',
    colors: ['black', 'purple'],
    styles: ['gothic', 'casual'],
    pos: { top: 2, left: 50, width: 74, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh12" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c374a"/>
          <stop offset="100%" stop-color="#1f1b29"/>
        </linearGradient>
      </defs>
      <!-- Основная форма с длинной левой стороной и короткой правой -->
      <path d="M44 96 C40 32 76 12 110 12 C144 12 180 32 174 96 C170 124 160 140 150 144 C156 108 154 74 142 64 C132 78 122 80 112 58 C102 86 86 98 70 76 C62 98 62 134 72 172 C54 162 46 132 44 96 Z" fill="url(#mh12)" stroke="#120f1a" stroke-width="4" stroke-linejoin="round"/>
      <!-- Цветная сиреневая асимметричная прядь -->
      <path d="M84 56 C78 82 70 116 68 156 C58 144 56 116 64 82 C68 68 76 60 84 56 Z" fill="#c084fc" stroke="#120f1a" stroke-width="3" stroke-linejoin="round"/>
      <!-- Блик -->
      <path d="M74 36 Q110 24 146 36" fill="none" stroke="#8b7fb0" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    </svg>`,
  },
  {
    id: 'mega_hair_cat_ears',
    name: 'Причёска-кошечка',
    category: 'hair',
    colors: ['black', 'pink'],
    styles: ['animal', 'cute', 'gothic'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Ушки из волос -->
      <path d="M52 46 L42 6 L84 26 Z" fill="#322a3d" stroke="#140f1c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M168 46 L178 6 L136 26 Z" fill="#322a3d" stroke="#140f1c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M56 40 L50 18 L74 30 Z" fill="#ff9cc4"/>
      <path d="M164 40 L170 18 L146 30 Z" fill="#ff9cc4"/>
      <!-- Основная причёска с игривыми кончиками -->
      <path d="M46 94 C42 36 76 16 110 16 C144 16 178 36 174 94 C170 128 162 152 152 158 C156 118 152 74 140 64 C132 82 122 86 116 66 C110 86 102 86 96 66 C90 86 80 82 74 64 C64 74 62 118 68 158 C58 152 50 128 46 94 Z" fill="#322a3d" stroke="#140f1c" stroke-width="4" stroke-linejoin="round"/>
      <!-- Розовые бантики и колокольчики у ушек -->
      <circle cx="66" cy="40" r="6" fill="#ff7db5" stroke="#140f1c" stroke-width="2.5"/>
      <circle cx="154" cy="40" r="6" fill="#ff7db5" stroke="#140f1c" stroke-width="2.5"/>
      <!-- Блик -->
      <path d="M78 40 Q110 30 142 40" fill="none" stroke="#807099" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    </svg>`,
  },
  {
    id: 'mega_hair_goth_streaks',
    name: 'Гот-каре с рубиновыми прядями',
    category: 'hair',
    colors: ['black', 'red'],
    styles: ['gothic'],
    pos: { top: 2, left: 50, width: 74, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Чёрное каре с острыми кончиками -->
      <path d="M44 96 C40 32 76 12 110 12 C144 12 180 32 176 96 C172 134 164 156 152 166 C158 120 154 74 142 64 C134 86 124 88 118 64 C112 88 104 88 98 64 C92 88 82 86 74 64 C64 74 62 120 68 166 C56 156 48 134 44 96 Z" fill="#231d29" stroke="#0d0a12" stroke-width="4" stroke-linejoin="round"/>
      <!-- Рубиново-красные пряди по бокам -->
      <path d="M52 104 C50 130 56 152 66 164 C64 140 64 118 66 98 Z" fill="#e63956" stroke="#0d0a12" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M168 104 C170 130 164 152 154 164 C156 140 156 118 154 98 Z" fill="#e63956" stroke="#0d0a12" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Маленькая заколка-крестик -->
      <path d="M144 48 V64 M138 54 H150" stroke="#ff5c7c" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Блик -->
      <path d="M74 36 Q110 24 146 36" fill="none" stroke="#6c5e7a" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
    </svg>`,
  },
  {
    id: 'mega_hair_low_bun_pins',
    name: 'Низкий пучок со шпильками',
    category: 'hair',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cozy', 'pastel', 'cute'],
    pos: { top: 2, left: 50, width: 76, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh15" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe6ee"/>
          <stop offset="100%" stop-color="#ffc2d6"/>
        </linearGradient>
      </defs>
      <!-- Низкий пучок сбоку и декоративные шпильки -->
      <line x1="156" y1="126" x2="202" y2="96" stroke="#b0587a" stroke-width="4" stroke-linecap="round"/>
      <line x1="158" y1="138" x2="206" y2="122" stroke="#b0587a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="202" cy="96" r="6" fill="#ff85b3" stroke="#b0587a" stroke-width="2.5"/>
      <circle cx="206" cy="122" r="5" fill="#fff3a8" stroke="#b0587a" stroke-width="2.5"/>
      <circle cx="170" cy="134" r="24" fill="url(#mh15)" stroke="#b0587a" stroke-width="4"/>
      <!-- Шапка волос и мягкая чёлка -->
      <path d="M48 94 C44 34 78 14 110 14 C142 14 176 34 172 94 C168 118 158 134 150 138 C156 102 152 72 140 64 C132 82 122 84 116 66 C110 84 102 84 96 66 C90 84 80 82 74 64 C64 72 62 102 68 138 C60 134 52 118 48 94 Z" fill="url(#mh15)" stroke="#b0587a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 38 Q110 26 146 38" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_double_spirals',
    name: 'Двойные сиреневые спирали',
    category: 'hair',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel', 'gothic'],
    pos: { top: 2, left: 50, width: 82, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh16" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0c2ff"/>
          <stop offset="100%" stop-color="#9e6ef5"/>
        </linearGradient>
      </defs>
      <!-- Высокие двойные спиральные хвосты -->
      <path d="M52 44 C20 34 10 66 26 86 C12 102 16 130 34 140 C20 156 26 180 42 186 C56 172 56 148 48 134 C58 116 54 90 48 76 C56 64 58 52 52 44 Z" fill="url(#mh16)" stroke="#5b3494" stroke-width="4" stroke-linejoin="round"/>
      <path d="M168 44 C200 34 210 66 194 86 C208 102 204 130 186 140 C200 156 194 180 178 186 C164 172 164 148 172 134 C162 116 166 90 172 76 C164 64 162 52 168 44 Z" fill="url(#mh16)" stroke="#5b3494" stroke-width="4" stroke-linejoin="round"/>
      <!-- Бантики у оснований -->
      <circle cx="52" cy="48" r="9" fill="#ffb8e6" stroke="#5b3494" stroke-width="3"/>
      <circle cx="168" cy="48" r="9" fill="#ffb8e6" stroke="#5b3494" stroke-width="3"/>
      <!-- Верх и чёлка -->
      <path d="M48 92 C44 34 78 14 110 14 C142 14 176 34 172 92 C168 112 160 124 152 128 C158 96 152 70 140 62 C132 82 122 84 116 66 C110 84 102 84 96 66 C90 84 80 82 74 62 C64 70 62 96 68 128 C60 124 52 112 48 92 Z" fill="url(#mh16)" stroke="#5b3494" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 38 Q110 26 146 38" fill="none" stroke="#f7f0ff" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_curtain_long',
    name: 'Длинные прямые с чёлкой-шторкой',
    category: 'hair',
    colors: ['green', 'pastel'],
    styles: ['casual', 'pastel', 'cozy'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh17" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a8f5d5"/>
          <stop offset="100%" stop-color="#5cc9a3"/>
        </linearGradient>
      </defs>
      <!-- Длинные гладкие боковые пряди -->
      <path d="M44 86 C34 126 36 164 46 190 C60 186 66 162 66 124 Z" fill="url(#mh17)" stroke="#2e785f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M176 86 C186 126 184 164 174 190 C160 186 154 162 154 124 Z" fill="url(#mh17)" stroke="#2e785f" stroke-width="4" stroke-linejoin="round"/>
      <!-- Шапка волос с центральной чёлкой-шторкой -->
      <path d="M46 92 C42 32 76 12 110 12 C144 12 178 32 174 92 C170 116 160 132 152 138 C158 100 150 70 132 56 C122 48 114 48 110 56 C106 48 98 48 88 56 C70 70 62 100 68 138 C60 132 50 116 46 92 Z" fill="url(#mh17)" stroke="#2e785f" stroke-width="4" stroke-linejoin="round"/>
      <!-- Пробор и блики -->
      <path d="M110 14 L110 52" stroke="#2e785f" stroke-width="3" stroke-linecap="round"/>
      <path d="M72 38 Q90 30 104 38" fill="none" stroke="#ebfff7" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
      <path d="M116 38 Q130 30 148 38" fill="none" stroke="#ebfff7" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_pearl_wave_bob',
    name: 'Волнистое каре с жемчужным ободком',
    category: 'hair',
    colors: ['white', 'blue', 'pastel'],
    styles: ['winter', 'pastel', 'cute'],
    pos: { top: 2, left: 50, width: 74, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh18" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f7fbff"/>
          <stop offset="100%" stop-color="#cfe4ff"/>
        </linearGradient>
      </defs>
      <!-- Волнистое каре -->
      <path d="M44 94 C40 34 74 14 110 14 C146 14 180 34 176 94 C180 118 172 142 154 154 C144 156 142 144 148 130 C156 104 152 74 140 64 C132 82 122 84 116 66 C110 84 102 84 96 66 C90 84 80 82 74 64 C64 74 64 104 72 130 C78 144 76 156 66 154 C48 142 40 118 44 94 Z" fill="url(#mh18)" stroke="#6280ab" stroke-width="4" stroke-linejoin="round"/>
      <!-- Жемчужный ободок -->
      <circle cx="58" cy="52" r="6" fill="#ffffff" stroke="#6280ab" stroke-width="2.5"/>
      <circle cx="72" cy="36" r="6.5" fill="#ffffff" stroke="#6280ab" stroke-width="2.5"/>
      <circle cx="90" cy="25" r="7" fill="#ffffff" stroke="#6280ab" stroke-width="2.5"/>
      <circle cx="110" cy="21" r="7.5" fill="#ffffff" stroke="#6280ab" stroke-width="2.5"/>
      <circle cx="130" cy="25" r="7" fill="#ffffff" stroke="#6280ab" stroke-width="2.5"/>
      <circle cx="148" cy="36" r="6.5" fill="#ffffff" stroke="#6280ab" stroke-width="2.5"/>
      <circle cx="162" cy="52" r="6" fill="#ffffff" stroke="#6280ab" stroke-width="2.5"/>
      <!-- Блик -->
      <path d="M76 48 Q110 38 144 48" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_rainbow_tails',
    name: 'Радужные хвостики-облачка',
    category: 'hair',
    colors: ['rainbow', 'pastel', 'pink', 'blue'],
    styles: ['cute', 'pastel'],
    pos: { top: 2, left: 50, width: 82, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh19" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffb3d9"/>
          <stop offset="33%" stop-color="#ffe5a3"/>
          <stop offset="66%" stop-color="#b5f5d8"/>
          <stop offset="100%" stop-color="#b5d8ff"/>
        </linearGradient>
      </defs>
      <!-- Радужные хвостики -->
      <path d="M52 54 C14 54 6 124 24 170 C36 186 56 176 58 150 C60 124 50 98 60 80 Z" fill="url(#mh19)" stroke="#846b9e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M168 54 C206 54 214 124 196 170 C184 186 164 176 162 150 C160 124 170 98 160 80 Z" fill="url(#mh19)" stroke="#846b9e" stroke-width="4" stroke-linejoin="round"/>
      <!-- Резинки-облачка -->
      <circle cx="46" cy="52" r="9" fill="#ffffff" stroke="#846b9e" stroke-width="2.8"/>
      <circle cx="56" cy="48" r="8" fill="#ffffff" stroke="#846b9e" stroke-width="2.8"/>
      <circle cx="174" cy="52" r="9" fill="#ffffff" stroke="#846b9e" stroke-width="2.8"/>
      <circle cx="164" cy="48" r="8" fill="#ffffff" stroke="#846b9e" stroke-width="2.8"/>
      <!-- Основная шапка и чёлка -->
      <path d="M48 92 C44 32 78 12 110 12 C142 12 176 32 172 92 C168 112 160 124 152 128 C158 96 152 70 140 62 C132 82 122 84 116 66 C110 84 102 84 96 66 C90 84 80 82 74 62 C64 70 62 96 68 128 C60 124 52 112 48 92 Z" fill="url(#mh19)" stroke="#846b9e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 36 Q110 24 146 36" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },
  {
    id: 'mega_hair_strawberry_bob',
    name: 'Нежное каре-клубничка',
    category: 'hair',
    colors: ['pink', 'red', 'pastel'],
    styles: ['strawberry', 'cute', 'pastel'],
    pos: { top: 2, left: 50, width: 74, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 195" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mh20" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffc7da"/>
          <stop offset="100%" stop-color="#ff85a8"/>
        </linearGradient>
      </defs>
      <!-- Мягкое каре с завитыми внутрь кончиками -->
      <path d="M44 96 C40 32 76 12 110 12 C144 12 180 32 176 96 C172 134 160 152 144 156 C154 118 152 74 140 64 C132 82 122 86 116 66 C110 86 102 86 96 66 C90 86 80 82 74 64 C64 74 62 118 76 156 C60 152 48 134 44 96 Z" fill="url(#mh20)" stroke="#a33c5d" stroke-width="4" stroke-linejoin="round"/>
      <!-- Клубничка-заколка с зелёными листиками -->
      <path d="M62 46 C54 46 50 56 56 64 C60 70 64 72 68 64 C74 56 70 46 62 46 Z" fill="#ff476f" stroke="#8f2440" stroke-width="2.5"/>
      <path d="M54 46 Q62 40 70 46 L62 50 Z" fill="#63d485" stroke="#2d7a46" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="59" cy="56" r="1.4" fill="#fff5b8"/>
      <circle cx="65" cy="58" r="1.4" fill="#fff5b8"/>
      <circle cx="62" cy="64" r="1.4" fill="#fff5b8"/>
      <!-- Блик -->
      <path d="M76 36 Q110 24 146 36" fill="none" stroke="#fff2f7" stroke-width="5.5" stroke-linecap="round" opacity="0.9"/>
    </svg>`,
  },

  // ================= 20 СМЕННЫХ ЛИЦ (category: 'face') =================
  {
    id: 'mega_face_starry_lilac',
    name: 'Звёздные сиреневые',
    category: 'face',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8b5cf6"/>
          <stop offset="100%" stop-color="#e9d5ff"/>
        </linearGradient>
      </defs>
      <path d="M28 22 Q48 14 66 22" fill="none" stroke="#7c56a8" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 22 Q132 14 152 22" fill="none" stroke="#7c56a8" stroke-width="4" stroke-linecap="round"/>
      <!-- Левый глаз -->
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#53327a" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="url(#mf1)"/>
      <polygon points="48,43 51,50 58,50 52,55 54,62 48,58 42,62 44,55 38,50 45,50" fill="#fff7b2"/>
      <circle cx="39" cy="43" r="5" fill="#ffffff"/>
      <circle cx="56" cy="60" r="2.4" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#3b1d5e" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Правый глаз -->
      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#53327a" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="url(#mf1)"/>
      <polygon points="132,43 135,50 142,50 136,55 138,62 132,58 126,62 128,55 122,50 129,50" fill="#fff7b2"/>
      <circle cx="123" cy="43" r="5" fill="#ffffff"/>
      <circle cx="140" cy="60" r="2.4" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#3b1d5e" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Румянец и рот -->
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#f0a8e8" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#f0a8e8" opacity="0.6"/>
      <path d="M80 79 Q90 91 100 79" fill="none" stroke="#7c427a" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_cat_emerald',
    name: 'Кошачьи изумрудные',
    category: 'face',
    colors: ['green'],
    styles: ['animal', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#a7f3d0"/>
        </linearGradient>
      </defs>
      <path d="M30 24 Q48 16 66 25" fill="none" stroke="#2d6e56" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 25 Q132 16 150 24" fill="none" stroke="#2d6e56" stroke-width="4" stroke-linecap="round"/>
      <!-- Кошачьи глаза -->
      <ellipse cx="48" cy="52" rx="21" ry="21" fill="#ffffff" stroke="#1e5441" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="16" fill="url(#mf2)"/>
      <ellipse cx="48" cy="54" rx="4.2" ry="13" fill="#064e3b"/>
      <circle cx="40" cy="44" r="4.8" fill="#ffffff"/>
      <circle cx="55" cy="60" r="2.4" fill="#ffffff"/>
      <path d="M22 42 Q48 24 72 46" fill="none" stroke="#12382b" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="21" ry="21" fill="#ffffff" stroke="#1e5441" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="16" fill="url(#mf2)"/>
      <ellipse cx="132" cy="54" rx="4.2" ry="13" fill="#064e3b"/>
      <circle cx="124" cy="44" r="4.8" fill="#ffffff"/>
      <circle cx="139" cy="60" r="2.4" fill="#ffffff"/>
      <path d="M108 46 Q132 24 158 42" fill="none" stroke="#12382b" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="5.5" fill="#ffb0c8" opacity="0.55"/>
      <ellipse cx="148" cy="76" rx="12" ry="5.5" fill="#ffb0c8" opacity="0.55"/>
      <path d="M77 80 Q83.5 88 90 80 Q96.5 88 103 80" fill="none" stroke="#523240" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_dreamy_sky',
    name: 'Мечтательные небесные',
    category: 'face',
    colors: ['blue', 'pastel'],
    styles: ['pastel', 'cute', 'cozy'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      <path d="M30 24 Q48 18 66 23" fill="none" stroke="#4f7aa3" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M114 23 Q132 18 150 24" fill="none" stroke="#4f7aa3" stroke-width="3.8" stroke-linecap="round"/>
      <ellipse cx="48" cy="53" rx="22" ry="22" fill="#ffffff" stroke="#315980" stroke-width="2.5"/>
      <ellipse cx="48" cy="55" rx="16" ry="17" fill="url(#mf3)"/>
      <circle cx="48" cy="53" r="6.5" fill="#0369a1"/>
      <circle cx="40" cy="44" r="5.2" fill="#ffffff"/>
      <circle cx="56" cy="60" r="2.8" fill="#ffffff"/>
      <path d="M24 46 Q48 25 72 46" fill="none" stroke="#223e5c" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="132" cy="53" rx="22" ry="22" fill="#ffffff" stroke="#315980" stroke-width="2.5"/>
      <ellipse cx="132" cy="55" rx="16" ry="17" fill="url(#mf3)"/>
      <circle cx="132" cy="53" r="6.5" fill="#0369a1"/>
      <circle cx="124" cy="44" r="5.2" fill="#ffffff"/>
      <circle cx="140" cy="60" r="2.8" fill="#ffffff"/>
      <path d="M108 46 Q132 25 156 46" fill="none" stroke="#223e5c" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffb8d1" opacity="0.55"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffb8d1" opacity="0.55"/>
      <path d="M84 82 Q90 88 96 82" fill="none" stroke="#854b62" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_bold_amber',
    name: 'Дерзкие янтарные',
    category: 'face',
    colors: ['red', 'pastel'],
    styles: ['sporty', 'casual'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf4" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f59e0b"/>
          <stop offset="100%" stop-color="#fef08a"/>
        </linearGradient>
      </defs>
      <!-- Дерзкие брови -->
      <path d="M28 19 L66 28" fill="none" stroke="#7c3e18" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M152 19 L114 28" fill="none" stroke="#7c3e18" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="48" cy="54" rx="21" ry="20" fill="#ffffff" stroke="#663214" stroke-width="2.5"/>
      <ellipse cx="48" cy="55" rx="15" ry="16" fill="url(#mf4)"/>
      <circle cx="48" cy="54" r="6" fill="#78350f"/>
      <circle cx="41" cy="46" r="4.5" fill="#ffffff"/>
      <path d="M24 44 Q48 30 72 48" fill="none" stroke="#47210c" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="54" rx="21" ry="20" fill="#ffffff" stroke="#663214" stroke-width="2.5"/>
      <ellipse cx="132" cy="55" rx="15" ry="16" fill="url(#mf4)"/>
      <circle cx="132" cy="54" r="6" fill="#78350f"/>
      <circle cx="125" cy="46" r="4.5" fill="#ffffff"/>
      <path d="M108 48 Q132 30 156 44" fill="none" stroke="#47210c" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="77" rx="11" ry="5" fill="#ff9e9e" opacity="0.5"/>
      <ellipse cx="148" cy="77" rx="11" ry="5" fill="#ff9e9e" opacity="0.5"/>
      <!-- Дерзкая ухмылка -->
      <path d="M80 82 Q92 88 103 77" fill="none" stroke="#6b2f2f" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_wink_pink',
    name: 'Подмигивающие розовые',
    category: 'face',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M28 22 Q48 14 66 22" fill="none" stroke="#b55980" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 26 Q134 18 152 26" fill="none" stroke="#b55980" stroke-width="4" stroke-linecap="round"/>
      <!-- Открытый розовый глаз -->
      <ellipse cx="48" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#85355a" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="17" fill="#ff7db5"/>
      <ellipse cx="48" cy="60" rx="11" ry="9" fill="#ffd6e9"/>
      <circle cx="48" cy="52" r="6" fill="#9d174d"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <circle cx="55" cy="59" r="2.5" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#5e1d3b" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Подмигивающий глаз -->
      <path d="M110 53 Q132 34 154 53" fill="none" stroke="#5e1d3b" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M148 48 L158 42" fill="none" stroke="#5e1d3b" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="13" ry="6" fill="#ff9cc4" opacity="0.65"/>
      <ellipse cx="148" cy="76" rx="13" ry="6" fill="#ff9cc4" opacity="0.65"/>
      <path d="M80 79 Q90 92 100 79 Z" fill="#ff7aa8" stroke="#8f385c" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_love_hearts',
    name: 'Влюблённые сердечки-глаза',
    category: 'face',
    colors: ['pink', 'red'],
    styles: ['cute', 'strawberry'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M30 22 Q48 15 64 23" fill="none" stroke="#b8446c" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 23 Q132 15 150 22" fill="none" stroke="#b8446c" stroke-width="4" stroke-linecap="round"/>
      <!-- Глаза с яркими сердечками -->
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#8c2b4f" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="#ff5c93"/>
      <path d="M48 47 C44 41 36 44 38 51 C40 57 48 62 48 62 C48 62 56 57 58 51 C60 44 52 41 48 47 Z" fill="#fff0f5"/>
      <circle cx="40" cy="43" r="4.5" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#631b36" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#8c2b4f" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="#ff5c93"/>
      <path d="M132 47 C128 41 120 44 122 51 C124 57 132 62 132 62 C132 62 140 57 142 51 C144 44 136 41 132 47 Z" fill="#fff0f5"/>
      <circle cx="124" cy="43" r="4.5" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#631b36" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="30" cy="76" rx="14" ry="6.5" fill="#ff85b3" opacity="0.7"/>
      <ellipse cx="150" cy="76" rx="14" ry="6.5" fill="#ff85b3" opacity="0.7"/>
      <path d="M78 78 Q90 95 102 78 Q90 82 78 78 Z" fill="#ff6b9e" stroke="#8c2b4f" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_surprised_sparkle',
    name: 'Удивлённые с искорками',
    category: 'face',
    colors: ['blue', 'pastel'],
    styles: ['cute', 'casual'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M32 18 Q48 10 64 18" fill="none" stroke="#4f6da8" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 18 Q132 10 148 18" fill="none" stroke="#4f6da8" stroke-width="4" stroke-linecap="round"/>
      <!-- Широко распахнутые глаза -->
      <circle cx="48" cy="52" r="23" fill="#ffffff" stroke="#31497a" stroke-width="2.5"/>
      <circle cx="48" cy="53" r="16" fill="#60a5fa"/>
      <circle cx="48" cy="53" r="7" fill="#1e3a8a"/>
      <circle cx="39" cy="43" r="5.5" fill="#ffffff"/>
      <circle cx="56" cy="58" r="3.2" fill="#ffffff"/>
      <circle cx="55" cy="44" r="2" fill="#fff7b2"/>
      <path d="M24 42 Q48 18 72 42" fill="none" stroke="#1e2d52" stroke-width="6.5" stroke-linecap="round"/>
      <circle cx="132" cy="52" r="23" fill="#ffffff" stroke="#31497a" stroke-width="2.5"/>
      <circle cx="132" cy="53" r="16" fill="#60a5fa"/>
      <circle cx="132" cy="53" r="7" fill="#1e3a8a"/>
      <circle cx="123" cy="43" r="5.5" fill="#ffffff"/>
      <circle cx="140" cy="58" r="3.2" fill="#ffffff"/>
      <circle cx="139" cy="44" r="2" fill="#fff7b2"/>
      <path d="M108 42 Q132 18 156 42" fill="none" stroke="#1e2d52" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="77" rx="12" ry="6" fill="#ffadcc" opacity="0.6"/>
      <ellipse cx="148" cy="77" rx="12" ry="6" fill="#ffadcc" opacity="0.6"/>
      <!-- Удивлённый ротик «о» -->
      <ellipse cx="90" cy="83" rx="6.5" ry="8" fill="#ff85ad" stroke="#8a3d5e" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'mega_face_sleepy_cozy',
    name: 'Сонные уютные',
    category: 'face',
    colors: ['purple', 'pastel'],
    styles: ['cozy', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M28 28 Q48 22 66 28" fill="none" stroke="#7a6894" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M114 28 Q132 22 152 28" fill="none" stroke="#7a6894" stroke-width="3.8" stroke-linecap="round"/>
      <!-- Полуприкрытые сонные глаза -->
      <ellipse cx="48" cy="56" rx="21" ry="15" fill="#ffffff" stroke="#53426e" stroke-width="2.5"/>
      <ellipse cx="48" cy="58" rx="14" ry="12" fill="#a78bfa"/>
      <circle cx="48" cy="58" r="5" fill="#4c1d95"/>
      <circle cx="41" cy="52" r="3.8" fill="#ffffff"/>
      <path d="M24 48 Q48 42 72 49" fill="none" stroke="#3c2b54" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="56" rx="21" ry="15" fill="#ffffff" stroke="#53426e" stroke-width="2.5"/>
      <ellipse cx="132" cy="58" rx="14" ry="12" fill="#a78bfa"/>
      <circle cx="132" cy="58" r="5" fill="#4c1d95"/>
      <circle cx="125" cy="52" r="3.8" fill="#ffffff"/>
      <path d="M108 49 Q132 42 156 48" fill="none" stroke="#3c2b54" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffb8d6" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffb8d6" opacity="0.6"/>
      <path d="M84 82 Q90 85 96 82" fill="none" stroke="#7d4a62" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_sunny_freckles',
    name: 'Солнечные с веснушками',
    category: 'face',
    colors: ['green', 'pastel'],
    styles: ['casual', 'cozy', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M28 22 Q48 15 66 22" fill="none" stroke="#99643d" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 22 Q132 15 152 22" fill="none" stroke="#99643d" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#5c4228" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="16" fill="#65c466"/>
      <ellipse cx="48" cy="60" rx="10" ry="8" fill="#d9f99d"/>
      <circle cx="48" cy="52" r="5.8" fill="#166534"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <path d="M24 44 Q48 23 72 44" fill="none" stroke="#47301b" stroke-width="6.2" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#5c4228" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="16" fill="#65c466"/>
      <ellipse cx="132" cy="60" rx="10" ry="8" fill="#d9f99d"/>
      <circle cx="132" cy="52" r="5.8" fill="#166534"/>
      <circle cx="124" cy="44" r="5" fill="#ffffff"/>
      <path d="M108 44 Q132 23 156 44" fill="none" stroke="#47301b" stroke-width="6.2" stroke-linecap="round"/>
      <!-- Румянец и веснушки -->
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffad99" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffad99" opacity="0.6"/>
      <circle cx="28" cy="74" r="1.8" fill="#c77a52"/>
      <circle cx="36" cy="78" r="1.8" fill="#c77a52"/>
      <circle cx="42" cy="73" r="1.6" fill="#c77a52"/>
      <circle cx="138" cy="73" r="1.6" fill="#c77a52"/>
      <circle cx="144" cy="78" r="1.8" fill="#c77a52"/>
      <circle cx="152" cy="74" r="1.8" fill="#c77a52"/>
      <path d="M78 78 Q90 93 102 78" fill="#ff8a9e" stroke="#853d4d" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_playful_bandaid',
    name: 'Озорные с пластырем',
    category: 'face',
    colors: ['blue', 'pink'],
    styles: ['sporty', 'casual', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M28 21 Q48 14 66 23" fill="none" stroke="#4a5e8f" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 23 Q132 14 152 21" fill="none" stroke="#4a5e8f" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#314169" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="15" ry="16" fill="#3b82f6"/>
      <circle cx="48" cy="53" r="6" fill="#1e3a8a"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <path d="M24 44 Q48 23 72 44" fill="none" stroke="#202b4a" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="21" ry="22" fill="#ffffff" stroke="#314169" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="15" ry="16" fill="#3b82f6"/>
      <circle cx="132" cy="53" r="6" fill="#1e3a8a"/>
      <circle cx="124" cy="44" r="5" fill="#ffffff"/>
      <path d="M108 44 Q132 23 156 44" fill="none" stroke="#202b4a" stroke-width="6.5" stroke-linecap="round"/>
      <!-- Пластырь на переносице -->
      <rect x="76" y="59" width="28" height="10" rx="4" transform="rotate(-6 90 64)" fill="#ffd8e4" stroke="#b86b82" stroke-width="2"/>
      <rect x="85" y="60" width="10" height="8" rx="1.5" transform="rotate(-6 90 64)" fill="#fff5f8"/>
      <ellipse cx="32" cy="76" rx="11" ry="5.5" fill="#ff9cc4" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="11" ry="5.5" fill="#ff9cc4" opacity="0.6"/>
      <!-- Озорная улыбка с язычком -->
      <path d="M79 80 Q90 92 101 80" fill="none" stroke="#7d3b54" stroke-width="3" stroke-linecap="round"/>
      <path d="M90 84 Q96 93 100 84" fill="#ff7aa8" stroke="#7d3b54" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_face_mystic_moon',
    name: 'Загадочные лунные',
    category: 'face',
    colors: ['purple', 'blue'],
    styles: ['gothic', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf11" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#312e81"/>
          <stop offset="100%" stop-color="#a5b4fc"/>
        </linearGradient>
      </defs>
      <path d="M28 24 Q48 18 66 25" fill="none" stroke="#433878" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M114 25 Q132 18 152 24" fill="none" stroke="#433878" stroke-width="3.8" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#2e2559" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="17" fill="url(#mf11)"/>
      <!-- Полумесяц в глазу -->
      <path d="M52 46 A8 8 0 1 0 52 62 A6 6 0 1 1 52 46 Z" fill="#fef08a"/>
      <circle cx="40" cy="43" r="4.5" fill="#ffffff"/>
      <path d="M24 44 Q48 24 72 45" fill="none" stroke="#1e1840" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#2e2559" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="17" fill="url(#mf11)"/>
      <path d="M136 46 A8 8 0 1 0 136 62 A6 6 0 1 1 136 46 Z" fill="#fef08a"/>
      <circle cx="124" cy="43" r="4.5" fill="#ffffff"/>
      <path d="M108 45 Q132 24 156 44" fill="none" stroke="#1e1840" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="11" ry="5.5" fill="#d8b4fe" opacity="0.55"/>
      <ellipse cx="148" cy="76" rx="11" ry="5.5" fill="#d8b4fe" opacity="0.55"/>
      <path d="M83 82 Q90 86 97 82" fill="none" stroke="#533d7a" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_rainbow_dream',
    name: 'Радужные мечтательные',
    category: 'face',
    colors: ['rainbow', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf12" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff85c0"/>
          <stop offset="35%" stop-color="#ffe58f"/>
          <stop offset="70%" stop-color="#87e8de"/>
          <stop offset="100%" stop-color="#91caff"/>
        </linearGradient>
      </defs>
      <path d="M28 22 Q48 14 66 22" fill="none" stroke="#9b6ba8" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 22 Q132 14 152 22" fill="none" stroke="#9b6ba8" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#6c4978" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="url(#mf12)"/>
      <circle cx="48" cy="53" r="5.5" fill="#6b21a8"/>
      <circle cx="39" cy="43" r="5.2" fill="#ffffff"/>
      <circle cx="56" cy="60" r="2.8" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#4a2c57" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#6c4978" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="url(#mf12)"/>
      <circle cx="132" cy="53" r="5.5" fill="#6b21a8"/>
      <circle cx="123" cy="43" r="5.2" fill="#ffffff"/>
      <circle cx="140" cy="60" r="2.8" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#4a2c57" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="13" ry="6" fill="#ff9ed2" opacity="0.65"/>
      <ellipse cx="148" cy="76" rx="13" ry="6" fill="#ff9ed2" opacity="0.65"/>
      <path d="M80 79 Q90 91 100 79 Z" fill="#ff85b3" stroke="#853d5e" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_gothic_ruby',
    name: 'Готические рубиновые',
    category: 'face',
    colors: ['red', 'black'],
    styles: ['gothic'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf13" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#991b1b"/>
          <stop offset="100%" stop-color="#fb7185"/>
        </linearGradient>
      </defs>
      <path d="M26 22 Q48 18 66 26" fill="none" stroke="#261822" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 26 Q132 18 154 22" fill="none" stroke="#261822" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="48" cy="53" rx="21" ry="21" fill="#ffffff" stroke="#1c1118" stroke-width="2.8"/>
      <ellipse cx="48" cy="54" rx="15" ry="16" fill="url(#mf13)"/>
      <circle cx="48" cy="54" r="6" fill="#450a0a"/>
      <circle cx="40" cy="45" r="4.5" fill="#ffffff"/>
      <path d="M21 43 Q48 25 72 47" fill="none" stroke="#140b11" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="132" cy="53" rx="21" ry="21" fill="#ffffff" stroke="#1c1118" stroke-width="2.8"/>
      <ellipse cx="132" cy="54" rx="15" ry="16" fill="url(#mf13)"/>
      <circle cx="132" cy="54" r="6" fill="#450a0a"/>
      <circle cx="124" cy="45" r="4.5" fill="#ffffff"/>
      <path d="M108 47 Q132 25 159 43" fill="none" stroke="#140b11" stroke-width="7" stroke-linecap="round"/>
      <!-- Тёмно-рубиновые губки -->
      <path d="M82 82 Q90 87 98 82 Q90 79 82 82 Z" fill="#be123c" stroke="#4c0519" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_face_gentle_mint',
    name: 'Нежные мятные',
    category: 'face',
    colors: ['green', 'pastel'],
    styles: ['pastel', 'cozy', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf14" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#34d399"/>
          <stop offset="100%" stop-color="#d1fae5"/>
        </linearGradient>
      </defs>
      <path d="M30 23 Q48 16 66 23" fill="none" stroke="#4a8570" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M114 23 Q132 16 150 23" fill="none" stroke="#4a8570" stroke-width="3.8" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#2c6350" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="17" fill="url(#mf14)"/>
      <circle cx="48" cy="53" r="6" fill="#065f46"/>
      <circle cx="40" cy="44" r="5" fill="#ffffff"/>
      <circle cx="56" cy="59" r="2.6" fill="#ffffff"/>
      <path d="M24 44 Q48 24 72 44" fill="none" stroke="#1f4739" stroke-width="6.2" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#2c6350" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="17" fill="url(#mf14)"/>
      <circle cx="132" cy="53" r="6" fill="#065f46"/>
      <circle cx="124" cy="44" r="5" fill="#ffffff"/>
      <circle cx="140" cy="59" r="2.6" fill="#ffffff"/>
      <path d="M108 44 Q132 24 156 44" fill="none" stroke="#1f4739" stroke-width="6.2" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="6" fill="#ffb8ce" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="6" fill="#ffb8ce" opacity="0.6"/>
      <path d="M82 80 Q90 88 98 80" fill="none" stroke="#7d475b" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_sly_cat3',
    name: 'Хитрая улыбка «:3»',
    category: 'face',
    colors: ['purple', 'pink'],
    styles: ['animal', 'cute', 'casual'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M28 24 Q48 16 66 26" fill="none" stroke="#7a448a" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 26 Q132 16 152 24" fill="none" stroke="#7a448a" stroke-width="4" stroke-linecap="round"/>
      <!-- Прищуренные хитрые глазки -->
      <ellipse cx="48" cy="54" rx="21" ry="17" fill="#ffffff" stroke="#532861" stroke-width="2.5"/>
      <ellipse cx="51" cy="55" rx="14" ry="14" fill="#c084fc"/>
      <circle cx="52" cy="55" r="5.5" fill="#4c1d95"/>
      <circle cx="44" cy="48" r="4.2" fill="#ffffff"/>
      <path d="M24 45 Q48 34 72 48" fill="none" stroke="#371842" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="54" rx="21" ry="17" fill="#ffffff" stroke="#532861" stroke-width="2.5"/>
      <ellipse cx="129" cy="55" rx="14" ry="14" fill="#c084fc"/>
      <circle cx="128" cy="55" r="5.5" fill="#4c1d95"/>
      <circle cx="121" cy="48" r="4.2" fill="#ffffff"/>
      <path d="M108 48 Q132 34 156 45" fill="none" stroke="#371842" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="5.5" fill="#ff9ed2" opacity="0.6"/>
      <ellipse cx="148" cy="76" rx="12" ry="5.5" fill="#ff9ed2" opacity="0.6"/>
      <!-- Выразительная улыбка :3 -->
      <path d="M75 79 Q82.5 89 90 80 Q97.5 89 105 79" fill="none" stroke="#5c285e" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_shy_blush',
    name: 'Застенчивый румянец',
    category: 'face',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'cozy', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <!-- Смущённые брови домиком -->
      <path d="M30 28 Q48 22 66 19" fill="none" stroke="#ad637c" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M150 28 Q132 22 114 19" fill="none" stroke="#ad637c" stroke-width="3.8" stroke-linecap="round"/>
      <ellipse cx="48" cy="53" rx="21" ry="22" fill="#ffffff" stroke="#7d3b54" stroke-width="2.5"/>
      <ellipse cx="48" cy="55" rx="15" ry="17" fill="#f9a8d4"/>
      <circle cx="48" cy="54" r="6" fill="#9d174d"/>
      <circle cx="40" cy="45" r="5.2" fill="#ffffff"/>
      <circle cx="56" cy="60" r="3" fill="#ffffff"/>
      <path d="M24 46 Q48 25 72 46" fill="none" stroke="#5c243b" stroke-width="6.2" stroke-linecap="round"/>
      <ellipse cx="132" cy="53" rx="21" ry="22" fill="#ffffff" stroke="#7d3b54" stroke-width="2.5"/>
      <ellipse cx="132" cy="55" rx="15" ry="17" fill="#f9a8d4"/>
      <circle cx="132" cy="54" r="6" fill="#9d174d"/>
      <circle cx="124" cy="45" r="5.2" fill="#ffffff"/>
      <circle cx="140" cy="60" r="3" fill="#ffffff"/>
      <path d="M108 46 Q132 25 156 46" fill="none" stroke="#5c243b" stroke-width="6.2" stroke-linecap="round"/>
      <!-- Широкий румянец со штрихами -->
      <ellipse cx="32" cy="76" rx="16" ry="7.5" fill="#ff85b3" opacity="0.72"/>
      <ellipse cx="148" cy="76" rx="16" ry="7.5" fill="#ff85b3" opacity="0.72"/>
      <path d="M24 79 L28 73 M32 79 L36 73 M144 79 L148 73 M152 79 L156 73" stroke="#ff4f94" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
      <path d="M84 83 Q90 79 96 83" fill="none" stroke="#8c425e" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_royal_gold',
    name: 'Золотые королевские',
    category: 'face',
    colors: ['white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf17" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#fef9c3"/>
        </linearGradient>
      </defs>
      <path d="M28 22 Q48 15 66 23" fill="none" stroke="#967022" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 23 Q132 15 152 22" fill="none" stroke="#967022" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#705114" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="17" fill="url(#mf17)"/>
      <!-- Ромбик-блеск королевский -->
      <polygon points="48,44 53,53 48,62 43,53" fill="#ffffff" opacity="0.9"/>
      <circle cx="39" cy="44" r="4.5" fill="#ffffff"/>
      <path d="M23 44 Q48 22 72 44" fill="none" stroke="#4d360b" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#705114" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="17" fill="url(#mf17)"/>
      <polygon points="132,44 137,53 132,62 127,53" fill="#ffffff" opacity="0.9"/>
      <circle cx="123" cy="44" r="4.5" fill="#ffffff"/>
      <path d="M108 44 Q132 22 157 44" fill="none" stroke="#4d360b" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="5.5" fill="#ffc2b8" opacity="0.55"/>
      <ellipse cx="148" cy="76" rx="12" ry="5.5" fill="#ffc2b8" opacity="0.55"/>
      <path d="M81 80 Q90 88 99 80" fill="none" stroke="#8a4b58" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_icy_sapphire',
    name: 'Ледяные сапфировые',
    category: 'face',
    colors: ['blue', 'white'],
    styles: ['winter', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf18" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1d4ed8"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>
      <path d="M28 23 Q48 16 66 23" fill="none" stroke="#476ca8" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M114 23 Q132 16 152 23" fill="none" stroke="#476ca8" stroke-width="3.8" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="17" fill="url(#mf18)"/>
      <!-- Снежинка-блик -->
      <path d="M48 45 V61 M41 53 H55 M43 48 L53 58 M53 48 L43 58" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
      <circle cx="39" cy="43" r="4.8" fill="#ffffff"/>
      <path d="M24 44 Q48 23 72 44" fill="none" stroke="#172554" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="22" ry="22" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="17" fill="url(#mf18)"/>
      <path d="M132 45 V61 M125 53 H139 M127 48 L137 58 M137 48 L127 58" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
      <circle cx="123" cy="43" r="4.8" fill="#ffffff"/>
      <path d="M108 44 Q132 23 156 44" fill="none" stroke="#172554" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="12" ry="5.5" fill="#bae6fd" opacity="0.65"/>
      <ellipse cx="148" cy="76" rx="12" ry="5.5" fill="#bae6fd" opacity="0.65"/>
      <path d="M83 81 Q90 87 97 81" fill="none" stroke="#536b99" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_strawberry_glitter',
    name: 'Клубничные с блёстками',
    category: 'face',
    colors: ['pink', 'red'],
    styles: ['strawberry', 'cute', 'pastel'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <defs>
        <linearGradient id="mf19" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f43f5e"/>
          <stop offset="100%" stop-color="#fbcfe8"/>
        </linearGradient>
      </defs>
      <path d="M28 22 Q48 14 66 22" fill="none" stroke="#b34264" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 22 Q132 14 152 22" fill="none" stroke="#b34264" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="48" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#881337" stroke-width="2.5"/>
      <ellipse cx="48" cy="54" rx="16" ry="18" fill="url(#mf19)"/>
      <circle cx="48" cy="53" r="6" fill="#881337"/>
      <circle cx="39" cy="43" r="5" fill="#ffffff"/>
      <circle cx="56" cy="59" r="2.8" fill="#fff7b2"/>
      <circle cx="43" cy="62" r="2" fill="#ffffff"/>
      <path d="M24 44 Q48 22 72 44" fill="none" stroke="#5e132b" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="132" cy="52" rx="22" ry="23" fill="#ffffff" stroke="#881337" stroke-width="2.5"/>
      <ellipse cx="132" cy="54" rx="16" ry="18" fill="url(#mf19)"/>
      <circle cx="132" cy="53" r="6" fill="#881337"/>
      <circle cx="123" cy="43" r="5" fill="#ffffff"/>
      <circle cx="140" cy="59" r="2.8" fill="#fff7b2"/>
      <circle cx="127" cy="62" r="2" fill="#ffffff"/>
      <path d="M108 44 Q132 22 156 44" fill="none" stroke="#5e132b" stroke-width="6.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="76" rx="13" ry="6" fill="#ff85a8" opacity="0.68"/>
      <ellipse cx="148" cy="76" rx="13" ry="6" fill="#ff85a8" opacity="0.68"/>
      <path d="M79 79 Q90 93 101 79 Z" fill="#ff6b93" stroke="#881337" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'mega_face_laughing_happy',
    name: 'Смеющиеся счастливые',
    category: 'face',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'casual', 'cozy'],
    pos: { ...FACE_POS },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 104" aria-hidden="true">
      ${SKIN_MASK}
      <path d="M30 24 Q48 15 66 24" fill="none" stroke="#a85c75" stroke-width="4" stroke-linecap="round"/>
      <path d="M114 24 Q132 15 150 24" fill="none" stroke="#a85c75" stroke-width="4" stroke-linecap="round"/>
      <!-- Счастливые дуги-глазки ^^ -->
      <path d="M26 56 Q48 30 70 56" fill="none" stroke="#5c243b" stroke-width="7" stroke-linecap="round"/>
      <path d="M24 52 L18 46" fill="none" stroke="#5c243b" stroke-width="4" stroke-linecap="round"/>
      <path d="M110 56 Q132 30 154 56" fill="none" stroke="#5c243b" stroke-width="7" stroke-linecap="round"/>
      <path d="M156 52 L162 46" fill="none" stroke="#5c243b" stroke-width="4" stroke-linecap="round"/>
      <!-- Яркий счастливый румянец -->
      <ellipse cx="30" cy="74" rx="14" ry="7" fill="#ff94be" opacity="0.72"/>
      <ellipse cx="150" cy="74" rx="14" ry="7" fill="#ff94be" opacity="0.72"/>
      <!-- Широкая смеющаяся улыбка -->
      <path d="M74 75 Q90 98 106 75 Q90 79 74 75 Z" fill="#ff7aa8" stroke="#85355a" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M82 86 Q90 82 98 86" fill="none" stroke="#ffcce0" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
];
