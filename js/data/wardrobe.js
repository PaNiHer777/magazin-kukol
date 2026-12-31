// Каталог кукол, причёсок, одежды и аксессуаров — чистая векторная аниме-графика (SVG)
// Позиционирование задаётся в процентах от контейнера куклы (230x330)
import { EXTRA_WARDROBE_ITEMS } from './wardrobe_extra.js?v=2.3';
import { FACE_WARDROBE_ITEMS } from './wardrobe_faces.js?v=2.3';
import { NEWYEAR_AND_SHOES_ITEMS } from './wardrobe_newyear.js?v=2.3';
import { VIP_WARDROBE_ITEMS } from './wardrobe_vip.js?v=2.3';
import { DENIM_WARDROBE_ITEMS } from './wardrobe_denim.js?v=2.3';
import { MEGA_HEAD_ITEMS } from './wardrobe_mega_head.js?v=2.3';
import { MEGA_CLOTHES_ITEMS } from './wardrobe_mega_clothes.js?v=2.3';
import { MEGA_BOTTOMS_ITEMS } from './wardrobe_mega_bottoms.js?v=2.3';
import { MEGA_EXTRAS_ITEMS } from './wardrobe_mega_extras.js?v=2.3';

export const DOLLS = [
  {
    id: 'doll_1',
    name: 'Розовые глазки',
    src: 'assets/dolls/doll_1.png',
  },
  {
    id: 'doll_2',
    name: 'Милая крошка',
    src: 'assets/dolls/doll_2.png',
  },
];

export const WARDROBE_CATEGORIES = [
  { id: 'hair', label: 'Причёски', icon: '💇‍♀️' },
  { id: 'face', label: 'Лица', icon: '😊' },
  { id: 'outfit', label: 'Платья и костюмы', icon: '👗' },
  { id: 'top', label: 'Кофты', icon: '👚' },
  { id: 'skirt', label: 'Юбки и джинсы', icon: '👖' },
  { id: 'shoes', label: 'Обувь', icon: '👟' },
  { id: 'accessory', label: 'Аксессуары', icon: '🎀' },
  { id: 'hand', label: 'В руки', icon: '👜' },
];

export const COLOR_LABELS = {
  pink: 'розовый',
  black: 'чёрный',
  blue: 'голубой',
  green: 'зелёный',
  red: 'красный',
  white: 'белый',
  purple: 'фиолетовый',
  pastel: 'пастельный',
  rainbow: 'радужный',
};

export const STYLE_LABELS = {
  cute: 'милый',
  gothic: 'готический',
  pastel: 'нежный',
  casual: 'повседневный',
  cozy: 'уютный',
  strawberry: 'клубничный',
  animal: 'со зверушками',
  sporty: 'спортивный',
  winter: 'новогодний',
};

