// Еда для продавца прямо в магазине кукол

export const SELLER_FOOD = [
  {
    id: 'juice',
    name: 'Кавайный сок',
    desc: 'Освежает и быстро даёт силы',
    price: 35,
    energy: 35,
    src: 'assets/food/juice.png',
  },
  {
    id: 'ramen',
    name: 'Острый рамен Buldak',
    desc: 'Сытный горячий перекус на смене',
    price: 65,
    energy: 65,
    src: 'assets/food/ramen.png',
  },
  {
    id: 'basket',
    name: 'Корзинка вкусняшек',
    desc: 'Полностью восстанавливает энергию!',
    price: 100,
    energy: 100,
    src: 'assets/food/basket.png',
  },
];

// Бесплатная выручалочка, если у игрока закончились деньги при нулевой энергии
export const EMERGENCY_SNACK = {
  id: 'cookie',
  name: 'Печенька из запасов',
  desc: 'Бесплатный перекус, чтобы не остаться голодным',
  price: 0,
  energy: 35,
};
