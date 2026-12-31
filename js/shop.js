// Сцена 1: Магазин кукол (одевалка с перетаскиванием, аниме-диалоги, касса, энергия и перекус)
import { DOLLS, WARDROBE_CATEGORIES, WARDROBE_ITEMS, getItemById } from './data/wardrobe.js?v=2.3';
import { CUSTOMERS, REQUESTS } from './data/customers.js?v=2.3';
import { SELLER_FOOD, EMERGENCY_SNACK } from './data/food.js?v=2.3';
import { evaluateOutfit } from './scoring.js?v=2.3';
import { sfx } from './audio.js?v=2.3';
import { spawnSparkles, spawnConfetti, flyCoinsToWallet, showToast } from './effects.js?v=2.3';

const CUSTOMERS_PER_DAY = 5;
const ENERGY_COST_PER_CUSTOMER = 25;
const HUNGRY_THRESHOLD = 20;

export class ShopController {
  constructor(rootEl, app) {
    this.root = rootEl;
    this.app = app;
    this.shiftQueue = [];
    this.currentIndex = 0;
    this.dayEarned = 0;
    this.dayScores = [];
    this.activeCategory = 'hair';
    this.selectedDoll = DOLLS[0].id;
    this.selection = { hair: null, face: null, outfit: null, top: null, skirt: null, shoes: null, accessory: null, hand: null };
    this.layerTransforms = {}; // { [category]: { top, left, scale } }
    this.selectedLayerCat = null;
    this.phase = 'serving'; // 'serving' | 'result' | 'summary'
    this.lastResult = null;
    this.foodModalOpen = false;
  }

  startNewDay() {
    this.shiftQueue = this._buildShiftQueue();
    this.currentIndex = 0;
    this.dayEarned = 0;
    this.dayScores = [];
    this.phase = 'serving';
    this.lastResult = null;
    this.foodModalOpen = false;
    this._resetSelection();
    this.render();
  }

  _buildShiftQueue() {
    const shuffledReqs = [...REQUESTS].sort(() => Math.random() - 0.5).slice(0, CUSTOMERS_PER_DAY);
    const usedBuyers = new Set();
    const vipSlot = Math.random() < 0.5 ? 3 : 4;
    return shuffledReqs.map((req, idx) => {
      const preferred = (req.preferredBuyers || [])
        .map((id) => CUSTOMERS.find((c) => c.id === id))
        .filter((c) => c && !usedBuyers.has(c.id));
      let buyer = preferred[0];
      if (!buyer) {
        const pool = CUSTOMERS.filter((c) => !usedBuyers.has(c.id));
        buyer = pool[Math.floor(Math.random() * pool.length)] || CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
      }
      usedBuyers.add(buyer.id);
      return { buyer, request: req, isVip: idx === vipSlot };
    });
  }

  _resetSelection() {
    this.selection = { hair: null, face: null, outfit: null, top: null, skirt: null, shoes: null, accessory: null, hand: null };
    this.layerTransforms = {};
    this.selectedLayerCat = null;
  }

  get currentOrder() {
    return this.shiftQueue[this.currentIndex] || null;
  }

  get isHungry() {
    return this.app.state.energy <= HUNGRY_THRESHOLD;
  }

  _getLayerTransform(item) {
    const saved = this.layerTransforms[item.category];
    if (saved) return saved;
    return { top: item.pos.top, left: item.pos.left, scale: 1 };
  }

  toggleItem(itemId) {
    if (this.phase !== 'serving' || this.isHungry) return;
    const item = getItemById(itemId);
    if (!item) return;
    sfx.equip();

    let equippedNow = false;
    if (this.selection[item.category] === item.id) {
      this.selection[item.category] = null;
      delete this.layerTransforms[item.category];
      if (this.selectedLayerCat === item.category) this.selectedLayerCat = null;
    } else {
      equippedNow = true;
      this.selection[item.category] = item.id;
      this.layerTransforms[item.category] = { top: item.pos.top, left: item.pos.left, scale: 1 };
      this.selectedLayerCat = item.category;

      if (item.category === 'outfit') {
        this.selection.top = null;
        this.selection.skirt = null;
        delete this.layerTransforms.top;
        delete this.layerTransforms.skirt;
      } else if (item.category === 'top' || item.category === 'skirt') {
        this.selection.outfit = null;
        delete this.layerTransforms.outfit;
      }
    }
    this.render();
    if (equippedNow) {
      const canvas = this.root.querySelector('#doll-canvas');
      spawnSparkles(canvas, 6);
      const layerEl = this.root.querySelector(`.doll-layer[data-layer-cat="${item.category}"]`);
      if (layerEl) layerEl.classList.add('layer-pop');
    }
  }