export const WARDROBE_ITEMS = [
  // ================= ПРИЧЁСКИ (6 шт.) =================
  {
    id: 'hair_pink_twin',
    name: 'Розовые хвостики-сердечки',
    category: 'hair',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">
      <!-- Хвостики -->
      <path d="M52 54 C14 54 6 122 24 166 C34 182 54 172 56 148 C58 124 48 100 58 80 Z" fill="#ffb3d1" stroke="#b85a82" stroke-width="4" stroke-linejoin="round"/>
      <path d="M168 54 C206 54 214 122 196 166 C186 182 166 172 164 148 C162 124 172 100 162 80 Z" fill="#ffb3d1" stroke="#b85a82" stroke-width="4" stroke-linejoin="round"/>
      <!-- Сердечки-резинки -->
      <path d="M56 46 C48 34 32 42 42 54 L56 64 L66 52 C72 44 62 36 56 46 Z" fill="#ff7aa8" stroke="#b85a82" stroke-width="3"/>
      <path d="M164 46 C172 34 188 42 178 54 L164 64 L154 52 C148 44 158 36 164 46 Z" fill="#ff7aa8" stroke="#b85a82" stroke-width="3"/>
      <!-- Верх и чёлка с вырезом для лица -->
      <path d="M48 84 C44 30 78 10 110 10 C142 10 176 30 172 84 C168 104 160 118 152 122 C158 92 152 68 142 62 C136 78 126 84 122 66 C116 84 104 84 98 66 C94 84 84 78 78 62 C68 68 62 92 68 122 C60 118 52 104 48 84 Z" fill="#ffc4dc" stroke="#b85a82" stroke-width="4" stroke-linejoin="round"/>
      <!-- Блики -->
      <path d="M74 36 Q110 24 146 36" fill="none" stroke="#fff0f7" stroke-width="6" stroke-linecap="round" opacity="0.85"/>
    </svg>`,
  },
  {
    id: 'hair_peach',
    name: 'Персиковая с ободком',
    category: 'hair',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'cozy', 'pastel'],
    pos: { top: 2, left: 50, width: 70, zIndex: 30 },
    svg: `<svg viewBox="0 0 200 180" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 92 C28 32 62 12 100 12 C138 12 172 32 164 92 C160 126 150 150 138 156 C146 118 144 74 134 62 C126 82 114 86 108 66 C102 86 92 86 86 66 C80 84 70 78 66 62 C56 74 54 118 62 156 C50 150 40 126 36 92 Z" fill="#ffc6b8" stroke="#b56758" stroke-width="4" stroke-linejoin="round"/>
      <!-- Ободок -->
      <path d="M40 62 C48 22 74 10 100 10 C126 10 152 22 160 62" fill="none" stroke="#ff7a99" stroke-width="10" stroke-linecap="round"/>
      <path d="M44 58 C52 24 76 13 100 13 C124 13 148 24 156 58" fill="none" stroke="#ffdbe6" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 8"/>
      <path d="M68 42 Q100 32 132 42" fill="none" stroke="#fff4f0" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    </svg>`,
  },
  {
    id: 'hair_rainbow',
    name: 'Радужная пастельная',
    category: 'hair',
    colors: ['rainbow', 'pastel', 'pink', 'blue'],
    styles: ['cute', 'pastel'],
    pos: { top: 3, left: 50, width: 68, zIndex: 30 },
    svg: `<svg viewBox="0 0 200 165" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rbwHair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffb8dc"/>
          <stop offset="35%" stop-color="#ffe7b3"/>
          <stop offset="68%" stop-color="#b8f2dc"/>
          <stop offset="100%" stop-color="#bde0ff"/>
        </linearGradient>
      </defs>
      <path d="M36 90 C30 30 64 10 100 10 C136 10 170 30 164 90 C160 118 148 136 138 140 C146 104 142 68 132 58 C126 78 116 80 110 62 C102 82 90 80 84 62 C78 78 68 74 64 58 C56 70 54 106 62 140 C52 136 40 118 36 90 Z" fill="url(#rbwHair)" stroke="#8b739c" stroke-width="4" stroke-linejoin="round"/>
      <!-- Две маленькие заколочки-бантики -->
      <path d="M138 96 L152 90 L152 104 Z M164 96 L152 90 L152 104 Z" fill="#ff9cc0" stroke="#8b739c" stroke-width="2.5"/>
      <path d="M68 36 Q100 24 132 36" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
    </svg>`,
  },
  {
    id: 'hair_black_wolf',
    name: 'Чёрная волчья стрижка',
    category: 'hair',
    colors: ['black'],
    styles: ['gothic', 'casual'],
    pos: { top: 2, left: 50, width: 72, zIndex: 30 },
    svg: `<svg viewBox="0 0 210 185" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 96 L20 118 L40 122 L28 152 L56 146 L52 168 L70 150 C62 114 62 72 72 60 C78 82 88 84 94 64 C102 86 112 86 118 64 C124 84 134 80 138 60 C148 72 148 114 140 150 L158 168 L154 146 L182 152 L170 122 L190 118 L174 96 C178 36 146 12 105 12 C64 12 32 36 36 96 Z" fill="#2e2a36" stroke="#14111a" stroke-width="4" stroke-linejoin="round"/>
      <!-- Ахогэ (торчащая прядка) -->
      <path d="M105 14 Q112 0 126 6" fill="none" stroke="#2e2a36" stroke-width="5" stroke-linecap="round"/>
      <path d="M70 38 Q105 26 140 38" fill="none" stroke="#6c6380" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    </svg>`,
  },
  {
    id: 'hair_pink_curls',
    name: 'Розовые локоны',
    category: 'hair',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'pastel', 'strawberry'],
    pos: { top: 2, left: 50, width: 70, zIndex: 30 },
    svg: `<svg viewBox="0 0 200 190" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 86 C30 28 64 10 100 10 C136 10 170 28 164 86 C168 122 158 160 144 176 C132 168 136 144 142 126 C146 100 142 70 132 60 C124 80 114 82 108 62 C100 84 90 82 84 62 C78 80 70 74 66 60 C58 70 54 100 58 126 C64 144 68 168 56 176 C42 160 32 122 36 86 Z" fill="#ffa8cc" stroke="#b04f77" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="52" cy="144" r="7" fill="#ff6699" stroke="#b04f77" stroke-width="2.5"/>
      <circle cx="148" cy="144" r="7" fill="#ff6699" stroke="#b04f77" stroke-width="2.5"/>
      <path d="M68 34 Q100 22 132 34" fill="none" stroke="#ffeef6" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_cyan_bob',
    name: 'Голубое каре',
    category: 'hair',
    colors: ['blue', 'pastel'],
    styles: ['cute', 'pastel', 'casual'],
    pos: { top: 2, left: 50, width: 68, zIndex: 30 },
    svg: `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 90 C32 30 64 10 100 10 C136 10 168 30 164 90 C166 120 156 144 138 150 C142 118 142 72 132 60 C124 80 112 82 106 62 C100 82 90 82 84 62 C78 80 70 76 66 60 C58 72 58 118 62 150 C44 144 34 120 36 90 Z" fill="#aee8ff" stroke="#4b89ad" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 36 Q100 24 132 36" fill="none" stroke="#eefaff" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_long_angel',
    name: 'Длинные ангельские прямые',
    category: 'hair',
    colors: ['white', 'pastel'],
    styles: ['cute', 'pastel', 'cozy'],
    pos: { top: 2, left: 50, width: 74, zIndex: 30 },
    svg: `<svg viewBox="0 0 210 265" xmlns="http://www.w3.org/2000/svg">
      <!-- Длинные прямые пряди до пояса -->
      <path d="M40 76 C36 24 70 10 105 10 C140 10 174 24 170 76 L178 242 Q156 254 140 242 L144 114 C144 82 140 62 132 58 C124 78 114 80 108 60 C102 80 92 80 86 60 C80 78 72 74 68 58 C60 64 56 86 58 114 L64 242 Q48 254 28 242 Z" fill="#f7f5ff" stroke="#968db8" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 34 Q105 22 138 34" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
      <line x1="46" y1="142" x2="42" y2="232" stroke="#ded9f2" stroke-width="3" stroke-linecap="round"/>
      <line x1="162" y1="142" x2="166" y2="232" stroke="#ded9f2" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_twin_braids',
    name: 'Две рыжие косы с бантиками',
    category: 'hair',
    colors: ['red', 'pastel'],
    styles: ['cute', 'casual', 'cozy'],
    pos: { top: 2, left: 50, width: 76, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 245" xmlns="http://www.w3.org/2000/svg">
      <!-- Левая коса -->
      <ellipse cx="46" cy="128" rx="14" ry="12" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <ellipse cx="42" cy="148" rx="13" ry="12" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <ellipse cx="40" cy="168" rx="12" ry="11" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <ellipse cx="38" cy="188" rx="11" ry="10" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <path d="M38 198 L28 224 L48 222 Z" fill="#f5965b" stroke="#944722" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Правая коса -->
      <ellipse cx="174" cy="128" rx="14" ry="12" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <ellipse cx="178" cy="148" rx="13" ry="12" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <ellipse cx="180" cy="168" rx="12" ry="11" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <ellipse cx="182" cy="188" rx="11" ry="10" fill="#f5965b" stroke="#944722" stroke-width="3.5"/>
      <path d="M182 198 L192 224 L172 222 Z" fill="#f5965b" stroke="#944722" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Бантики на косах -->
      <path d="M38 198 L22 190 L24 206 Z M38 198 L54 190 L52 206 Z" fill="#ff5478" stroke="#8a2038" stroke-width="2.5"/>
      <path d="M182 198 L166 190 L168 206 Z M182 198 L198 190 L196 206 Z" fill="#ff5478" stroke="#8a2038" stroke-width="2.5"/>
      <!-- Верх и чёлка -->
      <path d="M46 86 C42 28 76 10 110 10 C144 10 178 28 174 86 C172 106 164 120 154 124 C158 92 152 68 142 60 C134 78 122 82 114 62 C106 82 96 80 88 62 C82 78 72 74 68 60 C58 68 54 92 60 124 C50 120 46 106 46 86 Z" fill="#ffa86e" stroke="#944722" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 34 Q110 22 146 34" fill="none" stroke="#ffdfc9" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_space_buns',
    name: 'Лавандовые космо-пучки',
    category: 'hair',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel', 'sporty'],
    pos: { top: -3, left: 50, width: 76, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 175" xmlns="http://www.w3.org/2000/svg">
      <!-- Два круглых пучка сверху -->
      <circle cx="48" cy="40" r="30" fill="#c9b3ff" stroke="#644a94" stroke-width="4"/>
      <circle cx="172" cy="40" r="30" fill="#c9b3ff" stroke="#644a94" stroke-width="4"/>
      <path d="M36 30 Q48 20 60 30" fill="none" stroke="#f0e8ff" stroke-width="4" stroke-linecap="round"/>
      <path d="M160 30 Q172 20 184 30" fill="none" stroke="#f0e8ff" stroke-width="4" stroke-linecap="round"/>
      <!-- Ленточки у пучков -->
      <path d="M58 64 L44 76 L58 76 Z M162 64 L176 76 L162 76 Z" fill="#ff9cc4" stroke="#644a94" stroke-width="2.5"/>
      <!-- Голова + тонкие боковые пряди -->
      <path d="M48 98 C44 46 76 26 110 26 C144 26 176 46 172 98 C170 128 160 156 150 162 C154 128 152 88 142 78 C134 96 124 98 118 80 C110 98 98 98 92 80 C86 96 76 92 72 78 C62 88 60 128 64 162 C54 156 48 128 48 98 Z" fill="#d8c7ff" stroke="#644a94" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 50 Q110 38 144 50" fill="none" stroke="#f5f0ff" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_high_ponytail',
    name: 'Высокий малиновый хвост',
    category: 'hair',
    colors: ['pink', 'red'],
    styles: ['sporty', 'cute', 'casual'],
    pos: { top: -5, left: 50, width: 76, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 205" xmlns="http://www.w3.org/2000/svg">
      <!-- Длинный высокий хвост сзади-сбоку -->
      <path d="M110 22 C164 6 206 54 196 138 C192 164 176 184 164 190 C172 152 168 104 148 76 C136 58 120 44 106 42 Z" fill="#ff5c93" stroke="#99244f" stroke-width="4" stroke-linejoin="round"/>
      <!-- Резинка сверху -->
      <ellipse cx="110" cy="30" rx="20" ry="10" fill="#fff29c" stroke="#99244f" stroke-width="3.5"/>
      <!-- Верх и чёлка -->
      <path d="M46 106 C42 50 76 30 110 30 C144 30 176 50 172 106 C168 128 158 144 148 148 C154 114 150 86 140 78 C132 96 120 98 114 80 C106 98 96 98 90 80 C84 96 74 92 70 78 C60 88 58 118 64 148 C54 144 48 128 46 106 Z" fill="#ff73a2" stroke="#99244f" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 56 Q110 44 144 56" fill="none" stroke="#ffd6e6" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_mermaid_waves',
    name: 'Длинные волны русалки',
    category: 'hair',
    colors: ['blue', 'green', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 2, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 255" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mermaidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9ce8ff"/>
          <stop offset="100%" stop-color="#98f5c8"/>
        </linearGradient>
      </defs>
      <path d="M44 82 C38 26 74 10 110 10 C146 10 182 26 176 82 C192 114 174 146 186 178 C196 206 176 238 154 244 C144 228 156 204 150 182 C142 154 154 128 148 104 C148 80 144 64 136 58 C128 78 116 80 110 62 C102 80 92 80 86 62 C80 78 72 74 68 58 C60 66 56 84 58 106 C52 130 64 154 56 182 C50 204 62 228 52 244 C30 238 12 206 24 178 C36 146 20 114 44 82 Z" fill="url(#mermaidGrad)" stroke="#3b857d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 36 Q110 24 146 36" fill="none" stroke="#e8fffb" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_red_pixie',
    name: 'Короткая стрижка пикси',
    category: 'hair',
    colors: ['red'],
    styles: ['casual', 'sporty', 'cute'],
    pos: { top: 2, left: 50, width: 66, zIndex: 30 },
    svg: `<svg viewBox="0 0 200 145" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 84 C32 28 66 10 100 10 C134 10 168 28 164 84 L172 98 L152 104 L144 114 C146 90 142 66 132 58 C124 78 112 80 106 60 C98 80 88 78 82 60 C74 78 66 74 62 58 C54 68 52 90 54 114 L46 104 L28 98 Z" fill="#e64560" stroke="#851c2e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 34 Q100 22 132 34" fill="none" stroke="#ffc4cf" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_caramel_bun',
    name: 'Уютный высокий пучок',
    category: 'hair',
    colors: ['pastel', 'white'],
    styles: ['cozy', 'casual', 'cute'],
    pos: { top: -6, left: 50, width: 68, zIndex: 30 },
    svg: `<svg viewBox="0 0 200 175" xmlns="http://www.w3.org/2000/svg">
      <!-- Шпилька -->
      <line x1="60" y1="26" x2="144" y2="38" stroke="#ff9cc4" stroke-width="5" stroke-linecap="round"/>
      <circle cx="146" cy="38" r="6" fill="#ff7aa8" stroke="#8a3d5d" stroke-width="2.5"/>
      <!-- Пучок на макушке -->
      <ellipse cx="100" cy="30" rx="34" ry="22" fill="#d9a579" stroke="#754c2e" stroke-width="4"/>
      <!-- Основная часть -->
      <path d="M36 108 C32 54 66 36 100 36 C134 36 168 54 164 108 C160 132 150 148 140 152 C146 122 142 88 132 78 C124 96 112 98 106 80 C98 98 88 98 82 80 C76 96 68 92 64 78 C54 88 52 122 58 152 C48 148 40 132 36 108 Z" fill="#e6b88e" stroke="#754c2e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 60 Q100 48 132 60" fill="none" stroke="#fff0e0" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'hair_choco_curls',
    name: 'Пышные шоколадные кудри',
    category: 'hair',
    colors: ['black', 'pastel'],
    styles: ['cute', 'cozy', 'casual'],
    pos: { top: 0, left: 50, width: 78, zIndex: 30 },
    svg: `<svg viewBox="0 0 220 190" xmlns="http://www.w3.org/2000/svg">
      <!-- Облако кудрей вокруг головы -->
      <circle cx="44" cy="74" r="28" fill="#6b4436" stroke="#3b221a" stroke-width="4"/>
      <circle cx="176" cy="74" r="28" fill="#6b4436" stroke="#3b221a" stroke-width="4"/>
      <circle cx="38" cy="116" r="28" fill="#6b4436" stroke="#3b221a" stroke-width="4"/>
      <circle cx="182" cy="116" r="28" fill="#6b4436" stroke="#3b221a" stroke-width="4"/>
      <circle cx="52" cy="150" r="24" fill="#6b4436" stroke="#3b221a" stroke-width="4"/>
      <circle cx="168" cy="150" r="24" fill="#6b4436" stroke="#3b221a" stroke-width="4"/>
      <!-- Верх и кудрявая чёлка -->
      <path d="M46 86 C42 28 76 10 110 10 C144 10 178 28 174 86 C168 102 158 112 150 114 C154 88 150 66 140 60 C132 76 122 78 116 62 C110 78 98 78 92 62 C86 76 76 74 70 60 C60 66 56 88 60 114 C52 112 48 102 46 86 Z" fill="#7a5040" stroke="#3b221a" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 34 Q110 22 146 34" fill="none" stroke="#b88976" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
    </svg>`,
  },

  // ================= ПЛАТЬЯ И КОСТЮМЫ (14 шт.) =================
  {
    id: 'outfit_pink_maid',
    name: 'Розовое платье принцессы',
    category: 'outfit',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 41, left: 50, width: 54, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <!-- Рукава-фонарики -->
      <circle cx="48" cy="36" r="20" fill="#ffb8d6" stroke="#a64b74" stroke-width="4"/>
      <circle cx="132" cy="36" r="20" fill="#ffb8d6" stroke="#a64b74" stroke-width="4"/>
      <!-- Лиф -->
      <path d="M56 22 L124 22 L116 78 L64 78 Z" fill="#ff9cc4" stroke="#a64b74" stroke-width="4" stroke-linejoin="round"/>
      <!-- Белый фартучек и оборки -->
      <path d="M64 78 L116 78 L152 156 Q90 172 28 156 Z" fill="#ffb8d6" stroke="#a64b74" stroke-width="4" stroke-linejoin="round"/>
      <path d="M72 78 L108 78 L128 148 Q90 160 52 148 Z" fill="#fff7fa" stroke="#a64b74" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Бантик на груди -->
      <path d="M90 42 L74 32 L76 50 Z M90 42 L106 32 L104 50 Z" fill="#ff669c" stroke="#a64b74" stroke-width="3"/>
      <circle cx="90" cy="42" r="5" fill="#fff7fa" stroke="#a64b74" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'outfit_strawberry_pink',
    name: 'Клубничное платье в клетку',
    category: 'outfit',
    colors: ['pink', 'red', 'white'],
    styles: ['cute', 'strawberry', 'pastel'],
    pos: { top: 41, left: 50, width: 52, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="pinkGingham" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#fff0f5"/>
          <rect width="9" height="18" fill="#ffc4da" opacity="0.55"/>
          <rect width="18" height="9" fill="#ffc4da" opacity="0.55"/>
        </pattern>
      </defs>
      <path d="M46 24 L68 18 L112 18 L134 24 L152 62 L126 70 L118 54 L144 158 Q90 170 36 158 L62 54 L54 70 L28 62 Z" fill="url(#pinkGingham)" stroke="#a84c6f" stroke-width="4" stroke-linejoin="round"/>
      <!-- Клубничка по центру -->
      <path d="M90 118 C72 104 70 80 90 80 C110 80 108 104 90 118 Z" fill="#ff5478" stroke="#a84c6f" stroke-width="3"/>
      <path d="M78 82 Q90 72 102 82 L90 88 Z" fill="#63d184" stroke="#3c7a52" stroke-width="2.5"/>
      <circle cx="85" cy="96" r="2" fill="#ffe8a3"/><circle cx="95" cy="96" r="2" fill="#ffe8a3"/><circle cx="90" cy="106" r="2" fill="#ffe8a3"/>
    </svg>`,
  },
  {
    id: 'outfit_pink_sweater',
    name: 'Розовый свитер со звёздами',
    category: 'outfit',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cute', 'cozy', 'pastel'],
    pos: { top: 41, left: 50, width: 56, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <!-- Белая юбка -->
      <path d="M56 102 L124 102 L146 158 Q90 170 34 158 Z" fill="#ffffff" stroke="#9e6b84" stroke-width="4" stroke-linejoin="round"/>
      <!-- Уютный розовый свитер -->
      <path d="M54 20 L126 20 L156 90 L132 98 L120 66 L124 108 L56 108 L60 66 L48 98 L24 90 Z" fill="#ffc4dc" stroke="#9e5375" stroke-width="4" stroke-linejoin="round"/>
      <!-- Звёздочки -->
      <polygon points="74,56 77,64 85,64 79,69 81,77 74,72 67,77 69,69 63,64 71,64" fill="#fff29c" stroke="#c99a32" stroke-width="2"/>
      <polygon points="108,58 111,66 119,66 113,71 115,79 108,74 101,79 103,71 97,66 105,66" fill="#fff29c" stroke="#c99a32" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'outfit_rose_dress',
    name: 'Платье с алыми розами',
    category: 'outfit',
    colors: ['red', 'white'],
    styles: ['cute', 'pastel'],
    pos: { top: 41, left: 50, width: 54, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="66" y1="16" x2="66" y2="42" stroke="#b8324a" stroke-width="5" stroke-linecap="round"/>
      <line x1="114" y1="16" x2="114" y2="42" stroke="#b8324a" stroke-width="5" stroke-linecap="round"/>
      <path d="M58 38 Q90 48 122 38 L116 82 L152 154 Q90 170 28 154 L64 82 Z" fill="#fff5f7" stroke="#9e3b52" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="58" cy="138" r="10" fill="#ff4769" stroke="#9e2a40" stroke-width="2.5"/>
      <circle cx="90" cy="144" r="11" fill="#ff4769" stroke="#9e2a40" stroke-width="2.5"/>
      <circle cx="122" cy="138" r="10" fill="#ff4769" stroke="#9e2a40" stroke-width="2.5"/>
      <circle cx="74" cy="116" r="8" fill="#ff6b86" stroke="#9e2a40" stroke-width="2"/>
      <circle cx="106" cy="116" r="8" fill="#ff6b86" stroke="#9e2a40" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'outfit_purple_gown',
    name: 'Фиолетовое платье феи',
    category: 'outfit',
    colors: ['purple'],
    styles: ['cute', 'gothic'],
    pos: { top: 41, left: 50, width: 56, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 185" xmlns="http://www.w3.org/2000/svg">
      <path d="M56 26 L124 26 L118 80 L156 160 Q124 148 90 166 Q56 148 24 160 L62 80 Z" fill="#a879e6" stroke="#533385" stroke-width="4" stroke-linejoin="round"/>
      <path d="M62 80 L118 80 L138 148 Q90 160 42 148 Z" fill="#c7a3ff" stroke="#533385" stroke-width="3"/>
      <!-- Большой бант -->
      <path d="M90 48 L64 30 L68 62 Z M90 48 L116 30 L112 62 Z" fill="#7f4cc7" stroke="#533385" stroke-width="3.5"/>
      <circle cx="90" cy="48" r="7" fill="#e6d4ff" stroke="#533385" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'outfit_gothic_dress',
    name: 'Тёмное готическое платье',
    category: 'outfit',
    colors: ['black', 'purple'],
    styles: ['gothic'],
    pos: { top: 41, left: 50, width: 54, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="48" cy="36" r="18" fill="#322b3d" stroke="#14101a" stroke-width="4"/>
      <circle cx="132" cy="36" r="18" fill="#322b3d" stroke="#14101a" stroke-width="4"/>
      <path d="M56 22 L124 22 L116 78 L152 158 Q90 172 28 158 L64 78 Z" fill="#322b3d" stroke="#14101a" stroke-width="4" stroke-linejoin="round"/>
      <!-- Шнуровка корсета -->
      <path d="M78 44 L102 54 M102 44 L78 54 M78 60 L102 70 M102 60 L78 70" stroke="#c9b3ff" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Белый воротничок -->
      <path d="M68 22 L90 36 L112 22 Z" fill="#f3ecff" stroke="#14101a" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'outfit_black_goth',
    name: 'Чёрный гот-сарафан',
    category: 'outfit',
    colors: ['black'],
    styles: ['gothic', 'cute'],
    pos: { top: 41, left: 50, width: 50, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="66" y1="16" x2="66" y2="46" stroke="#14101a" stroke-width="7" stroke-linecap="round"/>
      <line x1="114" y1="16" x2="114" y2="46" stroke="#14101a" stroke-width="7" stroke-linecap="round"/>
      <path d="M56 42 L124 42 L118 88 L146 156 Q90 168 34 156 L62 88 Z" fill="#26232e" stroke="#0d0b12" stroke-width="4" stroke-linejoin="round"/>
      <rect x="60" y="84" width="60" height="10" rx="4" fill="#59506b" stroke="#0d0b12" stroke-width="3"/>
      <rect x="82" y="82" width="16" height="14" rx="3" fill="#e6e0f0" stroke="#0d0b12" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'outfit_goth_stripes',
    name: 'Полосатый рок-наряд',
    category: 'outfit',
    colors: ['black', 'red'],
    styles: ['gothic', 'casual'],
    pos: { top: 41, left: 50, width: 56, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="redBlackStripe" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="8" fill="#262026"/>
          <rect y="8" width="16" height="8" fill="#cf2b49"/>
        </pattern>
      </defs>
      <path d="M52 22 L128 22 L156 92 L134 98 L120 62 L120 96 L60 96 L60 62 L46 98 L24 92 Z" fill="url(#redBlackStripe)" stroke="#140d12" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60 88 L120 88 L142 158 Q90 168 38 158 Z" fill="#262026" stroke="#140d12" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="90" cy="100" r="8" fill="none" stroke="#e6e0e6" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'outfit_pastel_denim',
    name: 'Пастельный свитер и джинсы',
    category: 'outfit',
    colors: ['blue', 'pink', 'pastel', 'rainbow'],
    styles: ['casual', 'pastel', 'cozy'],
    pos: { top: 41, left: 50, width: 56, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <!-- Джинсовая юбка -->
      <path d="M58 94 L122 94 L138 156 L42 156 Z" fill="#89b8e6" stroke="#426b94" stroke-width="4" stroke-linejoin="round"/>
      <line x1="90" y1="94" x2="90" y2="156" stroke="#426b94" stroke-width="2.5" stroke-dasharray="5 4"/>
      <circle cx="90" cy="104" r="4" fill="#ffe08a" stroke="#426b94" stroke-width="2"/>
      <!-- Пастельный полосатый свитер -->
      <defs>
        <linearGradient id="pastelSw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffd1e6"/>
          <stop offset="35%" stop-color="#fff4c4"/>
          <stop offset="70%" stop-color="#c4f5e0"/>
          <stop offset="100%" stop-color="#c4e4ff"/>
        </linearGradient>
      </defs>
      <path d="M54 20 L126 20 L154 90 L132 96 L120 62 L122 100 L58 100 L60 62 L48 96 L26 90 Z" fill="url(#pastelSw)" stroke="#706285" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'outfit_blue_plaid',
    name: 'Голубое платье в клетку',
    category: 'outfit',
    colors: ['blue', 'white', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 41, left: 50, width: 54, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="bluePlaid" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#eef8ff"/>
          <rect width="9" height="18" fill="#a8dcff" opacity="0.6"/>
          <rect width="18" height="9" fill="#a8dcff" opacity="0.6"/>
        </pattern>
      </defs>
      <path d="M56 22 L124 22 L116 80 L150 158 Q90 170 30 158 L64 80 Z" fill="url(#bluePlaid)" stroke="#487ba3" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 22 L90 42 L112 22 Z" fill="#ffffff" stroke="#487ba3" stroke-width="3.5"/>
      <path d="M90 42 L76 34 L78 50 Z M90 42 L104 34 L102 50 Z" fill="#6cc4ff" stroke="#487ba3" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'outfit_angel_blue',
    name: 'Бело-голубой ангельский сет',
    category: 'outfit',
    colors: ['white', 'blue', 'pastel'],
    styles: ['cute', 'pastel', 'cozy'],
    pos: { top: 41, left: 50, width: 56, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <!-- Голубая юбочка -->
      <path d="M58 98 L122 98 L144 156 Q90 168 36 156 Z" fill="#a6dcff" stroke="#538bb5" stroke-width="4" stroke-linejoin="round"/>
      <!-- Белый уютный свитер -->
      <path d="M52 22 L128 22 L156 94 L132 100 L120 64 L122 104 L58 104 L60 64 L48 100 L24 94 Z" fill="#ffffff" stroke="#7d9ab3" stroke-width="4" stroke-linejoin="round"/>
      <!-- Голубое сердечко-кулон -->
      <path d="M90 58 C80 48 78 38 86 38 C89 38 90 42 90 42 C90 42 91 38 94 38 C102 38 100 48 90 58 Z" fill="#7dcaff" stroke="#538bb5" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'outfit_frog_dress',
    name: 'Сарафан с лягушонком',
    category: 'outfit',
    colors: ['green', 'white'],
    styles: ['cute', 'animal'],
    pos: { top: 41, left: 50, width: 54, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="48" cy="36" r="18" fill="#ffffff" stroke="#488057" stroke-width="4"/>
      <circle cx="132" cy="36" r="18" fill="#ffffff" stroke="#488057" stroke-width="4"/>
      <path d="M56 22 L124 22 L116 80 L64 80 Z" fill="#ffffff" stroke="#488057" stroke-width="4"/>
      <path d="M62 78 L118 78 L148 158 Q90 170 32 158 Z" fill="#a8ebad" stroke="#488057" stroke-width="4" stroke-linejoin="round"/>
      <!-- Мордочка лягушонка -->
      <circle cx="78" cy="48" r="7" fill="#8ce093" stroke="#488057" stroke-width="2.5"/>
      <circle cx="102" cy="48" r="7" fill="#8ce093" stroke="#488057" stroke-width="2.5"/>
      <ellipse cx="90" cy="60" rx="20" ry="13" fill="#8ce093" stroke="#488057" stroke-width="2.5"/>
      <circle cx="80" cy="50" r="2.5" fill="#2c4a34"/><circle cx="100" cy="50" r="2.5" fill="#2c4a34"/>
      <path d="M84 62 Q90 67 96 62" fill="none" stroke="#2c4a34" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'outfit_fanta_hoodie',
    name: 'Мятное спортивное худи',
    category: 'outfit',
    colors: ['green', 'pastel'],
    styles: ['sporty', 'casual', 'cozy'],
    pos: { top: 41, left: 50, width: 58, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 175" xmlns="http://www.w3.org/2000/svg">
      <path d="M48 22 L132 22 L160 104 L134 110 L124 72 L128 148 L52 148 L56 72 L46 110 L20 104 Z" fill="#a3f0cc" stroke="#3b8564" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 22 Q90 42 112 22" fill="#7be0b2" stroke="#3b8564" stroke-width="3.5"/>
      <path d="M66 116 L114 116 L120 142 L60 142 Z" fill="#86e3b8" stroke="#3b8564" stroke-width="3"/>
      <circle cx="90" cy="76" r="16" fill="#ff9e4d" stroke="#3b8564" stroke-width="3"/>
      <path d="M84 76 L96 76 M90 70 L90 82" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'outfit_red_sport',
    name: 'Красное спортивное платье',
    category: 'outfit',
    colors: ['red'],
    styles: ['sporty', 'casual'],
    pos: { top: 41, left: 50, width: 48, zIndex: 20 },
    svg: `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="66" y1="16" x2="66" y2="42" stroke="#991f36" stroke-width="6" stroke-linecap="round"/>
      <line x1="114" y1="16" x2="114" y2="42" stroke="#991f36" stroke-width="6" stroke-linecap="round"/>
      <path d="M56 38 L124 38 L136 156 Q90 166 44 156 Z" fill="#e63956" stroke="#8c1c30" stroke-width="4" stroke-linejoin="round"/>
      <line x1="62" y1="42" x2="54" y2="154" stroke="#ffffff" stroke-width="4"/>
      <line x1="118" y1="42" x2="126" y2="154" stroke="#ffffff" stroke-width="4"/>
    </svg>`,
  },

  // ================= КОФТЫ (верх, 6 шт.) =================
  {
    id: 'top_melody_pink',
    name: 'Розовая кофта с зайкой',
    category: 'top',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'animal', 'pastel'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 Q90 30 134 16 L162 66 L132 76 L124 58 L126 98 L54 98 L56 58 L48 76 L18 66 Z" fill="#ffd6e8" stroke="#ad587d" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="82" cy="48" rx="5" ry="12" fill="#fff" stroke="#ad587d" stroke-width="2.5"/>
      <ellipse cx="98" cy="48" rx="5" ry="12" fill="#fff" stroke="#ad587d" stroke-width="2.5"/>
      <circle cx="90" cy="68" r="14" fill="#fff" stroke="#ad587d" stroke-width="2.5"/>
      <circle cx="85" cy="67" r="2" fill="#4a3142"/><circle cx="95" cy="67" r="2" fill="#4a3142"/>
    </svg>`,
  },
  {
    id: 'top_kitty_pink',
    name: 'Розовая кофта с котиком',
    category: 'top',
    colors: ['pink', 'red'],
    styles: ['cute', 'animal'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 Q90 30 134 16 L162 66 L132 76 L124 58 L126 98 L54 98 L56 58 L48 76 L18 66 Z" fill="#ff9cc4" stroke="#9e3d64" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 56 L78 44 L86 52 M106 56 L102 44 L94 52" fill="#fff" stroke="#9e3d64" stroke-width="2.5"/>
      <ellipse cx="90" cy="66" rx="18" ry="13" fill="#fff" stroke="#9e3d64" stroke-width="2.5"/>
      <circle cx="84" cy="66" r="2.2" fill="#4a3142"/><circle cx="96" cy="66" r="2.2" fill="#4a3142"/>
      <circle cx="101" cy="54" r="5" fill="#ff4769" stroke="#9e3d64" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'top_cow_pink',
    name: 'Топ розовая коровка',
    category: 'top',
    colors: ['pink', 'white'],
    styles: ['cute', 'animal', 'casual'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 Q90 30 134 16 L162 66 L132 76 L124 58 L126 98 L54 98 L56 58 L48 76 L18 66 Z" fill="#ffffff" stroke="#a65878" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="72" cy="56" rx="14" ry="10" fill="#ffa8cc"/>
      <ellipse cx="110" cy="48" rx="12" ry="9" fill="#ffa8cc"/>
      <ellipse cx="96" cy="80" rx="16" ry="10" fill="#ffa8cc"/>
      <ellipse cx="44" cy="56" rx="9" ry="7" fill="#ffa8cc"/>
    </svg>`,
  },
  {
    id: 'top_cow_mint',
    name: 'Топ мятная коровка',
    category: 'top',
    colors: ['green', 'white', 'pastel'],
    styles: ['cute', 'animal', 'pastel'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 Q90 30 134 16 L162 66 L132 76 L124 58 L126 98 L54 98 L56 58 L48 76 L18 66 Z" fill="#ffffff" stroke="#4c8c72" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="72" cy="56" rx="14" ry="10" fill="#a8f0d0"/>
      <ellipse cx="110" cy="48" rx="12" ry="9" fill="#a8f0d0"/>
      <ellipse cx="96" cy="80" rx="16" ry="10" fill="#a8f0d0"/>
      <ellipse cx="136" cy="58" rx="9" ry="7" fill="#a8f0d0"/>
    </svg>`,
  },
  {
    id: 'top_plaid_lavender',
    name: 'Лавандовый топ с мышкой',
    category: 'top',
    colors: ['purple', 'white', 'pastel'],
    styles: ['cute', 'gothic', 'pastel'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="lavPlaid" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#faf7ff"/>
          <rect width="8" height="16" fill="#d8c4ff" opacity="0.6"/>
          <rect width="16" height="8" fill="#d8c4ff" opacity="0.6"/>
        </pattern>
      </defs>
      <path d="M46 16 Q90 30 134 16 L162 66 L132 76 L124 58 L126 98 L54 98 L56 58 L48 76 L18 66 Z" fill="url(#lavPlaid)" stroke="#6c5299" stroke-width="4" stroke-linejoin="round"/>
      <!-- Летучая мышка -->
      <path d="M108 54 L98 48 L102 60 L108 57 L114 60 L118 48 Z" fill="#2e243d"/>
    </svg>`,
  },
  {
    id: 'top_smiley_purple',
    name: 'Неоновая кофта со смайлами',
    category: 'top',
    colors: ['purple', 'black', 'pink'],
    styles: ['gothic', 'sporty', 'casual'],
    pos: { top: 41, left: 50, width: 54, zIndex: 22 },
    svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 16 Q90 30 134 16 L162 66 L132 76 L124 58 L126 98 L54 98 L56 58 L48 76 L18 66 Z" fill="#2e2138" stroke="#140c1a" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="76" cy="60" r="12" fill="#ff54c8"/>
      <circle cx="72" cy="57" r="2" fill="#2e2138"/><circle cx="80" cy="57" r="2" fill="#2e2138"/>
      <path d="M71 63 Q76 68 81 63" fill="none" stroke="#2e2138" stroke-width="2"/>
      <circle cx="108" cy="70" r="11" fill="#c77dff"/>
      <circle cx="104" cy="67" r="2" fill="#2e2138"/><circle cx="112" cy="67" r="2" fill="#2e2138"/>
      <path d="M103 73 Q108 77 113 73" fill="none" stroke="#2e2138" stroke-width="2"/>
    </svg>`,
  },

  // ================= ЮБКИ (низ, 4 шт.) =================
  {
    id: 'skirt_kitty_black',
    name: 'Чёрная юбка с котиками',
    category: 'skirt',
    colors: ['black', 'pink'],
    styles: ['gothic', 'cute', 'animal'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L164 88 Q90 102 16 88 Z" fill="#29242e" stroke="#120f17" stroke-width="4" stroke-linejoin="round"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#3f3747" stroke="#120f17" stroke-width="3.5"/>
      <rect x="82" y="9" width="16" height="16" rx="3" fill="#e6e0f0" stroke="#120f17" stroke-width="2.5"/>
      <circle cx="66" cy="62" r="8" fill="#ffb8d6"/><circle cx="114" cy="62" r="8" fill="#ffb8d6"/><circle cx="90" cy="72" r="7" fill="#ffffff"/>
    </svg>`,
  },
  {
    id: 'skirt_kitty_white',
    name: 'Юбка со складками тёмная',
    category: 'skirt',
    colors: ['black', 'white', 'pink'],
    styles: ['cute', 'gothic', 'animal'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L164 88 Q90 102 16 88 Z" fill="#342e3b" stroke="#14101a" stroke-width="4" stroke-linejoin="round"/>
      <line x1="68" y1="22" x2="54" y2="92" stroke="#14101a" stroke-width="3"/>
      <line x1="90" y1="22" x2="90" y2="95" stroke="#14101a" stroke-width="3"/>
      <line x1="112" y1="22" x2="126" y2="92" stroke="#14101a" stroke-width="3"/>
      <path d="M22 78 Q90 92 158 78" fill="none" stroke="#ffffff" stroke-width="4"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#211c26" stroke="#14101a" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_neon_grunge',
    name: 'Неон-гранж юбка',
    category: 'skirt',
    colors: ['black', 'blue', 'green'],
    styles: ['gothic', 'sporty'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L164 88 Q90 102 16 88 Z" fill="#1e222e" stroke="#0b0d14" stroke-width="4" stroke-linejoin="round"/>
      <path d="M36 58 L76 44 L64 86 Z" fill="#4f6dff" opacity="0.85"/>
      <path d="M116 42 L148 56 L136 86 L108 78 Z" fill="#a8ff3e" opacity="0.85"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#2e3447" stroke="#0b0d14" stroke-width="3.5"/>
    </svg>`,
  },
  {
    id: 'skirt_pink_cow',
    name: 'Розово-чёрная юбка коровка',
    category: 'skirt',
    colors: ['pink', 'black'],
    styles: ['cute', 'animal', 'casual'],
    pos: { top: 55, left: 50, width: 54, zIndex: 21 },
    svg: `<svg viewBox="0 0 180 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 16 L136 16 L164 88 Q90 102 16 88 Z" fill="#ff9cc6" stroke="#7a3250" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="64" cy="54" rx="16" ry="11" fill="#261e24"/>
      <ellipse cx="116" cy="58" rx="18" ry="12" fill="#261e24"/>
      <ellipse cx="90" cy="80" rx="14" ry="9" fill="#261e24"/>
      <rect x="44" y="10" width="92" height="14" rx="4" fill="#261e24" stroke="#140d12" stroke-width="3.5"/>
      <rect x="82" y="9" width="16" height="16" rx="3" fill="#ffffff" stroke="#140d12" stroke-width="2.5"/>
    </svg>`,
  },

  // ================= ОБУВЬ (12 пар) =================
  {
    id: 'shoes_pink_maryjane',
    name: 'Розовые туфельки с гольфами',
    category: 'shoes',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 77, left: 50, width: 42, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 95" xmlns="http://www.w3.org/2000/svg">
      <!-- Белые гольфики -->
      <rect x="26" y="8" width="38" height="46" rx="8" fill="#ffffff" stroke="#a64b74" stroke-width="3.5"/>
      <rect x="96" y="8" width="38" height="46" rx="8" fill="#ffffff" stroke="#a64b74" stroke-width="3.5"/>
      <!-- Туфельки -->
      <path d="M22 52 L66 52 L70 78 Q44 88 18 78 Z" fill="#ff85b3" stroke="#8a3859" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 52 L138 52 L142 78 Q116 88 90 78 Z" fill="#ff85b3" stroke="#8a3859" stroke-width="4" stroke-linejoin="round"/>
      <!-- Бантики -->
      <circle cx="44" cy="56" r="6" fill="#ffd6e7" stroke="#8a3859" stroke-width="2.5"/>
      <circle cx="116" cy="56" r="6" fill="#ffd6e7" stroke="#8a3859" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'shoes_goth_boots',
    name: 'Чёрные гот-ботинки на платформе',
    category: 'shoes',
    colors: ['black'],
    styles: ['gothic', 'casual'],
    pos: { top: 76, left: 50, width: 44, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 12 L64 12 L68 74 L18 74 Z" fill="#2b2633" stroke="#100d14" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 12 L136 12 L142 74 L92 74 Z" fill="#2b2633" stroke="#100d14" stroke-width="4" stroke-linejoin="round"/>
      <!-- Платформа -->
      <rect x="16" y="72" width="54" height="16" rx="5" fill="#17141c" stroke="#0a080d" stroke-width="3.5"/>
      <rect x="90" y="72" width="54" height="16" rx="5" fill="#17141c" stroke="#0a080d" stroke-width="3.5"/>
      <!-- Пряжки -->
      <rect x="26" y="34" width="38" height="7" rx="3" fill="#594f6b"/><rect x="39" y="32" width="10" height="11" rx="2" fill="#e6e0f0"/>
      <rect x="96" y="34" width="38" height="7" rx="3" fill="#594f6b"/><rect x="111" y="32" width="10" height="11" rx="2" fill="#e6e0f0"/>
    </svg>`,
  },
  {
    id: 'shoes_pink_sneakers',
    name: 'Бело-розовые кроссовки',
    category: 'shoes',
    colors: ['white', 'pink'],
    styles: ['sporty', 'casual', 'cute'],
    pos: { top: 80, left: 50, width: 44, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 18 L66 18 L70 54 L16 54 Z" fill="#ffffff" stroke="#8a4b68" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 18 L138 18 L144 54 L90 54 Z" fill="#ffffff" stroke="#8a4b68" stroke-width="4" stroke-linejoin="round"/>
      <rect x="14" y="52" width="58" height="14" rx="7" fill="#ffb8d6" stroke="#8a4b68" stroke-width="3.5"/>
      <rect x="88" y="52" width="58" height="14" rx="7" fill="#ffb8d6" stroke="#8a4b68" stroke-width="3.5"/>
      <line x1="34" y1="30" x2="54" y2="30" stroke="#ff7aa8" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="34" y1="40" x2="54" y2="40" stroke="#ff7aa8" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="106" y1="30" x2="126" y2="30" stroke="#ff7aa8" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="106" y1="40" x2="126" y2="40" stroke="#ff7aa8" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'shoes_strawberry',
    name: 'Клубничные туфельки',
    category: 'shoes',
    colors: ['red', 'pink', 'white'],
    styles: ['strawberry', 'cute'],
    pos: { top: 78, left: 50, width: 42, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="10" width="34" height="38" rx="6" fill="#fff5f7" stroke="#99243d" stroke-width="3.5"/>
      <rect x="98" y="10" width="34" height="38" rx="6" fill="#fff5f7" stroke="#99243d" stroke-width="3.5"/>
      <path d="M22 48 L66 48 L70 76 Q44 84 18 76 Z" fill="#ff4769" stroke="#8a1c30" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 48 L138 48 L142 76 Q116 84 90 76 Z" fill="#ff4769" stroke="#8a1c30" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="44" cy="60" r="6" fill="#63d184" stroke="#2f7044" stroke-width="2"/>
      <circle cx="116" cy="60" r="6" fill="#63d184" stroke="#2f7044" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'shoes_angel_blue',
    name: 'Голубые ангельские сапожки',
    category: 'shoes',
    colors: ['blue', 'white', 'pastel'],
    styles: ['pastel', 'cute'],
    pos: { top: 76, left: 50, width: 44, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 14 L64 14 L68 76 Q44 86 18 76 Z" fill="#a8e0ff" stroke="#457d9e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 14 L136 14 L142 76 Q116 86 92 76 Z" fill="#a8e0ff" stroke="#457d9e" stroke-width="4" stroke-linejoin="round"/>
      <rect x="20" y="10" width="48" height="14" rx="7" fill="#ffffff" stroke="#457d9e" stroke-width="3.5"/>
      <rect x="92" y="10" width="48" height="14" rx="7" fill="#ffffff" stroke="#457d9e" stroke-width="3.5"/>
      <path d="M18 36 L6 26 L10 46 Z M142 36 L154 26 L150 46 Z" fill="#ffffff" stroke="#457d9e" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'shoes_mint_keds',
    name: 'Мятные кеды со звёздами',
    category: 'shoes',
    colors: ['green', 'white', 'pastel'],
    styles: ['sporty', 'casual', 'pastel'],
    pos: { top: 79, left: 50, width: 44, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 85" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 14 L66 14 L70 58 L16 58 Z" fill="#a3f0cc" stroke="#3b8564" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 14 L138 14 L144 58 L90 58 Z" fill="#a3f0cc" stroke="#3b8564" stroke-width="4" stroke-linejoin="round"/>
      <rect x="14" y="56" width="58" height="14" rx="7" fill="#ffffff" stroke="#3b8564" stroke-width="3.5"/>
      <rect x="88" y="56" width="58" height="14" rx="7" fill="#ffffff" stroke="#3b8564" stroke-width="3.5"/>
      <circle cx="44" cy="36" r="7" fill="#fff29c" stroke="#3b8564" stroke-width="2"/>
      <circle cx="116" cy="36" r="7" fill="#fff29c" stroke="#3b8564" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'shoes_bunny_slippers',
    name: 'Пушистые тапочки-зайки',
    category: 'shoes',
    colors: ['pink', 'white', 'pastel'],
    styles: ['cozy', 'animal', 'cute'],
    pos: { top: 80, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
      <!-- Ушки -->
      <ellipse cx="32" cy="18" rx="7" ry="14" fill="#ffe0ee" stroke="#a65878" stroke-width="3"/>
      <ellipse cx="52" cy="18" rx="7" ry="14" fill="#ffe0ee" stroke="#a65878" stroke-width="3"/>
      <ellipse cx="108" cy="18" rx="7" ry="14" fill="#ffe0ee" stroke="#a65878" stroke-width="3"/>
      <ellipse cx="128" cy="18" rx="7" ry="14" fill="#ffe0ee" stroke="#a65878" stroke-width="3"/>
      <!-- Тапочки -->
      <ellipse cx="42" cy="52" rx="28" ry="20" fill="#fff2f8" stroke="#a65878" stroke-width="4"/>
      <ellipse cx="118" cy="52" rx="28" ry="20" fill="#fff2f8" stroke="#a65878" stroke-width="4"/>
      <circle cx="34" cy="48" r="2.5" fill="#4a3142"/><circle cx="50" cy="48" r="2.5" fill="#4a3142"/>
      <circle cx="110" cy="48" r="2.5" fill="#4a3142"/><circle cx="126" cy="48" r="2.5" fill="#4a3142"/>
      <circle cx="42" cy="54" r="3" fill="#ff7aa8"/><circle cx="118" cy="54" r="3" fill="#ff7aa8"/>
    </svg>`,
  },
  {
    id: 'shoes_fairy_purple',
    name: 'Фиолетовые туфельки феи',
    category: 'shoes',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'gothic', 'pastel'],
    pos: { top: 77, left: 50, width: 42, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 95" xmlns="http://www.w3.org/2000/svg">
      <!-- Ленточки -->
      <path d="M32 14 L58 32 M58 14 L32 32 M32 32 L58 48 M58 32 L32 48" stroke="#a879e6" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M102 14 L128 32 M128 14 L102 32 M102 32 L128 48 M128 32 L102 48" stroke="#a879e6" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M22 52 L66 52 L70 78 Q44 88 18 78 Z" fill="#9c6ade" stroke="#533385" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 52 L138 52 L142 78 Q116 88 90 78 Z" fill="#9c6ade" stroke="#533385" stroke-width="4" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'shoes_red_sport',
    name: 'Красные спортивные кроссовки',
    category: 'shoes',
    colors: ['red', 'white'],
    styles: ['sporty', 'casual'],
    pos: { top: 80, left: 50, width: 44, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 18 L66 18 L70 54 L16 54 Z" fill="#e63956" stroke="#851c2e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M94 18 L138 18 L144 54 L90 54 Z" fill="#e63956" stroke="#851c2e" stroke-width="4" stroke-linejoin="round"/>
      <rect x="14" y="52" width="58" height="14" rx="7" fill="#ffffff" stroke="#851c2e" stroke-width="3.5"/>
      <rect x="88" y="52" width="58" height="14" rx="7" fill="#ffffff" stroke="#851c2e" stroke-width="3.5"/>
      <line x1="34" y1="32" x2="54" y2="32" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="106" y1="32" x2="126" y2="32" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'shoes_pink_black_legwarmers',
    name: 'Чёрно-розовые гетры и ботинки',
    category: 'shoes',
    colors: ['black', 'pink'],
    styles: ['gothic', 'cute', 'cozy'],
    pos: { top: 75, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 105" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 10 L64 10 L70 68 L18 68 Z" fill="#ff9cc4" stroke="#7a3250" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 10 L136 10 L142 68 L90 68 Z" fill="#ff9cc4" stroke="#7a3250" stroke-width="4" stroke-linejoin="round"/>
      <rect x="22" y="26" width="44" height="10" fill="#29242e"/>
      <rect x="94" y="26" width="44" height="10" fill="#29242e"/>
      <path d="M18 68 L70 68 L72 90 Q44 96 16 90 Z" fill="#29242e" stroke="#100d14" stroke-width="4"/>
      <path d="M90 68 L142 68 L144 90 Q116 96 88 90 Z" fill="#29242e" stroke="#100d14" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'shoes_frog_boots',
    name: 'Зелёные ботиночки-лягушата',
    category: 'shoes',
    colors: ['green'],
    styles: ['animal', 'cute', 'casual'],
    pos: { top: 77, left: 50, width: 44, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 20 L64 20 L68 78 Q44 86 18 78 Z" fill="#8ce093" stroke="#3c7a52" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 20 L138 20 L142 78 Q116 86 92 78 Z" fill="#8ce093" stroke="#3c7a52" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="32" cy="54" r="6" fill="#ffffff" stroke="#3c7a52" stroke-width="2.5"/>
      <circle cx="54" cy="54" r="6" fill="#ffffff" stroke="#3c7a52" stroke-width="2.5"/>
      <circle cx="32" cy="54" r="2.5" fill="#2c4a34"/><circle cx="54" cy="54" r="2.5" fill="#2c4a34"/>
      <circle cx="106" cy="54" r="6" fill="#ffffff" stroke="#3c7a52" stroke-width="2.5"/>
      <circle cx="128" cy="54" r="6" fill="#ffffff" stroke="#3c7a52" stroke-width="2.5"/>
      <circle cx="106" cy="54" r="2.5" fill="#2c4a34"/><circle cx="128" cy="54" r="2.5" fill="#2c4a34"/>
    </svg>`,
  },
  {
    id: 'shoes_rainbow_warmers',
    name: 'Радужные пастельные гетры',
    category: 'shoes',
    colors: ['rainbow', 'pastel', 'pink', 'blue'],
    styles: ['pastel', 'cute', 'cozy'],
    pos: { top: 75, left: 50, width: 46, zIndex: 23 },
    svg: `<svg viewBox="0 0 160 105" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="rbwSock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffb8dc"/>
          <stop offset="35%" stop-color="#fff29c"/>
          <stop offset="70%" stop-color="#a8f0cc"/>
          <stop offset="100%" stop-color="#b8e4ff"/>
        </linearGradient>
      </defs>
      <path d="M24 10 L64 10 L70 70 L18 70 Z" fill="url(#rbwSock)" stroke="#7f6aa3" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 10 L136 10 L142 70 L90 70 Z" fill="url(#rbwSock)" stroke="#7f6aa3" stroke-width="4" stroke-linejoin="round"/>
      <path d="M18 70 L70 70 L72 90 Q44 96 16 90 Z" fill="#ffffff" stroke="#7f6aa3" stroke-width="4"/>
      <path d="M90 70 L142 70 L144 90 Q116 96 88 90 Z" fill="#ffffff" stroke="#7f6aa3" stroke-width="4"/>
    </svg>`,
  },

  // ================= АКСЕССУАРЫ (14 шт.) =================
  {
    id: 'acc_bow_pink_berry',
    name: 'Розовый клубничный бант',
    category: 'accessory',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'strawberry', 'pastel'],
    pos: { top: 0, left: 50, width: 32, zIndex: 40 },
    svg: `<svg viewBox="0 0 140 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 48 C48 16 12 18 14 48 C16 74 48 76 70 52 Z" fill="#ffd1e4" stroke="#8a3d5d" stroke-width="4.5"/>
      <path d="M70 48 C92 16 128 18 126 48 C124 74 92 76 70 52 Z" fill="#ffd1e4" stroke="#8a3d5d" stroke-width="4.5"/>
      <path d="M70 74 C52 60 52 34 70 34 C88 34 88 60 70 74 Z" fill="#ff9ec2" stroke="#8a3d5d" stroke-width="4"/>
      <path d="M58 34 Q70 22 82 34 L70 40 Z" fill="#7be098" stroke="#3c7a52" stroke-width="3"/>
      <circle cx="66" cy="50" r="2" fill="#fff"/><circle cx="74" cy="50" r="2" fill="#fff"/><circle cx="70" cy="60" r="2" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'acc_bow_red_berry',
    name: 'Красный клубничный бант',
    category: 'accessory',
    colors: ['red'],
    styles: ['cute', 'strawberry'],
    pos: { top: 0, left: 50, width: 32, zIndex: 40 },
    svg: `<svg viewBox="0 0 140 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 48 C48 16 12 18 14 48 C16 74 48 76 70 52 Z" fill="#ff546e" stroke="#7a1f2e" stroke-width="4.5"/>
      <path d="M70 48 C92 16 128 18 126 48 C124 74 92 76 70 52 Z" fill="#ff546e" stroke="#7a1f2e" stroke-width="4.5"/>
      <path d="M70 74 C52 60 52 34 70 34 C88 34 88 60 70 74 Z" fill="#ff3355" stroke="#7a1f2e" stroke-width="4"/>
      <path d="M58 34 Q70 22 82 34 L70 40 Z" fill="#63d184" stroke="#2d663f" stroke-width="3"/>
      <circle cx="66" cy="50" r="2" fill="#fff29c"/><circle cx="74" cy="50" r="2" fill="#fff29c"/><circle cx="70" cy="60" r="2" fill="#fff29c"/>
    </svg>`,
  },
  {
    id: 'acc_bow_blue',
    name: 'Голубой бантик',
    category: 'accessory',
    colors: ['blue', 'pastel'],
    styles: ['cute', 'pastel'],
    pos: { top: 0, left: 50, width: 32, zIndex: 40 },
    svg: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 44 C46 12 12 16 14 46 C16 72 48 74 70 48 Z" fill="#b8e8ff" stroke="#457d9e" stroke-width="4.5"/>
      <path d="M70 44 C94 12 128 16 126 46 C124 72 92 74 70 48 Z" fill="#b8e8ff" stroke="#457d9e" stroke-width="4.5"/>
      <rect x="58" y="34" width="24" height="24" rx="8" fill="#8ad8ff" stroke="#457d9e" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'acc_bow_lavender',
    name: 'Лавандовый бантик',
    category: 'accessory',
    colors: ['purple', 'pastel'],
    styles: ['cute', 'pastel', 'gothic'],
    pos: { top: 0, left: 50, width: 32, zIndex: 40 },
    svg: `<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 44 C46 12 12 16 14 46 C16 72 48 74 70 48 Z" fill="#dec9ff" stroke="#644a94" stroke-width="4.5"/>
      <path d="M70 44 C94 12 128 16 126 46 C124 72 92 74 70 48 Z" fill="#dec9ff" stroke="#644a94" stroke-width="4.5"/>
      <rect x="58" y="34" width="24" height="24" rx="8" fill="#c2a3ff" stroke="#644a94" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'acc_hat_pink_heart',
    name: 'Розовая панама с сердечком',
    category: 'accessory',
    colors: ['pink', 'pastel'],
    styles: ['cute', 'casual', 'pastel'],
    pos: { top: -2, left: 50, width: 54, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 58 L48 20 Q90 12 132 20 L144 58 Z" fill="#ffd1e4" stroke="#8a4463" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M12 74 Q90 92 168 74 L144 56 Q90 66 36 56 Z" fill="#ffb8d6" stroke="#8a4463" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M90 50 C80 42 78 32 86 32 C89 32 90 36 90 36 C90 36 91 32 94 32 C102 32 100 42 90 50 Z" fill="#ff5488" stroke="#8a4463" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'acc_hat_cow',
    name: 'Чёрно-белая панама коровка',
    category: 'accessory',
    colors: ['black', 'white'],
    styles: ['casual', 'animal', 'gothic'],
    pos: { top: -2, left: 50, width: 54, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 58 L48 20 Q90 12 132 20 L144 58 Z" fill="#ffffff" stroke="#242029" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="68" cy="38" rx="14" ry="9" fill="#242029"/>
      <ellipse cx="114" cy="42" rx="13" ry="8" fill="#242029"/>
      <path d="M12 74 Q90 92 168 74 L144 56 Q90 66 36 56 Z" fill="#f7f5fa" stroke="#242029" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="90" cy="72" rx="16" ry="7" fill="#242029"/>
    </svg>`,
  },
  {
    id: 'acc_hat_pink_cow',
    name: 'Розовая панама коровка',
    category: 'accessory',
    colors: ['pink', 'white'],
    styles: ['cute', 'animal', 'casual'],
    pos: { top: -2, left: 50, width: 54, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 58 L48 20 Q90 12 132 20 L144 58 Z" fill="#ffffff" stroke="#9e4d70" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="68" cy="38" rx="14" ry="9" fill="#ff85b8"/>
      <ellipse cx="114" cy="42" rx="13" ry="8" fill="#ff85b8"/>
      <path d="M12 74 Q90 92 168 74 L144 56 Q90 66 36 56 Z" fill="#fff5f9" stroke="#9e4d70" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="90" cy="72" rx="16" ry="7" fill="#ff85b8"/>
    </svg>`,
  },
  {
    id: 'acc_hat_butterfly',
    name: 'Зелёная панама с бабочкой',
    category: 'accessory',
    colors: ['green', 'pastel'],
    styles: ['casual', 'animal', 'pastel'],
    pos: { top: -2, left: 50, width: 54, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 58 L48 20 Q90 12 132 20 L144 58 Z" fill="#b4ebc2" stroke="#3c7a52" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M12 74 Q90 92 168 74 L144 56 Q90 66 36 56 Z" fill="#98e0ab" stroke="#3c7a52" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Бабочка -->
      <ellipse cx="80" cy="38" rx="10" ry="8" fill="#e8fff0" stroke="#3c7a52" stroke-width="2.5"/>
      <ellipse cx="100" cy="38" rx="10" ry="8" fill="#e8fff0" stroke="#3c7a52" stroke-width="2.5"/>
      <line x1="90" y1="30" x2="90" y2="48" stroke="#3c7a52" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'acc_hat_stitch',
    name: 'Голубая панама со зверьком',
    category: 'accessory',
    colors: ['blue', 'pastel'],
    styles: ['cute', 'animal', 'casual'],
    pos: { top: -2, left: 50, width: 54, zIndex: 40 },
    svg: `<svg viewBox="0 0 180 95" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 58 L48 20 Q90 12 132 20 L144 58 Z" fill="#cceeff" stroke="#3f7399" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M12 74 Q90 92 168 74 L144 56 Q90 66 36 56 Z" fill="#a8e0ff" stroke="#3f7399" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="90" cy="40" r="11" fill="#6fb4e8" stroke="#3f7399" stroke-width="2.5"/>
      <ellipse cx="74" cy="36" rx="8" ry="4" transform="rotate(-20 74 36)" fill="#6fb4e8" stroke="#3f7399" stroke-width="2.5"/>
      <ellipse cx="106" cy="36" rx="8" ry="4" transform="rotate(20 106 36)" fill="#6fb4e8" stroke="#3f7399" stroke-width="2.5"/>
      <circle cx="86" cy="40" r="2" fill="#1e3547"/><circle cx="94" cy="40" r="2" fill="#1e3547"/>
    </svg>`,
  },
  {
    id: 'acc_mask_bunny',
    name: 'Пушистая маска-зайка',
    category: 'accessory',
    colors: ['pink', 'pastel'],
    styles: ['cozy', 'cute', 'animal'],
    pos: { top: 4, left: 50, width: 42, zIndex: 40 },
    svg: `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="56" cy="24" rx="12" ry="20" fill="#ffe0ee" stroke="#b86b8e" stroke-width="4"/>
      <ellipse cx="104" cy="24" rx="12" ry="20" fill="#ffe0ee" stroke="#b86b8e" stroke-width="4"/>
      <rect x="20" y="34" width="120" height="52" rx="26" fill="#fff0f7" stroke="#b86b8e" stroke-width="4"/>
      <ellipse cx="48" cy="64" rx="12" ry="7" fill="#ffb8d6"/>
      <ellipse cx="112" cy="64" rx="12" ry="7" fill="#ffb8d6"/>
      <circle cx="80" cy="56" r="4" fill="#b86b8e"/>
    </svg>`,
  },
  {
    id: 'acc_mask_clouds',
    name: 'Маска с облачками',
    category: 'accessory',
    colors: ['blue', 'white', 'pastel'],
    styles: ['cozy', 'pastel'],
    pos: { top: 5, left: 50, width: 42, zIndex: 40 },
    svg: `<svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="14" width="124" height="52" rx="26" fill="#c7f0ff" stroke="#5390ad" stroke-width="4"/>
      <circle cx="52" cy="40" r="10" fill="#fff"/><circle cx="64" cy="36" r="12" fill="#fff"/><circle cx="74" cy="42" r="9" fill="#fff"/>
      <circle cx="108" cy="42" r="9" fill="#fff"/><circle cx="118" cy="38" r="11" fill="#fff"/>
    </svg>`,
  },
  {
    id: 'acc_mask_stripes',
    name: 'Чёрно-белая маска',
    category: 'accessory',
    colors: ['black', 'white'],
    styles: ['gothic', 'cozy'],
    pos: { top: 5, left: 50, width: 42, zIndex: 40 },
    svg: `<svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="bwMask" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <rect width="9" height="18" fill="#26222b"/>
          <rect x="9" width="9" height="18" fill="#ffffff"/>
        </pattern>
      </defs>
      <rect x="18" y="14" width="124" height="52" rx="26" fill="url(#bwMask)" stroke="#14101a" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'acc_clip_strawberry',
    name: 'Заколка-клубничка',
    category: 'accessory',
    colors: ['red'],
    styles: ['cute', 'strawberry'],
    pos: { top: 10, left: 32, width: 18, zIndex: 40 },
    svg: `<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 30 Q16 14 48 16 L84 22 Q92 30 84 38 L48 44 Q16 46 16 30 Z" fill="none" stroke="#e63956" stroke-width="9"/>
      <path d="M24 44 C12 34 12 18 24 18 C36 18 36 34 24 44 Z" fill="#ff3b5c" stroke="#8c1c30" stroke-width="3"/>
      <path d="M16 20 Q24 12 32 20 L24 24 Z" fill="#63d184"/>
    </svg>`,
  },
  {
    id: 'acc_clip_star',
    name: 'Заколка-звёздочка',
    category: 'accessory',
    colors: ['pastel', 'pink'],
    styles: ['cute', 'pastel'],
    pos: { top: 10, left: 32, width: 18, zIndex: 40 },
    svg: `<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 30 Q16 14 48 16 L84 22 Q92 30 84 38 L48 44 Q16 46 16 30 Z" fill="none" stroke="#ff9cc4" stroke-width="9"/>
      <polygon points="26,12 30,24 42,24 32,31 36,43 26,36 16,43 20,31 10,24 22,24" fill="#fff29c" stroke="#c7952c" stroke-width="3"/>
    </svg>`,
  },
  ...FACE_WARDROBE_ITEMS,
  ...EXTRA_WARDROBE_ITEMS,
  ...NEWYEAR_AND_SHOES_ITEMS,
  ...VIP_WARDROBE_ITEMS,
  ...DENIM_WARDROBE_ITEMS,
  ...MEGA_HEAD_ITEMS,
  ...MEGA_CLOTHES_ITEMS,
  ...MEGA_BOTTOMS_ITEMS,
  ...MEGA_EXTRAS_ITEMS,
];

export function getItemById(id) {
  return WARDROBE_ITEMS.find((item) => item.id === id) || null;
}
