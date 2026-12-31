// Новогодний комплект для Дома продавца: 10 предметов мебели и декора + 2 обоев + 2 пола

export const NEWYEAR_WALLPAPERS = [
  {
    id: 'wp_winter_snow',
    name: 'Зимние снежинки',
    price: 150,
    css: 'radial-gradient(#ffffff 3px, transparent 4px) 12px 14px / 44px 44px, radial-gradient(#e0f2fe 2px, transparent 3px) 32px 30px / 54px 54px, linear-gradient(180deg, rgba(147,197,253,0.88), rgba(219,234,254,0.88))',
    preview: 'radial-gradient(#ffffff 2px, transparent 3px) 6px 6px / 14px 14px, linear-gradient(180deg, #93c5fd, #dbeafe)',
  },
  {
    id: 'wp_newyear_plaid',
    name: 'Новогодняя клетка',
    price: 165,
    css: 'repeating-linear-gradient(90deg, rgba(220,38,38,0.45) 0 22px, transparent 22px 48px), repeating-linear-gradient(0deg, rgba(22,163,74,0.4) 0 22px, transparent 22px 48px), rgba(254,242,242,0.88)',
    preview: 'repeating-linear-gradient(90deg, rgba(220,38,38,0.45) 0 8px, transparent 8px 16px), repeating-linear-gradient(0deg, rgba(22,163,74,0.4) 0 8px, transparent 8px 16px), #fef2f2',
  },
];

export const NEWYEAR_FLOORS = [
  {
    id: 'fl_snow_carpet',
    name: 'Снежный пушистый ковёр',
    price: 120,
    css: 'radial-gradient(rgba(255,255,255,0.9) 18%, transparent 22%) 0 0 / 28px 28px, linear-gradient(180deg, rgba(224,242,254,0.92), rgba(240,249,255,0.95))',
    preview: 'radial-gradient(#ffffff 20%, transparent 24%) 0 0 / 12px 12px, #e0f2fe',
  },
  {
    id: 'fl_festive_red',
    name: 'Праздничный красный ковёр',
    price: 135,
    css: 'repeating-linear-gradient(45deg, rgba(253,224,71,0.22) 0 6px, transparent 6px 24px), rgba(220,38,38,0.88)',
    preview: 'repeating-linear-gradient(45deg, rgba(253,224,71,0.35) 0 4px, transparent 4px 12px), #dc2626',
  },
];