  adjustSelectedLayerScale(delta) {
    if (!this.selectedLayerCat || !this.selection[this.selectedLayerCat]) return;
    const item = getItemById(this.selection[this.selectedLayerCat]);
    if (!item) return;
    const tr = this._getLayerTransform(item);
    tr.scale = Math.max(0.65, Math.min(1.45, Number((tr.scale + delta).toFixed(2))));
    this.layerTransforms[item.category] = tr;
    sfx.click();
    this.render();
  }

  resetSelectedLayerPos() {
    if (!this.selectedLayerCat || !this.selection[this.selectedLayerCat]) return;
    const item = getItemById(this.selection[this.selectedLayerCat]);
    if (!item) return;
    this.layerTransforms[item.category] = { top: item.pos.top, left: item.pos.left, scale: 1 };
    sfx.click();
    this.render();
  }

  removeSelectedLayer() {
    if (!this.selectedLayerCat) return;
    this.selection[this.selectedLayerCat] = null;
    delete this.layerTransforms[this.selectedLayerCat];
    this.selectedLayerCat = null;
    sfx.click();
    this.render();
  }

  submitOrder() {
    if (this.phase !== 'serving' || this.isHungry || !this.currentOrder) return;
    const submitBtn = this.root.querySelector('#btn-submit-order');
    const isVip = Boolean(this.currentOrder.isVip);
    const result = evaluateOutfit(this.selection, this.currentOrder.request);
    if (isVip) {
      result.payment = Math.round(result.payment * 1.5);
      result.isVip = true;
    }
    this.lastResult = result;
    this.phase = 'result';
    this.selectedLayerCat = null;

    this.dayEarned += result.payment;
    this.dayScores.push(result.score);

    const stats = this.app.state.stats;
    this.app.state.money += result.payment;
    this.app.state.energy = Math.max(0, this.app.state.energy - ENERGY_COST_PER_CUSTOMER);
    stats.totalCustomers += 1;
    stats.totalEarned += result.payment;
    if (result.score > stats.bestScore) stats.bestScore = result.score;
    if (result.score >= 8) {
      stats.streak = (stats.streak || 0) + 1;
      if (stats.streak > (stats.bestStreak || 0)) stats.bestStreak = stats.streak;
    } else {
      stats.streak = 0;
    }
    if (isVip && result.score >= 9) {
      stats.vipPerfectCount = (stats.vipPerfectCount || 0) + 1;
    }
    const wornItems = Object.values(this.selection).filter(Boolean).map(getItemById).filter(Boolean);
    if (wornItems.some((it) => (it.styles || []).includes('winter'))) {
      stats.usedNewYearItem = true;
    }

    const earnedXp = 10 + result.score * 2 + (isVip ? 12 : 0);
    this.app.recordProgress(earnedXp);
    sfx.cash();
    flyCoinsToWallet(submitBtn, result.score >= 8 ? 8 : 4);
    if (result.score >= 9) {
      spawnConfetti(isVip ? 38 : 26);
    }
    this.render();
  }

  saveCurrentDollToAlbum() {
    const hasAnything = Object.values(this.selection).some(Boolean);
    if (!hasAnything) {
      sfx.error();
      showToast('Сначала одень куколку!', 'Надень хотя бы одну вещь, чтобы сделать фото', '📸');
      return;
    }
    const album = this.app.state.album || [];
    const entry = {
      id: `photo_${Date.now()}`,
      dollId: this.selectedDoll,
      selection: { ...this.selection },
      layerTransforms: JSON.parse(JSON.stringify(this.layerTransforms)),
      score: this.phase === 'result' && this.lastResult ? this.lastResult.score : null,
      day: this.app.state.day,
    };
    album.unshift(entry);
    if (album.length > 24) album.length = 24;
    this.app.state.album = album;
    this.app.saveAndUpdateHud();
    this.app.checkAchievements();
    sfx.equip();
    const canvas = this.root.querySelector('#doll-canvas');
    spawnSparkles(canvas, 8);
    showToast('Сохранено в фотоальбом!', `Всего фото в коллекции: ${album.length}`, '📸');
  }

