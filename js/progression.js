// Прогрессия v2.0: уровни магазина (ранги), 10 достижений и фотоальбом сохранённых кукол

export const SHOP_LEVELS = [
  { level: 1, title: 'Уютный уголок', minXp: 0, reward: 0, icon: '🌸' },
  { level: 2, title: 'Модная лавка', minXp: 60, reward: 100, icon: '🎀' },
  { level: 3, title: 'Бутик мечты', minXp: 150, reward: 160, icon: '✨' },
  { level: 4, title: 'Звезда подиума', minXp: 270, reward: 220, icon: '🌟' },
  { level: 5, title: 'Легенда кукол', minXp: 420, reward: 300, icon: '👑' },
];

export const ACHIEVEMENTS = [
  {
    id: 'ach_first_customer',
    icon: '🛍️',
    title: 'Первый клиент',
    desc: 'Обслужи своего первого покупателя в магазине',
    reward: 50,
    check: (s) => (s.stats.totalCustomers || 0) >= 1,
  },
  {
    id: 'ach_perfect_10',
    icon: '💯',
    title: 'Идеальный вкус',
    desc: 'Получи максимальную оценку 10 из 10',
    reward: 80,
    check: (s) => (s.stats.bestScore || 0) >= 10,
  },
  {
    id: 'ach_streak_3',
    icon: '🔥',
    title: 'Серия мастера',
    desc: 'Получи 8+ баллов у 3 покупателей подряд',
    reward: 120,
    check: (s) => (s.stats.bestStreak || 0) >= 3,
  },
  {
    id: 'ach_vip_master',
    icon: '👑',
    title: 'VIP-сервис',
    desc: 'Обслужи VIP-гостя на 9 или 10 баллов',
    reward: 150,
    check: (s) => (s.stats.vipPerfectCount || 0) >= 1,
  },
  {
    id: 'ach_first_photo',
    icon: '📸',
    title: 'Модный фотограф',
    desc: 'Сохрани свою первую куколку в фотоальбом',
    reward: 60,
    check: (s) => (s.album || []).length >= 1,
  },
  {
    id: 'ach_newyear_look',
    icon: '🎄',
    title: 'Новогоднее чудо',
    desc: 'Одень куклу в любую новогоднюю вещь и сдай заказ',
    reward: 70,
    check: (s) => Boolean(s.stats.usedNewYearItem),
  },
  {
    id: 'ach_first_furniture',
    icon: '🛋️',
    title: 'Уютное гнёздышко',
    desc: 'Купи и поставь первый предмет мебели в доме',
    reward: 80,
    check: (s) => countPlacedFurniture(s) >= 1,
  },
  {
    id: 'ach_interior_5',
    icon: '🏡',
    title: 'Дизайнер интерьеров',
    desc: 'Расставь 5 или больше предметов в доме продавца',
    reward: 150,
    check: (s) => countPlacedFurniture(s) >= 5,
  },
  {
    id: 'ach_renovation',
    icon: '🎨',
    title: 'Новый ремонт',
    desc: 'Поклей новые обои или постели новый пол в комнате',
    reward: 90,
    check: (s) => ((s.house.ownedWallpapers || []).length > 1 || (s.house.ownedFloors || []).length > 1),
  },
  {
    id: 'ach_level_3',
    icon: '⭐',
    title: 'Звезда бутика',
    desc: 'Достигни 3-го уровня магазина («Бутик мечты»)',
    reward: 200,
    check: (s) => getLevelInfo(s.xp || 0).level >= 3,
  },
];

export function countPlacedFurniture(state) {
  const rooms = (state.house && state.house.rooms) || {};
  return Object.values(rooms).reduce((sum, r) => sum + ((r && r.items && r.items.length) || 0), 0);
}

export function getLevelInfo(xp = 0) {
  let current = SHOP_LEVELS[0];
  let next = SHOP_LEVELS[1] || null;
  for (let i = 0; i < SHOP_LEVELS.length; i++) {
    if (xp >= SHOP_LEVELS[i].minXp) {
      current = SHOP_LEVELS[i];
      next = SHOP_LEVELS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { ...current, xp, next, progressPct };
}

/**
 * Начисляет XP и возвращает данные о повышении уровня (если уровень вырос)
 */
export function addShopXp(state, amount) {
  const before = getLevelInfo(state.xp || 0);
  state.xp = (state.xp || 0) + amount;
  const after = getLevelInfo(state.xp);
  if (after.level > before.level) {
    state.money += after.reward;
    return after;
  }
  return null;
}

/**
 * Проверяет все достижения, разблокирует новые и начисляет их денежные награды.
 * @returns {Array} список только что открытых достижений
 */
export function checkAndUnlockAchievements(state) {
  if (!Array.isArray(state.achievements)) state.achievements = [];
  const newlyUnlocked = [];
  for (const ach of ACHIEVEMENTS) {
    if (state.achievements.includes(ach.id)) continue;
    if (ach.check(state)) {
      state.achievements.push(ach.id);
      state.money += ach.reward;
      newlyUnlocked.push(ach);
    }
  }
  return newlyUnlocked;
}