export const NEWYEAR_FURNITURE = [
  {
    id: 'furn_ny_tree',
    name: 'Нарядная новогодняя ёлка',
    group: 'Новый год',
    price: 180,
    defaultWidth: 155,
    svg: `<svg viewBox="0 0 160 215" xmlns="http://www.w3.org/2000/svg">
      <!-- Ствол и подставка -->
      <rect x="68" y="170" width="24" height="30" rx="4" fill="#92400e" stroke="#451a03" stroke-width="4"/>
      <ellipse cx="80" cy="200" rx="34" ry="10" fill="#ef4444" stroke="#8c1c2a" stroke-width="3.5"/>
      <!-- Три яруса хвои -->
      <polygon points="80,96 20,178 140,178" fill="#16a34a" stroke="#14532d" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="80,58 32,134 128,134" fill="#22c55e" stroke="#14532d" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="80,26 44,90 116,90" fill="#4ade80" stroke="#14532d" stroke-width="4" stroke-linejoin="round"/>
      <!-- Гирлянда -->
      <path d="M52 78 Q80 94 108 78 M40 122 Q80 142 120 122 M28 164 Q80 184 132 164" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
      <!-- Шарики -->
      <circle cx="64" cy="70" r="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
      <circle cx="96" cy="76" r="6" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>
      <circle cx="56" cy="116" r="7" fill="#f472b6" stroke="#831843" stroke-width="2"/>
      <circle cx="84" cy="112" r="6" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
      <circle cx="106" cy="120" r="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
      <circle cx="46" cy="158" r="7" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>
      <circle cx="80" cy="156" r="7" fill="#f472b6" stroke="#831843" stroke-width="2"/>
      <circle cx="114" cy="160" r="7" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
      <!-- Звезда на макушке -->
      <polygon points="80,4 85,18 100,18 88,26 92,40 80,31 68,40 72,26 60,18 75,18" fill="#fde047" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 'furn_ny_gifts',
    name: 'Гора новогодних подарков',
    group: 'Новый год',
    price: 95,
    defaultWidth: 125,
    svg: `<svg viewBox="0 0 150 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Большой красный подарок -->
      <rect x="14" y="42" width="66" height="58" rx="8" fill="#ef4444" stroke="#8c1c2a" stroke-width="4"/>
      <rect x="40" y="42" width="14" height="58" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>
      <rect x="14" y="64" width="66" height="12" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>
      <path d="M47 42 C34 22 20 34 38 42 Z M47 42 C60 22 74 34 56 42 Z" fill="#fde047" stroke="#a16207" stroke-width="3"/>
      <!-- Голубой подарок справа -->
      <rect x="74" y="52" width="60" height="48" rx="8" fill="#60a5fa" stroke="#1e3a8a" stroke-width="4"/>
      <rect x="98" y="52" width="12" height="48" fill="#f472b6" stroke="#831843" stroke-width="2.5"/>
      <path d="M104 52 C92 34 80 44 96 52 Z M104 52 C116 34 128 44 112 52 Z" fill="#f472b6" stroke="#831843" stroke-width="3"/>
      <!-- Зелёный подарок сверху -->
      <rect x="52" y="14" width="44" height="34" rx="6" fill="#22c55e" stroke="#14532d" stroke-width="3.5"/>
      <rect x="69" y="14" width="10" height="34" fill="#ef4444"/>
    </svg>`,
  },
  {
    id: 'furn_ny_fireplace',
    name: 'Камин с носочками',
    group: 'Новый год',
    price: 210,
    defaultWidth: 175,
    svg: `<svg viewBox="0 0 190 155" xmlns="http://www.w3.org/2000/svg">
      <!-- Корпус камина -->
      <rect x="18" y="28" width="154" height="118" rx="10" fill="#fca5a5" stroke="#8c1c2a" stroke-width="4"/>
      <!-- Полка сверху -->
      <rect x="8" y="16" width="174" height="18" rx="8" fill="#fff5f5" stroke="#8c1c2a" stroke-width="4"/>
      <!-- Еловая ветка -->
      <path d="M22 34 Q95 46 168 34" fill="none" stroke="#16a34a" stroke-width="9" stroke-linecap="round"/>
      <!-- Топка с огнём -->
      <path d="M52 146 L52 84 Q95 62 138 84 L138 146 Z" fill="#291d24" stroke="#140c10" stroke-width="4"/>
      <path d="M74 142 C70 118 86 106 95 92 C104 106 120 118 116 142 Z" fill="#f97316"/>
      <path d="M84 142 C82 126 90 118 95 108 C100 118 108 126 106 142 Z" fill="#fde047"/>
      <!-- 3 новогодних носочка -->
      <path d="M44 38 L58 38 L58 60 Q58 70 46 70 Q38 70 38 64 Q38 58 44 58 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
      <path d="M88 40 L102 40 L102 62 Q102 72 90 72 Q82 72 82 66 Q82 60 88 60 Z" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>
      <path d="M132 38 L146 38 L146 60 Q146 70 134 70 Q126 70 126 64 Q126 58 132 58 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'furn_ny_snowman',
    name: 'Милый снеговик в шарфике',
    group: 'Новый год',
    price: 115,
    defaultWidth: 110,
    svg: `<svg viewBox="0 0 130 165" xmlns="http://www.w3.org/2000/svg">
      <circle cx="65" cy="122" r="36" fill="#f0f9ff" stroke="#5a88b5" stroke-width="4"/>
      <circle cx="65" cy="70" r="26" fill="#ffffff" stroke="#5a88b5" stroke-width="4"/>
      <!-- Веточки-ручки -->
      <path d="M38 106 L12 88 M92 106 L118 88" stroke="#78350f" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Красный шарфик -->
      <rect x="42" y="88" width="46" height="12" rx="6" fill="#ef4444" stroke="#8c1c2a" stroke-width="3"/>
      <path d="M74 96 L82 122 L68 124 L64 98 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="3"/>
      <!-- Личико -->
      <circle cx="56" cy="64" r="3.5" fill="#1e293b"/><circle cx="74" cy="64" r="3.5" fill="#1e293b"/>
      <polygon points="65,68 82,73 65,76" fill="#f97316" stroke="#9a3412" stroke-width="2"/>
      <!-- Шапочка -->
      <path d="M42 52 Q65 20 88 52 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="3.5"/>
      <rect x="38" y="48" width="54" height="10" rx="5" fill="#ffffff" stroke="#b85a6a" stroke-width="3"/>
      <circle cx="65" cy="24" r="8" fill="#ffffff" stroke="#b85a6a" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_ny_garland',
    name: 'Светящаяся гирлянда',
    group: 'Новый год',
    price: 75,
    defaultWidth: 185,
    svg: `<svg viewBox="0 0 210 68" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 14 Q105 56 202 14" fill="none" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
      <circle cx="34" cy="26" r="8" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>
      <circle cx="66" cy="36" r="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
      <circle cx="105" cy="40" r="9" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2.5"/>
      <circle cx="144" cy="36" r="8" fill="#f472b6" stroke="#831843" stroke-width="2.5"/>
      <circle cx="176" cy="26" r="8" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'furn_ny_wreath',
    name: 'Рождественский венок',
    group: 'Новый год',
    price: 85,
    defaultWidth: 95,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="40" fill="none" stroke="#16a34a" stroke-width="20"/>
      <circle cx="60" cy="60" r="50" fill="none" stroke="#14532d" stroke-width="3.5"/>
      <circle cx="60" cy="60" r="30" fill="none" stroke="#14532d" stroke-width="3.5"/>
      <circle cx="30" cy="46" r="5" fill="#fde047"/><circle cx="90" cy="46" r="5" fill="#fde047"/>
      <circle cx="36" cy="84" r="5" fill="#ef4444"/><circle cx="84" cy="84" r="5" fill="#ef4444"/>
      <path d="M60 20 L38 8 L42 30 Z M60 20 L82 8 L78 30 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="20" r="6" fill="#fde047" stroke="#8c1c2a" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'furn_ny_gingerbread',
    name: 'Пряничный домик',
    group: 'Новый год',
    price: 105,
    defaultWidth: 110,
    svg: `<svg viewBox="0 0 140 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="54" width="88" height="66" rx="6" fill="#c27d48" stroke="#6b3e1e" stroke-width="4"/>
      <polygon points="14,60 70,12 126,60" fill="#ffffff" stroke="#5a88b5" stroke-width="4" stroke-linejoin="round"/>
      <path d="M56 120 L56 84 Q70 72 84 84 L84 120 Z" fill="#7c2d12" stroke="#451a03" stroke-width="3"/>
      <circle cx="42" cy="78" r="8" fill="#fef08a" stroke="#ffffff" stroke-width="3"/>
      <circle cx="98" cy="78" r="8" fill="#fef08a" stroke="#ffffff" stroke-width="3"/>
      <circle cx="70" cy="40" r="7" fill="#ef4444" stroke="#ffffff" stroke-width="2.5"/>
    </svg>`,
  },
  {
    id: 'furn_ny_feast_table',
    name: 'Праздничный стол с тортом',
    group: 'Новый год',
    price: 165,
    defaultWidth: 170,
    svg: `<svg viewBox="0 0 190 125" xmlns="http://www.w3.org/2000/svg">
      <!-- Ножки стола -->
      <rect x="28" y="84" width="12" height="34" rx="4" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <rect x="150" y="84" width="12" height="34" rx="4" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <!-- Нарядная красная скатерть -->
      <path d="M12 56 L178 56 L174 88 Q145 96 120 86 Q95 96 70 86 Q45 96 16 88 Z" fill="#ef4444" stroke="#8c1c2a" stroke-width="4" stroke-linejoin="round"/>
      <!-- Новогодний торт -->
      <rect x="70" y="28" width="50" height="28" rx="6" fill="#fff5f8" stroke="#9d4170" stroke-width="3.5"/>
      <path d="M70 34 Q82 44 95 34 Q108 44 120 34" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
      <circle cx="95" cy="22" r="5" fill="#22c55e"/>
      <!-- Мандаринки -->
      <circle cx="38" cy="48" r="9" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>
      <circle cx="52" cy="50" r="8" fill="#f97316" stroke="#9a3412" stroke-width="2.5"/>
      <!-- Чашка какао -->
      <rect x="140" y="36" width="22" height="20" rx="4" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_ny_sleigh_chair',
    name: 'Уютное кресло-сани',
    group: 'Новый год',
    price: 155,
    defaultWidth: 150,
    svg: `<svg viewBox="0 0 170 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Золотые полозья -->
      <path d="M16 96 Q24 112 46 108 L138 108 Q156 108 160 90" fill="none" stroke="#eab308" stroke-width="7" stroke-linecap="round"/>
      <line x1="50" y1="88" x2="50" y2="108" stroke="#eab308" stroke-width="6"/>
      <line x1="120" y1="88" x2="120" y2="108" stroke="#eab308" stroke-width="6"/>
      <!-- Корпус кресла -->
      <path d="M24 36 C24 22 44 22 50 40 L62 66 L136 66 C144 50 156 54 150 74 L142 90 L38 90 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="4" stroke-linejoin="round"/>
      <!-- Мягкая подушка -->
      <rect x="58" y="48" width="66" height="22" rx="10" fill="#fef08a" stroke="#a16207" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'furn_ny_pool_reindeer',
    name: 'Надувной олень для бассейна',
    group: 'Новый год',
    price: 130,
    defaultWidth: 130,
    svg: `<svg viewBox="0 0 150 125" xmlns="http://www.w3.org/2000/svg">
      <!-- Круг -->
      <ellipse cx="75" cy="84" rx="58" ry="28" fill="#d9915b" stroke="#6b3e1e" stroke-width="4"/>
      <ellipse cx="75" cy="84" rx="28" ry="12" fill="#7dd3fc" stroke="#6b3e1e" stroke-width="3.5"/>
      <!-- Шея и голова оленя -->
      <path d="M98 70 Q110 42 104 28" fill="none" stroke="#d9915b" stroke-width="20" stroke-linecap="round"/>
      <circle cx="106" cy="34" r="18" fill="#d9915b" stroke="#6b3e1e" stroke-width="3.5"/>
      <!-- Рожки -->
      <path d="M98 18 L90 4 M114 18 L124 4" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <!-- Красный нос -->
      <circle cx="122" cy="36" r="6" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
      <circle cx="108" cy="30" r="2.8" fill="#2b1810"/>
    </svg>`,
  },
];