  loadFromAlbum(entry) {
    if (!entry) return;
    this.selectedDoll = entry.dollId || DOLLS[0].id;
    this.selection = {
      hair: null, face: null, outfit: null, top: null, skirt: null, shoes: null, accessory: null, hand: null,
      ...(entry.selection || {}),
    };
    this.layerTransforms = JSON.parse(JSON.stringify(entry.layerTransforms || {}));
    this.selectedLayerCat = null;
    sfx.equip();
    this.render();
    const canvas = this.root.querySelector('#doll-canvas');
    spawnSparkles(canvas, 6);
  }

  nextCustomer() {
    sfx.click();
    if (this.currentIndex + 1 >= this.shiftQueue.length) {
      this.phase = 'summary';
      this.render();
      return;
    }
    this.currentIndex += 1;
    this.phase = 'serving';
    this.lastResult = null;
    this._resetSelection();
    this.render();
  }

  eatFood(foodId) {
    const food = foodId === EMERGENCY_SNACK.id
      ? EMERGENCY_SNACK
      : SELLER_FOOD.find((f) => f.id === foodId);
    if (!food) return;

    if (this.app.state.money < food.price) {
      sfx.error();
      return;
    }

    this.app.state.money -= food.price;
    this.app.state.energy = Math.min(100, this.app.state.energy + food.energy);
    this.foodModalOpen = false;
    this.app.saveAndUpdateHud();
    sfx.eat();
    this.render();
  }

  openFoodModal() {
    sfx.click();
    this.foodModalOpen = true;
    this.render();
  }

  closeFoodModal() {
    sfx.click();
    this.foodModalOpen = false;
    this.render();
  }

