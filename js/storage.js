// Автосохранение состояния игры в localStorage

const STORAGE_KEY = 'magazin_kukol_save_v1';

export function createDefaultState() {
  return {
    day: 1,
    money: 120, // Стартовый капитал (хватит на перекус и первую покупку)
    energy: 100, // 0..100
    xp: 0,
    scene: 'shop', // 'shop' | 'house'
    muted: false,
    achievements: [], // массив открытых id достижений
    album: [], // сохранённые образы кукол (до 24)
    stats: {
      totalCustomers: 0,
      totalEarned: 0,
      bestScore: 0,
      streak: 0,
      bestStreak: 0,
      vipPerfectCount: 0,
      usedNewYearItem: false,
    },
    house: {
      activeRoom: 'room_living',
      ownedFurniture: [], // массив id купленных предметов (можно покупать несколько раз)
      ownedWallpapers: ['wp_default'],
      ownedFloors: ['fl_default'],
      rooms: {
        room_living: { wallpaper: 'wp_default', floor: 'fl_default', items: [], sellerPos: { x: 18, y: 74 } },
        room_checkered: { wallpaper: 'wp_default', floor: 'fl_default', items: [], sellerPos: { x: 18, y: 74 } },
        room_bath: { wallpaper: 'wp_default', floor: 'fl_default', items: [], sellerPos: { x: 18, y: 74 } },
        room_pool: { wallpaper: 'wp_default', floor: 'fl_default', items: [], sellerPos: { x: 18, y: 72 } },
      },
    },
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
      album: Array.isArray(parsed.album) ? parsed.album : [],
      stats: { ...def.stats, ...(parsed.stats || {}) },
      house: {
        ...def.house,
        ...(parsed.house || {}),
        rooms: {
          ...def.house.rooms,
          ...((parsed.house && parsed.house.rooms) || {}),
        },
      },
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return createDefaultState();
}
