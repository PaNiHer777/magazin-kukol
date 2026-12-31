// Мега-коллекция одежды: 20 платьев и костюмов + 20 кофт (40 уникальных SVG-предметов в пастельном аниме/Gacha-стиле)

export const MEGA_CLOTHES_ITEMS = [
  // ================= 20 ПЛАТЬЕВ И КОСТЮМОВ (category: 'outfit') =================
  {
    id: 'mega_outfit_ballgown',
    name: 'Бальное пышное платье',
    category: 'outfit',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 38, left: 50, width: 62, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffd1e8"/>
          <stop offset="100%" stop-color="#ff8ec4"/>
        </linearGradient>
      </defs>
      <ellipse cx="48" cy="40" rx="20" ry="18" fill="#ffe3f1" stroke="#9e3d6b" stroke-width="3.8"/>
      <ellipse cx="152" cy="40" rx="20" ry="18" fill="#ffe3f1" stroke="#9e3d6b" stroke-width="3.8"/>
      <path d="M62 24 Q100 38 138 24 L130 84 L70 84 Z" fill="url(#mc1)" stroke="#9e3d6b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M70 84 L130 84 C164 114 184 156 184 196 Q142 212 100 204 Q58 212 16 196 C16 156 36 114 70 84 Z" fill="url(#mc1)" stroke="#9e3d6b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M22 192 Q42 206 60 192 Q80 206 100 192 Q120 206 140 192 Q158 206 178 192" fill="none" stroke="#fff7fb" stroke-width="5" stroke-linecap="round"/>
      <path d="M68 84 Q100 112 132 84 L148 134 Q100 152 52 134 Z" fill="#fff5fa" opacity="0.85" stroke="#9e3d6b" stroke-width="3" stroke-linejoin="round"/>
      <rect x="66" y="76" width="68" height="12" rx="6" fill="#ff66a8" stroke="#9e3d6b" stroke-width="3"/>
      <path d="M100 82 L80 70 L82 94 Z M100 82 L120 70 L118 94 Z" fill="#ff85bc" stroke="#9e3d6b" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="100" cy="82" r="6" fill="#fff0f7" stroke="#9e3d6b" stroke-width="2.5"/>
      <circle cx="100" cy="52" r="5" fill="#fff5fa" stroke="#9e3d6b" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_goth_lace',
    name: 'Готическое кружевное платье',
    category: 'outfit',
    colors: ['black', 'purple', 'white'],
    styles: ['gothic'],
    pos: { top: 38, left: 50, width: 58, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#352945"/>
          <stop offset="100%" stop-color="#191324"/>
        </linearGradient>
      </defs>
      <circle cx="48" cy="40" r="19" fill="#2b2138" stroke="#0d0914" stroke-width="4"/>
      <circle cx="152" cy="40" r="19" fill="#2b2138" stroke="#0d0914" stroke-width="4"/>
      <path d="M62 22 L138 22 L128 84 L72 84 Z" fill="url(#mc2)" stroke="#0d0914" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 84 L128 84 L172 194 Q100 212 28 194 Z" fill="url(#mc2)" stroke="#0d0914" stroke-width="4" stroke-linejoin="round"/>
      <path d="M84 26 L116 26 L112 82 L88 82 Z" fill="#efe6ff" stroke="#0d0914" stroke-width="3"/>
      <path d="M88 38 L112 48 M112 38 L88 48 M88 54 L112 64 M112 54 L88 64 M88 70 L112 78 M112 70 L88 78" stroke="#5a3b82" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M32 190 Q46 204 60 190 Q74 204 88 190 Q100 204 112 190 Q126 204 140 190 Q154 204 168 190" fill="none" stroke="#e4d6ff" stroke-width="4" stroke-linecap="round"/>
      <path d="M100 84 L82 74 L84 96 Z M100 84 L118 74 L116 96 Z" fill="#7c4dff" stroke="#0d0914" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="100" cy="84" r="5" fill="#e4d6ff" stroke="#0d0914" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_butterfly_fairy',
    name: 'Платье феи-бабочки',
    category: 'outfit',
    colors: ['purple', 'blue', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 38, left: 50, width: 60, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d8b8ff"/>
          <stop offset="50%" stop-color="#b8e4ff"/>
          <stop offset="100%" stop-color="#ffc8e8"/>
        </linearGradient>
      </defs>
      <path d="M68 42 C18 14 6 68 38 94 C16 110 26 144 64 116 Z" fill="#e6d4ff" opacity="0.88" stroke="#7452a3" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M132 42 C182 14 194 68 162 94 C184 110 174 144 136 116 Z" fill="#e6d4ff" opacity="0.88" stroke="#7452a3" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M68 28 Q100 44 132 28 L126 84 L74 84 Z" fill="url(#mc3)" stroke="#7452a3" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M74 84 L126 84 L166 184 L138 172 L118 202 L100 180 L82 202 L62 172 L34 184 Z" fill="url(#mc3)" stroke="#7452a3" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M100 80 C84 64 70 78 86 92 C72 100 86 112 100 94 C114 112 128 100 114 92 C130 78 116 64 100 80 Z" fill="#fff2fc" stroke="#7452a3" stroke-width="2.8"/>
      <circle cx="38" cy="60" r="6" fill="#ffffff" opacity="0.8"/>
      <circle cx="162" cy="60" r="6" fill="#ffffff" opacity="0.8"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_sailor_suit',
    name: 'Морской костюм-матроска',
    category: 'outfit',
    colors: ['blue', 'white', 'red'],
    styles: ['cute', 'casual'],
    pos: { top: 38, left: 50, width: 56, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M58 22 L142 22 L172 72 L144 82 L132 58 L130 100 L70 100 L68 58 L56 82 L28 72 Z" fill="#ffffff" stroke="#244b7a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M64 22 L100 66 L136 22 Z" fill="#4f94e8" stroke="#244b7a" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M74 28 L100 56 L126 28" fill="none" stroke="#ffffff" stroke-width="3"/>
      <path d="M70 100 L130 100 L158 192 Q100 204 42 192 Z" fill="#3b78c9" stroke="#244b7a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M84 100 L70 194 M100 100 L100 197 M116 100 L130 194" stroke="#244b7a" stroke-width="3"/>
      <path d="M46 180 Q100 192 154 180" fill="none" stroke="#ffffff" stroke-width="4"/>
      <path d="M100 66 L82 58 L86 78 Z M100 66 L118 58 L114 78 Z" fill="#ff4d6d" stroke="#8a1c33" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M96 72 L90 92 M104 72 L110 92" stroke="#ff4d6d" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="66" r="5" fill="#ff4d6d" stroke="#8a1c33" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_sakura_kimono',
    name: 'Кимоно с сакурой',
    category: 'outfit',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cute', 'pastel', 'cozy'],
    pos: { top: 38, left: 50, width: 60, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc5" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe4f0"/>
          <stop offset="100%" stop-color="#ffa6cb"/>
        </linearGradient>
      </defs>
      <path d="M58 24 L20 38 L18 118 L64 114 Z M142 24 L180 38 L182 118 L136 114 Z" fill="#ffb8d6" stroke="#9e4369" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M58 22 L142 22 L146 198 L54 198 Z" fill="url(#mc5)" stroke="#9e4369" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 22 L100 68 L126 22" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M74 22 L100 68 L126 22" fill="none" stroke="#9e4369" stroke-width="3"/>
      <rect x="54" y="80" width="92" height="28" rx="4" fill="#ff6b9d" stroke="#9e4369" stroke-width="3.5"/>
      <line x1="54" y1="94" x2="146" y2="94" stroke="#ffe799" stroke-width="4"/>
      <circle cx="100" cy="94" r="6" fill="#fff5c2" stroke="#9e4369" stroke-width="2.5"/>
      <g fill="#ffffff" stroke="#d4638f" stroke-width="1.8">
        <circle cx="76" cy="144" r="6"/><circle cx="122" cy="164" r="7"/><circle cx="84" cy="178" r="5"/><circle cx="38" cy="84" r="5"/><circle cx="162" cy="84" r="5"/>
      </g>
    </svg>`,
  },
  {
    id: 'mega_outfit_school_uniform',
    name: 'Школьная форма',
    category: 'outfit',
    colors: ['blue', 'white', 'red'],
    styles: ['casual', 'cute'],
    pos: { top: 38, left: 50, width: 56, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M56 22 L144 22 L172 96 L146 102 L134 62 L134 114 L66 114 L66 62 L54 102 L28 96 Z" fill="#2c3e66" stroke="#151f38" stroke-width="4" stroke-linejoin="round"/>
      <path d="M80 22 L100 66 L120 22 Z" fill="#ffffff" stroke="#151f38" stroke-width="3"/>
      <path d="M96 48 L104 48 L106 78 L100 84 L94 78 Z" fill="#e63956" stroke="#7a1527" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="100" cy="88" r="3.5" fill="#ffd166"/><circle cx="100" cy="102" r="3.5" fill="#ffd166"/>
      <path d="M68 114 L132 114 L156 190 Q100 202 44 190 Z" fill="#d93855" stroke="#151f38" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60 154 L140 154 M52 174 L148 174" stroke="#ffffff" stroke-width="2.5" opacity="0.65"/>
      <path d="M82 114 L68 192 M100 114 L100 196 M118 114 L132 192" stroke="#151f38" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_denim_overall',
    name: 'Джинсовый сарафан-комбинезон',
    category: 'outfit',
    colors: ['blue', 'white'],
    styles: ['casual', 'cute'],
    pos: { top: 38, left: 50, width: 54, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M56 24 L144 24 L168 68 L142 78 L130 56 L130 100 L70 100 L70 56 L58 78 L32 68 Z" fill="#fff7fa" stroke="#526a8a" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="70" y="24" width="12" height="36" fill="#63a4ff" stroke="#1e4985" stroke-width="3"/>
      <rect x="118" y="24" width="12" height="36" fill="#63a4ff" stroke="#1e4985" stroke-width="3"/>
      <path d="M68 54 L132 54 L128 100 L152 186 Q100 198 48 186 L72 100 Z" fill="#63a4ff" stroke="#1e4985" stroke-width="4" stroke-linejoin="round"/>
      <rect x="82" y="64" width="36" height="24" rx="5" fill="#4a8ee8" stroke="#1e4985" stroke-width="2.8"/>
      <circle cx="76" cy="58" r="4" fill="#ffd166" stroke="#85580a" stroke-width="1.8"/>
      <circle cx="124" cy="58" r="4" fill="#ffd166" stroke="#85580a" stroke-width="1.8"/>
      <path d="M72 100 L128 100" stroke="#ffe599" stroke-width="2.5" stroke-dasharray="5 4"/>
      <path d="M58 176 Q100 186 142 176" fill="none" stroke="#ffe599" stroke-width="2.5" stroke-dasharray="5 4"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_mermaid_dress',
    name: 'Платье русалки',
    category: 'outfit',
    colors: ['blue', 'green', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 38, left: 50, width: 56, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc8" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8cf2e4"/>
          <stop offset="60%" stop-color="#69c6ff"/>
          <stop offset="100%" stop-color="#b594ff"/>
        </linearGradient>
      </defs>
      <path d="M70 30 Q85 44 100 32 Q115 44 130 30 L126 84 L74 84 Z" fill="#c7b8ff" stroke="#366c7d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M74 84 L126 84 C132 118 124 148 134 166 L166 200 Q130 212 100 194 Q70 212 34 200 L66 166 C76 148 68 118 74 84 Z" fill="url(#mc8)" stroke="#366c7d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M78 106 Q89 116 100 106 Q111 116 122 106 M76 128 Q88 138 100 128 Q112 138 124 128 M80 150 Q90 160 100 150 Q110 160 120 150" fill="none" stroke="#e6fffc" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="85" cy="48" r="9" fill="#ffe6f5" stroke="#366c7d" stroke-width="2.5"/>
      <circle cx="115" cy="48" r="9" fill="#ffe6f5" stroke="#366c7d" stroke-width="2.5"/>
      <circle cx="100" cy="84" r="5" fill="#ffffff" stroke="#366c7d" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_witch_costume',
    name: 'Костюм ведьмочки',
    category: 'outfit',
    colors: ['purple', 'black'],
    styles: ['gothic', 'cute'],
    pos: { top: 38, left: 50, width: 58, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc9" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4d2c7a"/>
          <stop offset="100%" stop-color="#221438"/>
        </linearGradient>
      </defs>
      <path d="M56 24 L26 78 L58 84 L70 52 M144 24 L174 78 L142 84 L130 52" fill="#3a205c" stroke="#130921" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M62 24 L138 24 L128 86 L72 86 Z" fill="url(#mc9)" stroke="#130921" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 86 L128 86 L168 188 L140 176 L118 198 L100 180 L82 198 L60 176 L32 188 Z" fill="url(#mc9)" stroke="#130921" stroke-width="4" stroke-linejoin="round"/>
      <rect x="68" y="78" width="64" height="12" rx="4" fill="#ff9f43" stroke="#130921" stroke-width="3"/>
      <rect x="92" y="76" width="16" height="16" rx="3" fill="#ffe066" stroke="#130921" stroke-width="2.5"/>
      <polygon points="100,40 103,48 112,48 105,53 108,61 100,56 92,61 95,53 88,48 97,48" fill="#ffe066" stroke="#130921" stroke-width="1.8"/>
      <circle cx="68" cy="144" r="4" fill="#ffe066"/><circle cx="132" cy="136" r="4" fill="#ffe066"/><circle cx="100" cy="156" r="5" fill="#ffe066"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_pastel_tracksuit',
    name: 'Пастельный спортивный костюм',
    category: 'outfit',
    colors: ['pastel', 'pink', 'blue'],
    styles: ['sporty', 'casual', 'pastel'],
    pos: { top: 38, left: 50, width: 54, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M56 22 L144 22 L174 94 L148 102 L134 62 L134 106 L66 106 L66 62 L52 102 L26 94 Z" fill="#b8e6ff" stroke="#3c6e91" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 106 L132 106 L142 198 L108 198 L100 144 L92 198 L58 198 Z" fill="#ffc2df" stroke="#3c6e91" stroke-width="4" stroke-linejoin="round"/>
      <line x1="100" y1="22" x2="100" y2="106" stroke="#3c6e91" stroke-width="3.5"/>
      <line x1="34" y1="90" x2="58" y2="30" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="166" y1="90" x2="142" y2="30" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="66" y1="112" x2="60" y2="194" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="134" y1="112" x2="140" y2="194" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="66" y="98" width="68" height="12" rx="4" fill="#ffffff" stroke="#3c6e91" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_strawberry_princess',
    name: 'Платье клубничной принцессы',
    category: 'outfit',
    colors: ['red', 'pink', 'white'],
    styles: ['strawberry', 'cute', 'pastel'],
    pos: { top: 38, left: 50, width: 60, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <circle cx="50" cy="40" r="19" fill="#fff5f7" stroke="#a82846" stroke-width="3.8"/>
      <circle cx="150" cy="40" r="19" fill="#fff5f7" stroke="#a82846" stroke-width="3.8"/>
      <path d="M62 24 L138 24 L130 84 L70 84 Z" fill="#ff7092" stroke="#a82846" stroke-width="4" stroke-linejoin="round"/>
      <path d="M70 84 L130 84 L172 192 Q100 210 28 192 Z" fill="#ffb8cb" stroke="#a82846" stroke-width="4" stroke-linejoin="round"/>
      <path d="M32 186 Q50 200 68 186 Q84 200 100 186 Q116 200 132 186 Q150 200 168 186" fill="none" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round"/>
      <rect x="68" y="76" width="64" height="12" rx="6" fill="#63cf82" stroke="#2c6e40" stroke-width="3"/>
      <g>
        <path d="M70 130 C64 130 62 142 70 148 C78 142 76 130 70 130 Z" fill="#ff3b5c" stroke="#a82846" stroke-width="2"/>
        <path d="M66 130 L74 130 L70 125 Z" fill="#63cf82"/>
        <path d="M130 130 C124 130 122 142 130 148 C138 142 136 130 130 130 Z" fill="#ff3b5c" stroke="#a82846" stroke-width="2"/>
        <path d="M126 130 L134 130 L130 125 Z" fill="#63cf82"/>
        <path d="M100 154 C94 154 92 166 100 172 C108 166 106 154 100 154 Z" fill="#ff3b5c" stroke="#a82846" stroke-width="2"/>
        <path d="M96 154 L104 154 L100 149 Z" fill="#63cf82"/>
      </g>
      <circle cx="100" cy="52" r="6" fill="#ffffff" stroke="#a82846" stroke-width="2.2"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_starry_tunic',
    name: 'Звёздная туника',
    category: 'outfit',
    colors: ['blue', 'purple', 'pastel'],
    styles: ['cute', 'cozy', 'pastel'],
    pos: { top: 38, left: 50, width: 54, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc12" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c4c9e"/>
          <stop offset="100%" stop-color="#7c63c9"/>
        </linearGradient>
      </defs>
      <path d="M56 22 L144 22 L172 86 L146 94 L132 58 L150 184 Q100 198 50 184 L68 58 L54 94 L28 86 Z" fill="url(#mc12)" stroke="#1e2454" stroke-width="4" stroke-linejoin="round"/>
      <path d="M78 22 Q100 40 122 22" fill="none" stroke="#ffe57f" stroke-width="4" stroke-linecap="round"/>
      <polygon points="100,66 105,78 118,78 108,86 112,98 100,90 88,98 92,86 82,78 95,78" fill="#ffe57f" stroke="#b38817" stroke-width="2.2"/>
      <circle cx="72" cy="134" r="4.5" fill="#fff4b8"/><circle cx="128" cy="126" r="4.5" fill="#fff4b8"/><circle cx="102" cy="156" r="5" fill="#fff4b8"/>
      <path d="M52 174 Q100 186 148 174" fill="none" stroke="#ffe57f" stroke-width="3.5" stroke-dasharray="6 5"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_swan_ballerina',
    name: 'Костюм балерины-лебедя',
    category: 'outfit',
    colors: ['white', 'pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 38, left: 50, width: 60, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M72 20 L72 44 M128 20 L128 44" stroke="#d488a8" stroke-width="4" stroke-linecap="round"/>
      <path d="M68 38 Q100 50 132 38 L126 92 L74 92 Z" fill="#ffffff" stroke="#8a7285" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M74 92 L126 92 L180 144 Q154 166 136 154 Q118 172 100 156 Q82 172 64 154 Q46 166 20 144 Z" fill="#fff5fa" stroke="#8a7285" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M64 96 L136 96 L166 136 Q100 154 34 136 Z" fill="#ffe3f0" opacity="0.85" stroke="#c98aa8" stroke-width="2.5"/>
      <path d="M84 56 L100 78 L116 56" fill="none" stroke="#f2b8d0" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="100" cy="92" r="5" fill="#ffb8d6" stroke="#8a7285" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_vintage_polka',
    name: 'Винтажное платье в горошек',
    category: 'outfit',
    colors: ['red', 'white'],
    styles: ['cute', 'casual'],
    pos: { top: 38, left: 50, width: 58, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <pattern id="mc14" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#e6455e"/>
          <circle cx="11" cy="11" r="4" fill="#ffffff"/>
        </pattern>
      </defs>
      <circle cx="52" cy="40" r="16" fill="url(#mc14)" stroke="#7d1929" stroke-width="3.8"/>
      <circle cx="148" cy="40" r="16" fill="url(#mc14)" stroke="#7d1929" stroke-width="3.8"/>
      <path d="M64 24 L136 24 L128 84 L72 84 Z" fill="url(#mc14)" stroke="#7d1929" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 84 L128 84 L168 188 Q100 204 32 188 Z" fill="url(#mc14)" stroke="#7d1929" stroke-width="4" stroke-linejoin="round"/>
      <path d="M78 24 L100 44 L122 24 Z" fill="#ffffff" stroke="#7d1929" stroke-width="3" stroke-linejoin="round"/>
      <rect x="68" y="76" width="64" height="12" rx="5" fill="#ffffff" stroke="#7d1929" stroke-width="3"/>
      <circle cx="100" cy="82" r="5" fill="#e6455e" stroke="#7d1929" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_cozy_jumpsuit',
    name: 'Уютный комбинезон с карманом',
    category: 'outfit',
    colors: ['green', 'pastel', 'white'],
    styles: ['cozy', 'casual'],
    pos: { top: 38, left: 50, width: 52, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M58 22 L142 22 L166 86 L142 92 L132 58 L136 196 L106 196 L100 138 L94 196 L64 196 L68 58 L58 92 L34 86 Z" fill="#b8f0c9" stroke="#3c7a51" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 106 L126 106 L120 136 Q100 144 80 136 Z" fill="#92e0ab" stroke="#3c7a51" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="100" cy="48" r="3.5" fill="#ffffff" stroke="#3c7a51" stroke-width="2"/>
      <circle cx="100" cy="64" r="3.5" fill="#ffffff" stroke="#3c7a51" stroke-width="2"/>
      <circle cx="100" cy="80" r="3.5" fill="#ffffff" stroke="#3c7a51" stroke-width="2"/>
      <path d="M84 22 Q100 36 116 22" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_wedding_mini',
    name: 'Нежное свадебное мини-платье',
    category: 'outfit',
    colors: ['white', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 38, left: 50, width: 58, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M62 32 Q100 46 138 32 L128 86 L72 86 Z" fill="#ffffff" stroke="#9ea4b8" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M72 86 L128 86 L166 174 Q100 192 34 174 Z" fill="#ffffff" stroke="#9ea4b8" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M44 166 Q62 180 80 166 Q100 182 120 166 Q138 180 156 166" fill="none" stroke="#dfe6f5" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M62 34 Q42 54 50 74 M138 34 Q158 54 150 74" fill="none" stroke="#eef2fc" stroke-width="8" stroke-linecap="round"/>
      <path d="M100 84 L78 72 L82 96 Z M100 84 L122 72 L118 96 Z" fill="#f0f4ff" stroke="#9ea4b8" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="100" cy="84" r="5" fill="#fff9d6" stroke="#9ea4b8" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_neon_cyber',
    name: 'Неоновый кибер-костюм',
    category: 'outfit',
    colors: ['black', 'blue', 'pink'],
    styles: ['sporty', 'gothic'],
    pos: { top: 38, left: 50, width: 54, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M58 22 L142 22 L166 84 L142 92 L130 60 L132 104 L68 104 L70 60 L58 92 L34 84 Z" fill="#1e1b2e" stroke="#0d0a17" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 104 L132 104 L152 178 L108 178 L100 140 L92 178 L48 178 Z" fill="#1e1b2e" stroke="#0d0a17" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 32 L100 62 L124 32" fill="none" stroke="#00f0ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="68" y1="100" x2="132" y2="100" stroke="#ff38a8" stroke-width="5"/>
      <line x1="40" y1="78" x2="62" y2="34" stroke="#00f0ff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="160" y1="78" x2="138" y2="34" stroke="#00f0ff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="56" y1="168" x2="90" y2="168" stroke="#ff38a8" stroke-width="4" stroke-linecap="round"/>
      <line x1="110" y1="168" x2="144" y2="168" stroke="#ff38a8" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_unicorn_pajama',
    name: 'Пижамка-единорог',
    category: 'outfit',
    colors: ['rainbow', 'pastel', 'white'],
    styles: ['animal', 'cozy', 'cute', 'pastel'],
    pos: { top: 38, left: 50, width: 54, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc18" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffd1ec"/>
          <stop offset="50%" stop-color="#d4f4ff"/>
          <stop offset="100%" stop-color="#e4d1ff"/>
        </linearGradient>
      </defs>
      <path d="M56 22 L144 22 L172 90 L146 98 L134 62 L138 198 L106 198 L100 144 L94 198 L62 198 L66 62 L54 98 L28 90 Z" fill="url(#mc18)" stroke="#7c639e" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="100" cy="96" rx="28" ry="34" fill="#ffffff" opacity="0.9" stroke="#7c639e" stroke-width="3"/>
      <polygon points="100,72 104,84 116,84 106,92 110,104 100,96 90,104 94,92 84,84 96,84" fill="#ffe066" stroke="#b88c14" stroke-width="2"/>
      <rect x="28" y="84" width="24" height="10" rx="4" fill="#ff9ed2" stroke="#7c639e" stroke-width="2.5"/>
      <rect x="148" y="84" width="24" height="10" rx="4" fill="#ff9ed2" stroke="#7c639e" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'mega_outfit_daisy_sundress',
    name: 'Летний сарафан с ромашками',
    category: 'outfit',
    colors: ['green', 'white', 'pastel'],
    styles: ['cute', 'casual', 'pastel'],
    pos: { top: 38, left: 50, width: 56, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <path d="M72 18 L72 44 M128 18 L128 44" stroke="#4f8f5c" stroke-width="5" stroke-linecap="round"/>
      <path d="M64 42 L136 42 L130 88 L70 88 Z" fill="#fff7b8" stroke="#4f8f5c" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M70 88 L130 88 L164 190 Q100 204 36 190 Z" fill="#c7f5c4" stroke="#4f8f5c" stroke-width="4" stroke-linejoin="round"/>
      <rect x="68" y="80" width="64" height="10" rx="5" fill="#ffffff" stroke="#4f8f5c" stroke-width="2.8"/>
      <g>
        <circle cx="74" cy="134" r="9" fill="#ffffff" stroke="#4f8f5c" stroke-width="2"/><circle cx="74" cy="134" r="4" fill="#ffd13b"/>
        <circle cx="126" cy="144" r="9" fill="#ffffff" stroke="#4f8f5c" stroke-width="2"/><circle cx="126" cy="144" r="4" fill="#ffd13b"/>
        <circle cx="96" cy="168" r="8" fill="#ffffff" stroke="#4f8f5c" stroke-width="2"/><circle cx="96" cy="168" r="3.5" fill="#ffd13b"/>
      </g>
    </svg>`,
  },
  {
    id: 'mega_outfit_royal_cape',
    name: 'Королевский наряд с накидкой',
    category: 'outfit',
    colors: ['red', 'white', 'purple'],
    styles: ['cute', 'winter'],
    pos: { top: 38, left: 50, width: 62, zIndex: 20 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" aria-hidden="true">
      <defs>
        <linearGradient id="mc20" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c92a4b"/>
          <stop offset="100%" stop-color="#7a1533"/>
        </linearGradient>
      </defs>
      <path d="M52 24 L148 24 L182 178 Q100 198 18 178 Z" fill="url(#mc20)" stroke="#4a0b1d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 28 L132 28 L126 92 L152 192 Q100 204 48 192 L74 92 Z" fill="#fff7fa" stroke="#4a0b1d" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M52 24 Q100 42 148 24 L154 44 Q100 60 46 44 Z" fill="#ffffff" stroke="#4a0b1d" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="100" cy="48" r="7" fill="#ffd166" stroke="#7a540b" stroke-width="2.5"/>
      <rect x="70" y="84" width="60" height="10" rx="4" fill="#ffd166" stroke="#7a540b" stroke-width="2.8"/>
    </svg>`,
  },

  // ================= 20 КОФТ (category: 'top') =================
  {
    id: 'mega_top_cropped_hoodie',
    name: 'Укороченный пастельный худи',
    category: 'top',
    colors: ['pink', 'pastel'],
    styles: ['casual', 'sporty', 'pastel', 'cute'],
    pos: { top: 39, left: 50, width: 52, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <defs>
        <linearGradient id="mt1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffd4eb"/>
          <stop offset="100%" stop-color="#d6c4ff"/>
        </linearGradient>
      </defs>
      <path d="M46 18 L134 18 L164 88 L138 96 L126 60 L128 100 L52 100 L54 60 L42 96 L16 88 Z" fill="url(#mt1)" stroke="#7c5699" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 18 Q90 38 112 18" fill="none" stroke="#7c5699" stroke-width="3.5"/>
      <line x1="80" y1="30" x2="78" y2="58" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="100" y1="30" x2="102" y2="58" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="52" y="92" width="76" height="10" rx="4" fill="#ffffff" stroke="#7c5699" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'mega_top_knit_cardigan',
    name: 'Вязаный кардиган на пуговках',
    category: 'top',
    colors: ['pastel', 'white', 'pink'],
    styles: ['cozy', 'cute', 'winter'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 16 L134 16 L164 94 L138 102 L126 62 L128 114 L52 114 L54 62 L42 102 L16 94 Z" fill="#ffe6cc" stroke="#9e6d43" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 16 L90 50 L106 16 Z" fill="#ffffff" stroke="#9e6d43" stroke-width="3"/>
      <line x1="90" y1="50" x2="90" y2="114" stroke="#9e6d43" stroke-width="3.5"/>
      <circle cx="90" cy="64" r="4" fill="#d98a54" stroke="#9e6d43" stroke-width="1.8"/>
      <circle cx="90" cy="82" r="4" fill="#d98a54" stroke="#9e6d43" stroke-width="1.8"/>
      <circle cx="90" cy="100" r="4" fill="#d98a54" stroke="#9e6d43" stroke-width="1.8"/>
      <path d="M68 58 L68 108 M112 58 L112 108" stroke="#f0c497" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_top_jabot_blouse',
    name: 'Блузка с жабо и бантом',
    category: 'top',
    colors: ['white', 'pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 39, left: 50, width: 52, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <circle cx="42" cy="40" r="20" fill="#ffffff" stroke="#856b8a" stroke-width="3.8"/>
      <circle cx="138" cy="40" r="20" fill="#ffffff" stroke="#856b8a" stroke-width="3.8"/>
      <path d="M52 18 L128 18 L124 112 L56 112 Z" fill="#ffffff" stroke="#856b8a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M82 28 Q74 44 82 58 Q74 72 82 86 L98 86 Q106 72 98 58 Q106 44 98 28 Z" fill="#fff0f8" stroke="#c98fb0" stroke-width="2.5"/>
      <path d="M90 34 L72 24 L74 44 Z M90 34 L108 24 L106 44 Z" fill="#ff94c2" stroke="#856b8a" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="90" cy="34" r="4.5" fill="#ff70ad" stroke="#856b8a" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_top_cat_tee',
    name: 'Футболка с котиком',
    category: 'top',
    colors: ['white', 'pink', 'pastel'],
    styles: ['animal', 'cute', 'casual'],
    pos: { top: 39, left: 50, width: 50, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M48 18 L132 18 L160 62 L134 72 L124 54 L126 112 L54 112 L56 54 L46 72 L20 62 Z" fill="#fff5fa" stroke="#995c78" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 58 L70 42 L84 50 Z M104 58 L110 42 L96 50 Z" fill="#ffb8d4" stroke="#995c78" stroke-width="2.8" stroke-linejoin="round"/>
      <ellipse cx="90" cy="68" rx="20" ry="16" fill="#ffd4e6" stroke="#995c78" stroke-width="3"/>
      <circle cx="82" cy="66" r="2.8" fill="#4a2b3a"/><circle cx="98" cy="66" r="2.8" fill="#4a2b3a"/>
      <path d="M87 72 Q90 76 93 72" fill="none" stroke="#4a2b3a" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_top_striped_longsleeve',
    name: 'Полосатый лонгслив',
    category: 'top',
    colors: ['blue', 'white'],
    styles: ['casual', 'cozy'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <defs>
        <pattern id="mt5" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="8" fill="#ffffff"/>
          <rect y="8" width="16" height="8" fill="#7ab8ff"/>
        </pattern>
      </defs>
      <path d="M46 18 L134 18 L164 96 L138 102 L126 62 L128 112 L52 112 L54 62 L42 102 L16 96 Z" fill="url(#mt5)" stroke="#2f5b8f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 18 Q90 32 108 18" fill="none" stroke="#2f5b8f" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_top_varsity_bomber',
    name: 'Университетский бомбер',
    category: 'top',
    colors: ['red', 'white'],
    styles: ['sporty', 'casual'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L16 92 L42 98 L56 60 Z M134 18 L164 92 L138 98 L124 60 Z" fill="#fff7f0" stroke="#7a1c2e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M48 18 L132 18 L128 112 L52 112 Z" fill="#e64560" stroke="#7a1c2e" stroke-width="4" stroke-linejoin="round"/>
      <line x1="90" y1="22" x2="90" y2="112" stroke="#7a1c2e" stroke-width="3.5"/>
      <circle cx="90" cy="44" r="3" fill="#ffffff"/><circle cx="90" cy="66" r="3" fill="#ffffff"/><circle cx="90" cy="88" r="3" fill="#ffffff"/>
      <rect x="52" y="102" width="76" height="10" rx="3" fill="#ffffff" stroke="#7a1c2e" stroke-width="3"/>
      <path d="M64 46 L72 64 M76 46 L68 64" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_top_heart_sweater',
    name: 'Свитер с сердечком',
    category: 'top',
    colors: ['pink', 'red', 'pastel'],
    styles: ['cozy', 'cute', 'winter'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L134 18 L164 94 L138 102 L126 62 L128 114 L52 114 L54 62 L42 102 L16 94 Z" fill="#ffc4dc" stroke="#9e4368" stroke-width="4" stroke-linejoin="round"/>
      <path d="M90 54 C80 38 60 48 68 64 C74 76 90 88 90 88 C90 88 106 76 112 64 C120 48 100 38 90 54 Z" fill="#ff547e" stroke="#9e4368" stroke-width="3"/>
      <rect x="52" y="104" width="76" height="10" rx="4" fill="#ff9ec4" stroke="#9e4368" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'mega_top_denim_jacket',
    name: 'Джинсовая курточка',
    category: 'top',
    colors: ['blue'],
    styles: ['casual', 'sporty'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L134 18 L164 92 L138 100 L126 60 L128 110 L52 110 L54 60 L42 100 L16 92 Z" fill="#63a4ff" stroke="#1e4985" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 18 L84 40 L90 28 L96 40 L112 18 Z" fill="#8cc0ff" stroke="#1e4985" stroke-width="3" stroke-linejoin="round"/>
      <line x1="90" y1="28" x2="90" y2="110" stroke="#1e4985" stroke-width="3.5"/>
      <rect x="60" y="54" width="22" height="18" rx="3" fill="#4a8ee8" stroke="#1e4985" stroke-width="2.5"/>
      <rect x="98" y="54" width="22" height="18" rx="3" fill="#4a8ee8" stroke="#1e4985" stroke-width="2.5"/>
      <circle cx="90" cy="48" r="3.2" fill="#ffd166"/><circle cx="90" cy="70" r="3.2" fill="#ffd166"/><circle cx="90" cy="92" r="3.2" fill="#ffd166"/>
    </svg>`,
  },
  {
    id: 'mega_top_leather_biker',
    name: 'Чёрная кожаная косуха',
    category: 'top',
    colors: ['black'],
    styles: ['gothic', 'casual'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L134 18 L164 94 L138 102 L126 62 L128 110 L52 110 L54 62 L42 102 L16 94 Z" fill="#2a2433" stroke="#0e0b14" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 18 L86 52 L60 44 Z M112 18 L94 52 L120 44 Z" fill="#3e354a" stroke="#0e0b14" stroke-width="3" stroke-linejoin="round"/>
      <line x1="98" y1="36" x2="82" y2="110" stroke="#cbd5e1" stroke-width="3.5" stroke-dasharray="4 3"/>
      <rect x="52" y="98" width="76" height="10" rx="3" fill="#18141f" stroke="#0e0b14" stroke-width="2.8"/>
      <rect x="84" y="96" width="12" height="14" rx="2" fill="#e2e8f0" stroke="#0e0b14" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_top_offshoulder_summer',
    name: 'Летний топ с открытыми плечами',
    category: 'top',
    colors: ['pastel', 'pink', 'white'],
    styles: ['cute', 'casual', 'pastel'],
    pos: { top: 39, left: 50, width: 50, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M26 42 Q90 56 154 42 L144 76 L126 70 L124 106 L56 106 L54 70 L36 76 Z" fill="#ffe0b8" stroke="#b36d3b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M26 42 Q58 66 90 54 Q122 66 154 42 L148 64 Q120 82 90 70 Q60 82 32 64 Z" fill="#fff2e0" stroke="#b36d3b" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="90" cy="64" r="5" fill="#ff94b8" stroke="#b36d3b" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_top_turtleneck_pendant',
    name: 'Водолазка с кулоном',
    category: 'top',
    colors: ['purple', 'pastel'],
    styles: ['cozy', 'winter', 'casual'],
    pos: { top: 39, left: 50, width: 52, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <rect x="70" y="8" width="40" height="18" rx="6" fill="#c9b0ff" stroke="#5e4399" stroke-width="3.8"/>
      <path d="M46 22 L134 22 L162 96 L138 102 L126 62 L126 112 L54 112 L54 62 L42 102 L18 96 Z" fill="#d9c7ff" stroke="#5e4399" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 26 Q90 62 104 26" fill="none" stroke="#ffd166" stroke-width="3"/>
      <polygon points="90,52 96,62 90,72 84,62" fill="#ffe57f" stroke="#a67c14" stroke-width="2.2"/>
    </svg>`,
  },
  {
    id: 'mega_top_cloud_sweatshirt',
    name: 'Свитшот с облачками',
    category: 'top',
    colors: ['blue', 'white', 'pastel'],
    styles: ['cozy', 'cute', 'pastel'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L134 18 L164 94 L138 102 L126 62 L128 112 L52 112 L54 62 L42 102 L16 94 Z" fill="#a8dcff" stroke="#3c739e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M70 72 C62 72 60 60 68 58 C70 48 84 46 90 54 C96 46 110 48 112 58 C120 60 118 72 110 72 Z" fill="#ffffff" stroke="#3c739e" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="64" cy="92" r="4" fill="#ffffff"/><circle cx="116" cy="88" r="5" fill="#ffffff"/>
    </svg>`,
  },
  {
    id: 'mega_top_argyle_vest',
    name: 'Вязаная жилетка в ромбик',
    category: 'top',
    colors: ['green', 'white', 'pastel'],
    styles: ['cozy', 'casual', 'cute'],
    pos: { top: 39, left: 50, width: 52, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L134 18 L160 66 L134 74 L124 54 L124 112 L56 112 L56 54 L46 74 L20 66 Z" fill="#ffffff" stroke="#3b6e52" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M56 18 L124 18 L126 112 L54 112 Z" fill="#a8e8c0" stroke="#3b6e52" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 18 L90 48 L108 18 Z" fill="#ffffff" stroke="#3b6e52" stroke-width="3"/>
      <polygon points="74,64 84,78 74,92 64,78" fill="#ffe899" stroke="#3b6e52" stroke-width="2.2"/>
      <polygon points="106,64 116,78 106,92 96,78" fill="#ffe899" stroke="#3b6e52" stroke-width="2.2"/>
      <polygon points="90,50 100,64 90,78 80,64" fill="#70c994" stroke="#3b6e52" stroke-width="2.2"/>
    </svg>`,
  },
  {
    id: 'mega_top_oversized_shirt',
    name: 'Рубашка оверсайз',
    category: 'top',
    colors: ['white', 'blue', 'pastel'],
    styles: ['casual', 'cozy'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M44 16 L136 16 L166 90 L140 98 L128 60 L132 116 Q90 124 48 116 L52 60 L40 98 L14 90 Z" fill="#e6f2ff" stroke="#4a6c94" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 16 L90 36 L108 16 Z" fill="#ffffff" stroke="#4a6c94" stroke-width="3"/>
      <line x1="90" y1="36" x2="90" y2="118" stroke="#4a6c94" stroke-width="3"/>
      <rect x="102" y="54" width="20" height="20" rx="3" fill="#ffffff" stroke="#4a6c94" stroke-width="2.5"/>
      <circle cx="90" cy="54" r="3" fill="#4a6c94"/><circle cx="90" cy="76" r="3" fill="#4a6c94"/><circle cx="90" cy="98" r="3" fill="#4a6c94"/>
    </svg>`,
  },
  {
    id: 'mega_top_butterfly_crop',
    name: 'Кроп-топ с бабочкой',
    category: 'top',
    colors: ['purple', 'pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 39, left: 50, width: 48, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <defs>
        <linearGradient id="mt15" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f0b8ff"/>
          <stop offset="100%" stop-color="#ffb8dc"/>
        </linearGradient>
      </defs>
      <path d="M62 16 L62 42 M118 16 L118 42" stroke="#7d4399" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M56 38 L124 38 L120 96 L60 96 Z" fill="url(#mt15)" stroke="#7d4399" stroke-width="4" stroke-linejoin="round"/>
      <path d="M90 62 C74 44 60 60 76 72 C64 80 78 90 90 76 C102 90 116 80 104 72 C120 60 106 44 90 62 Z" fill="#ffffff" stroke="#7d4399" stroke-width="2.8" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'mega_top_fluffy_bolero',
    name: 'Пушистая меховая накидка',
    category: 'top',
    colors: ['white', 'pink', 'pastel'],
    styles: ['winter', 'cozy', 'cute'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 22 C30 22 20 44 24 68 C28 84 46 88 58 80 C66 94 82 96 90 86 C98 96 114 94 122 80 C134 88 152 84 156 68 C160 44 150 22 134 22 Q90 36 46 22 Z" fill="#fff7fb" stroke="#b3829e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M90 48 L74 38 L76 58 Z M90 48 L106 38 L104 58 Z" fill="#ff9cc4" stroke="#b3829e" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="90" cy="48" r="5" fill="#ffd6e8" stroke="#b3829e" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mega_top_sport_zipjacket',
    name: 'Спортивная олимпийка',
    category: 'top',
    colors: ['blue', 'white', 'red'],
    styles: ['sporty', 'casual'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L134 18 L164 94 L138 102 L126 62 L128 112 L52 112 L54 62 L42 102 L16 94 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M52 46 L128 46 L128 66 L52 66 Z" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.5"/>
      <path d="M52 66 L128 66 L128 76 L52 76 Z" fill="#ef4444"/>
      <line x1="90" y1="18" x2="90" y2="112" stroke="#1e3a8a" stroke-width="3.5"/>
      <rect x="74" y="10" width="32" height="14" rx="4" fill="#1e3a8a"/>
    </svg>`,
  },
  {
    id: 'mega_top_corset_laceup',
    name: 'Корсетный топ со шнуровкой',
    category: 'top',
    colors: ['pink', 'black', 'pastel'],
    styles: ['cute', 'gothic'],
    pos: { top: 39, left: 50, width: 48, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M60 18 L60 40 M120 18 L120 40" stroke="#7d2e52" stroke-width="4" stroke-linecap="round"/>
      <path d="M54 34 Q72 26 90 38 Q108 26 126 34 L118 106 Q90 116 62 106 Z" fill="#ff9cc4" stroke="#7d2e52" stroke-width="4" stroke-linejoin="round"/>
      <path d="M78 46 L102 58 M102 46 L78 58 M78 66 L102 78 M102 66 L78 78 M78 86 L102 98 M102 86 L78 98" stroke="#2b1824" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_top_rainbow_sweatshirt',
    name: 'Свитшот с радугой',
    category: 'top',
    colors: ['rainbow', 'white', 'pastel'],
    styles: ['cute', 'cozy', 'pastel'],
    pos: { top: 39, left: 50, width: 54, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <path d="M46 18 L134 18 L164 94 L138 102 L126 62 L128 112 L52 112 L54 62 L42 102 L16 94 Z" fill="#ffffff" stroke="#7c639e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M64 82 A26 26 0 0 1 116 82" fill="none" stroke="#ff85b3" stroke-width="6" stroke-linecap="round"/>
      <path d="M70 82 A20 20 0 0 1 110 82" fill="none" stroke="#ffe066" stroke-width="6" stroke-linecap="round"/>
      <path d="M76 82 A14 14 0 0 1 104 82" fill="none" stroke="#80e8b8" stroke-width="6" stroke-linecap="round"/>
      <path d="M82 82 A8 8 0 0 1 98 82" fill="none" stroke="#85c4ff" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'mega_top_lace_blouse',
    name: 'Кружевная нежная блузка',
    category: 'top',
    colors: ['white', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 39, left: 50, width: 52, zIndex: 21 },
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130" aria-hidden="true">
      <circle cx="44" cy="42" r="18" fill="#fffafc" stroke="#99809c" stroke-width="3.8"/>
      <circle cx="136" cy="42" r="18" fill="#fffafc" stroke="#99809c" stroke-width="3.8"/>
      <path d="M54 20 L126 20 L122 110 L58 110 Z" fill="#fffafc" stroke="#99809c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M58 106 Q68 118 78 106 Q90 118 102 106 Q112 118 122 106" fill="none" stroke="#e0cde3" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M68 20 Q90 42 112 20" fill="#f7ebf9" stroke="#99809c" stroke-width="3"/>
      <circle cx="90" cy="46" r="3.5" fill="#d4b8d9"/><circle cx="90" cy="64" r="3.5" fill="#d4b8d9"/><circle cx="90" cy="82" r="3.5" fill="#d4b8d9"/>
    </svg>`,
  },
];