  render() {
    const order = this.currentOrder;
    const state = this.app.state;
    const dollObj = DOLLS.find((d) => d.id === this.selectedDoll) || DOLLS[0];
    const filteredItems = WARDROBE_ITEMS.filter((i) => i.category === this.activeCategory);

    const activeLayers = [
      this.selection.face,
      this.selection.outfit,
      this.selection.skirt,
      this.selection.top,
      this.selection.shoes,
      this.selection.hair,
      this.selection.accessory,
      this.selection.hand,
    ]
      .filter(Boolean)
      .map(getItemById)
      .filter(Boolean)
      .sort((a, b) => a.pos.zIndex - b.pos.zIndex);

    const selectedLayerItem = this.selectedLayerCat && this.selection[this.selectedLayerCat]
      ? getItemById(this.selection[this.selectedLayerCat])
      : null;

    const progressText = `Клиент ${Math.min(this.currentIndex + 1, this.shiftQueue.length)} из ${this.shiftQueue.length}`;

    this.root.innerHTML = `
      <div class="shop-scene">
        <div class="shop-stage">
          <!-- Левая часть: Покупатель + аниме-облачко -->
          <div class="customer-column">
            ${order ? `
              <div class="anime-bubble ${order.isVip ? 'bubble-vip' : ''} ${this.phase === 'result' ? 'bubble-result' : ''}">
                <div class="bubble-header">
                  <div class="buyer-badges-row">
                    <span class="buyer-badge">${order.buyer.name}</span>
                    ${order.isVip ? '<span class="vip-badge">👑 VIP ×1.5</span>' : ''}
                  </div>
                  <span class="shift-pill">${progressText}</span>
                </div>
                <p class="bubble-text">
                  ${this.phase === 'result' ? this.lastResult.feedback : order.request.text}
                </p>
                ${this.phase === 'serving' ? `
                  <div class="bubble-hint">💡 Подсказка: ${order.request.hint}</div>
                ` : `
                  <div class="score-banner score-tier-${this.lastResult.score >= 8 ? 'high' : this.lastResult.score >= 5 ? 'mid' : 'low'}">
                    <div class="score-stars">Оценка: <strong>${this.lastResult.score} / 10</strong></div>
                    <div class="score-pay">
                      <img src="assets/ui/money.png" alt="₽" class="inline-coin" />
                      +${this.lastResult.payment} ₽
                    </div>
                  </div>
                `}
              </div>
              <div class="customer-figure ${this.phase === 'result' ? 'bounce-happy' : 'slide-in'}">
                <img src="${order.buyer.src}" alt="${order.buyer.name}" />
              </div>
            ` : ''}
          </div>

          <!-- Центр: Интерактивная кукла-одевалка с перетаскиванием вещей -->
          <div class="doll-column">
            <div class="doll-switcher">
              ${DOLLS.map((d) => `
                <button class="doll-pick-btn ${d.id === this.selectedDoll ? 'active' : ''}" data-doll="${d.id}">
                  ${d.name}
                </button>
              `).join('')}
            </div>

            <div class="doll-stage-card">
              <div class="doll-canvas" id="doll-canvas">
                <img class="doll-base" src="${dollObj.src}" alt="Кукла" draggable="false" />
                ${activeLayers.map((item) => {
                  const tr = this._getLayerTransform(item);
                  const w = Number((item.pos.width * tr.scale).toFixed(1));
                  const isSel = this.phase === 'serving' && this.selectedLayerCat === item.category;
                  return `
                    <div
                      class="doll-layer ${this.phase === 'serving' ? 'doll-layer-draggable' : ''} ${isSel ? 'doll-layer-selected' : ''}"
                      data-layer-cat="${item.category}"
                      style="top:${tr.top}%; left:${tr.left}%; width:${w}%; z-index:${item.pos.zIndex};"
                      title="${item.name} — перетащи, чтобы подровнять"
                    >
                      ${item.svg}
                    </div>
                  `;
                }).join('')}
              </div>

              ${this.isHungry && this.phase === 'serving' ? `
                <div class="hungry-overlay">
                  <div class="hungry-card">
                    <div class="hungry-emoji">🍜</div>
                    <h3>Продавец устал и проголодался!</h3>
                    <p>Энергия упала до ${state.energy}%. Перекуси прямо в магазине, чтобы обслужить следующего клиента.</p>
                    <button class="btn-primary" id="btn-open-food-inline">Открыть перекус</button>
                  </div>
                </div>
              ` : ''}
            </div>

            ${this.phase === 'serving' && selectedLayerItem ? `
              <div class="doll-fit-bar">
                <span class="fit-label">${selectedLayerItem.name}</span>
                <div class="fit-btns">
                  <button class="btn-fit" id="btn-layer-smaller" title="Уменьшить">−</button>
                  <button class="btn-fit" id="btn-layer-larger" title="Увеличить">+</button>
                  <button class="btn-fit" id="btn-layer-reset" title="Вернуть по центру">↺ Ровно</button>
                  <button class="btn-fit btn-fit-del" id="btn-layer-remove" title="Снять вещь">✕</button>
                </div>
              </div>
            ` : this.phase === 'serving' && activeLayers.length > 0 ? `
              <div class="doll-fit-hint">✋ Перетаскивай одежду прямо на кукле, чтобы поставить ровненько</div>
            ` : ''}

            <div class="doll-actions">
              <button class="btn-photo" id="btn-save-album" title="Сохранить куколку в фотоальбом">📸</button>
              ${this.phase === 'serving' ? `
                <button class="btn-secondary" id="btn-reset-doll" ${this.isHungry ? 'disabled' : ''}>Снять всё</button>
                <button class="btn-cash" id="btn-submit-order" ${this.isHungry ? 'disabled' : ''}>
                  <img src="assets/ui/cash_register.png" alt="Касса" />
                  <span>Отдать на кассу</span>
                </button>
              ` : `
                <button class="btn-primary btn-next-customer" id="btn-next-customer">
                  ${this.currentIndex + 1 >= this.shiftQueue.length ? 'Завершить смену ✨' : 'Следующий клиент →'}
                </button>
              `}
            </div>
          </div>

          <!-- Правая часть: Продавец + перекус -->
          <div class="seller-column">
            <div class="seller-bubble">
              ${this.isHungry
                ? 'Уф, животик урчит... Нужно перекусить прямо здесь!'
                : this.phase === 'result'
                  ? (this.lastResult.score >= 8 ? 'Ура! Покупателю очень понравилось! 💖' : 'Спасибо за покупку! В следующий раз подберу ещё точнее!')
                  : 'Подберём самый красивый наряд для куколки! ✨'}
            </div>
            <div class="seller-figure">
              <img src="assets/seller.png" alt="Продавец" />
            </div>
            <button class="btn-snack-shop ${this.isHungry ? 'pulse-attention' : ''}" id="btn-open-food">
              🍜 Перекус (${state.energy}%)
            </button>
          </div>
        </div>

        <!-- Нижняя панель гардероба -->
        <div class="wardrobe-dock">
          <div class="wardrobe-tabs">
            ${WARDROBE_CATEGORIES.map((cat) => `
              <button class="wardrobe-tab ${cat.id === this.activeCategory ? 'active' : ''}" data-cat="${cat.id}">
                <span>${cat.icon}</span>
                <span>${cat.label}</span>
                ${this.selection[cat.id] ? '<span class="tab-dot"></span>' : ''}
              </button>
            `).join('')}
          </div>
          <div class="wardrobe-grid">
            ${filteredItems.map((item) => {
              const isSelected = this.selection[item.category] === item.id;
              return `
                <button class="wardrobe-card ${isSelected ? 'selected' : ''}" data-item="${item.id}" ${this.phase !== 'serving' || this.isHungry ? 'disabled' : ''}>
                  <div class="wardrobe-thumb">
                    ${item.svg}
                  </div>
                  <span class="wardrobe-name">${item.name}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${this.foodModalOpen ? this._renderFoodModal() : ''}
        ${this.phase === 'summary' ? this._renderDaySummary() : ''}
      </div>
    `;

    this._bindEvents();
  }

  _renderFoodModal() {
    const money = this.app.state.money;
    const minPrice = Math.min(...SELLER_FOOD.map((f) => f.price));
    const showEmergency = money < minPrice && this.isHungry;

    return `
      <div class="modal-backdrop" id="food-backdrop">
        <div class="modal-card food-modal">
          <div class="modal-header">
            <h2>🍜 Перекус продавца</h2>
            <button class="btn-icon-close" id="btn-close-food">✕</button>
          </div>
          <p class="modal-sub">Текущая энергия: <strong>${this.app.state.energy}%</strong> • Баланс: <strong>${money} ₽</strong></p>
          <div class="food-grid">
            ${SELLER_FOOD.map((f) => {
              const canAfford = money >= f.price;
              return `
                <div class="food-item ${canAfford ? '' : 'cant-afford'}">
                  <img src="${f.src}" alt="${f.name}" />
                  <div class="food-info">
                    <strong>${f.name}</strong>
                    <span>${f.desc}</span>
                    <div class="food-meta">⚡ +${f.energy}% энергии</div>
                  </div>
                  <button class="btn-buy-food" data-food="${f.id}" ${canAfford ? '' : 'disabled'}>
                    ${f.price} ₽
                  </button>
                </div>
              `;
            }).join('')}
            ${showEmergency ? `
              <div class="food-item emergency-food">
                <div class="emergency-icon">🍪</div>
                <div class="food-info">
                  <strong>${EMERGENCY_SNACK.name}</strong>
                  <span>${EMERGENCY_SNACK.desc}</span>
                  <div class="food-meta">⚡ +${EMERGENCY_SNACK.energy}% энергии</div>
                </div>
                <button class="btn-buy-food" data-food="${EMERGENCY_SNACK.id}">Бесплатно</button>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  _renderDaySummary() {
    const avg = this.dayScores.length
      ? (this.dayScores.reduce((a, b) => a + b, 0) / this.dayScores.length).toFixed(1)
      : '0.0';

    return `
      <div class="modal-backdrop">
        <div class="modal-card summary-modal">
          <div class="summary-badge">День ${this.app.state.day} завершён!</div>
          <h2>Смена окончена ✨</h2>
          <p>Отличная работа в магазине кукол! Пора вернуться домой и обустроить комнаты на заработанные деньги.</p>
          <div class="summary-stats">
            <div class="summary-stat">
              <span>Обслужено клиентов</span>
              <strong>${this.dayScores.length}</strong>
            </div>
            <div class="summary-stat">
              <span>Средняя оценка</span>
              <strong>⭐ ${avg} / 10</strong>
            </div>
            <div class="summary-stat">
              <span>Заработано за день</span>
              <strong>+${this.dayEarned} ₽</strong>
            </div>
          </div>
          <button class="btn-primary btn-go-home" id="btn-go-home">
            🏠 Пойти домой обустраивать комнаты
          </button>
        </div>
      </div>
    `;
  }

  _bindEvents() {
    this.root.querySelectorAll('[data-doll]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.click();
        this.selectedDoll = btn.dataset.doll;
        this.render();
      });
    });

    this.root.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.click();
        this.activeCategory = btn.dataset.cat;
        this.render();
      });
    });

    this.root.querySelectorAll('[data-item]').forEach((btn) => {
      btn.addEventListener('click', () => this.toggleItem(btn.dataset.item));
    });

    const btnSaveAlbum = this.root.querySelector('#btn-save-album');
    if (btnSaveAlbum) btnSaveAlbum.addEventListener('click', () => this.saveCurrentDollToAlbum());

    const btnReset = this.root.querySelector('#btn-reset-doll');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        sfx.click();
        this._resetSelection();
        this.render();
      });
    }

    const btnSubmit = this.root.querySelector('#btn-submit-order');
    if (btnSubmit) btnSubmit.addEventListener('click', () => this.submitOrder());

    const btnNext = this.root.querySelector('#btn-next-customer');
    if (btnNext) btnNext.addEventListener('click', () => this.nextCustomer());

    const btnFood = this.root.querySelector('#btn-open-food');
    if (btnFood) btnFood.addEventListener('click', () => this.openFoodModal());

    const btnFoodInline = this.root.querySelector('#btn-open-food-inline');
    if (btnFoodInline) btnFoodInline.addEventListener('click', () => this.openFoodModal());

    const btnCloseFood = this.root.querySelector('#btn-close-food');
    if (btnCloseFood) btnCloseFood.addEventListener('click', () => this.closeFoodModal());

    const foodBackdrop = this.root.querySelector('#food-backdrop');
    if (foodBackdrop) {
      foodBackdrop.addEventListener('click', (e) => {
        if (e.target === foodBackdrop) this.closeFoodModal();
      });
    }

    this.root.querySelectorAll('[data-food]').forEach((btn) => {
      btn.addEventListener('click', () => this.eatFood(btn.dataset.food));
    });

    const btnGoHome = this.root.querySelector('#btn-go-home');
    if (btnGoHome) {
      btnGoHome.addEventListener('click', () => {
        sfx.click();
        this.app.goToHouse();
      });
    }

    // Мини-панель подгонки одежды на кукле
    const btnSmaller = this.root.querySelector('#btn-layer-smaller');
    if (btnSmaller) btnSmaller.addEventListener('click', () => this.adjustSelectedLayerScale(-0.08));
    const btnLarger = this.root.querySelector('#btn-layer-larger');
    if (btnLarger) btnLarger.addEventListener('click', () => this.adjustSelectedLayerScale(0.08));
    const btnLayerReset = this.root.querySelector('#btn-layer-reset');
    if (btnLayerReset) btnLayerReset.addEventListener('click', () => this.resetSelectedLayerPos());
    const btnLayerRemove = this.root.querySelector('#btn-layer-remove');
    if (btnLayerRemove) btnLayerRemove.addEventListener('click', () => this.removeSelectedLayer());

    this._bindDollDrag();
  }

  _bindDollDrag() {
    if (this.phase !== 'serving' || this.isHungry) return;
    const canvas = this.root.querySelector('#doll-canvas');
    if (!canvas) return;

    canvas.addEventListener('pointerdown', (e) => {
      if (e.target === canvas || e.target.classList.contains('doll-base')) {
        if (this.selectedLayerCat) {
          this.selectedLayerCat = null;
          this.render();
        }
      }
    });

    canvas.querySelectorAll('.doll-layer-draggable').forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const cat = el.dataset.layerCat;
        const item = getItemById(this.selection[cat]);
        if (!item) return;

        this.selectedLayerCat = cat;
        canvas.querySelectorAll('.doll-layer-draggable').forEach((n) => {
          n.classList.toggle('doll-layer-selected', n.dataset.layerCat === cat);
        });

        const rect = canvas.getBoundingClientRect();
        const tr = { ...this._getLayerTransform(item) };
        const startX = e.clientX;
        const startY = e.clientY;
        const origLeft = tr.left;
        const origTop = tr.top;

        el.setPointerCapture(e.pointerId);
        el.classList.add('dragging');

        const onMove = (ev) => {
          const dxPct = ((ev.clientX - startX) / rect.width) * 100;
          const dyPct = ((ev.clientY - startY) / rect.height) * 100;
          tr.left = Math.max(8, Math.min(92, Number((origLeft + dxPct).toFixed(1))));
          tr.top = Math.max(-10, Math.min(88, Number((origTop + dyPct).toFixed(1))));
          this.layerTransforms[cat] = tr;
          el.style.left = `${tr.left}%`;
          el.style.top = `${tr.top}%`;
        };

        const onUp = () => {
          el.classList.remove('dragging');
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
          el.removeEventListener('pointercancel', onUp);
          sfx.place();
          this.render();
        };

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerup', onUp);
        el.addEventListener('pointercancel', onUp);
      });
    });
  }
}
