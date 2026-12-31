// Сцена 2: Дом продавца (4 комнаты, покупка мебели, обоев, полов, drag-and-drop)
import { HOUSE_ROOMS, WALLPAPERS, FLOORS, FURNITURE_CATALOG, getFurnitureById } from './data/furniture.js?v=2.3';
import { sfx } from './audio.js?v=2.3';
import { spawnSparkles } from './effects.js?v=2.3';

export class HouseController {
  constructor(rootEl, app) {
    this.root = rootEl;
    this.app = app;
    this.activeTab = 'furniture'; // 'furniture' | 'wallpapers' | 'floors' | 'storage'
    this.furnitureGroup = 'Все';
    this.selectedInstanceId = null;
  }

  get activeRoomId() {
    return this.app.state.house.activeRoom || HOUSE_ROOMS[0].id;
  }

  get activeRoomMeta() {
    return HOUSE_ROOMS.find((r) => r.id === this.activeRoomId) || HOUSE_ROOMS[0];
  }

  get activeRoomState() {
    const rooms = this.app.state.house.rooms;
    if (!rooms[this.activeRoomId]) {
      rooms[this.activeRoomId] = { wallpaper: 'wp_default', floor: 'fl_default', items: [], sellerPos: { x: 18, y: 74 } };
    }
    return rooms[this.activeRoomId];
  }

  selectRoom(roomId) {
    sfx.click();
    this.app.state.house.activeRoom = roomId;
    this.selectedInstanceId = null;
    this.app.saveAndUpdateHud();
    this.render();
  }

  buyAndPlaceFurniture(furnId) {
    const furn = getFurnitureById(furnId);
    if (!furn) return;
    if (this.app.state.money < furn.price) {
      sfx.error();
      return;
    }
    this.app.state.money -= furn.price;
    const instanceId = `inst_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const newItem = {
      instanceId,
      furnId: furn.id,
      x: 45 + Math.round((Math.random() - 0.5) * 20),
      y: 66 + Math.round((Math.random() - 0.5) * 14),
      scale: 1,
      flip: false,
    };
    this.activeRoomState.items.push(newItem);
    this.selectedInstanceId = instanceId;
    this.app.saveAndUpdateHud();
    this.app.checkAchievements();
    sfx.cash();
    this.render();
    const canvas = this.root.querySelector('#house-room-canvas');
    spawnSparkles(canvas, 6);
  }

  placeFromStorage(storageIndex) {
    const owned = this.app.state.house.ownedFurniture;
    const furnId = owned[storageIndex];
    if (!furnId) return;
    owned.splice(storageIndex, 1);
    const instanceId = `inst_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    this.activeRoomState.items.push({
      instanceId,
      furnId,
      x: 50,
      y: 68,
      scale: 1,
      flip: false,
    });
    this.selectedInstanceId = instanceId;
    this.app.saveAndUpdateHud();
    sfx.place();
    this.render();
  }

  moveSelectedToStorage() {
    if (!this.selectedInstanceId) return;
    const items = this.activeRoomState.items;
    const idx = items.findIndex((i) => i.instanceId === this.selectedInstanceId);
    if (idx === -1) return;
    const [removed] = items.splice(idx, 1);
    this.app.state.house.ownedFurniture.push(removed.furnId);
    this.selectedInstanceId = null;
    this.app.saveAndUpdateHud();
    sfx.click();
    this.render();
  }

  flipSelected() {
    const item = this.activeRoomState.items.find((i) => i.instanceId === this.selectedInstanceId);
    if (!item) return;
    item.flip = !item.flip;
    this.app.saveAndUpdateHud();
    sfx.click();
    this.render();
  }

  scaleSelected(delta) {
    const item = this.activeRoomState.items.find((i) => i.instanceId === this.selectedInstanceId);
    if (!item) return;
    item.scale = Math.max(0.65, Math.min(1.5, Number(((item.scale || 1) + delta).toFixed(2))));
    this.app.saveAndUpdateHud();
    sfx.click();
    this.render();
  }

  buyOrApplyWallpaper(wpId) {
    const wp = WALLPAPERS.find((w) => w.id === wpId);
    if (!wp) return;
    const owned = this.app.state.house.ownedWallpapers;
    if (!owned.includes(wpId)) {
      if (this.app.state.money < wp.price) {
        sfx.error();
        return;
      }
      this.app.state.money -= wp.price;
      owned.push(wpId);
      sfx.cash();
    } else {
      sfx.place();
    }
    this.activeRoomState.wallpaper = wpId;
    this.app.saveAndUpdateHud();
    this.app.checkAchievements();
    this.render();
  }

  buyOrApplyFloor(flId) {
    const fl = FLOORS.find((f) => f.id === flId);
    if (!fl) return;
    const owned = this.app.state.house.ownedFloors;
    if (!owned.includes(flId)) {
      if (this.app.state.money < fl.price) {
        sfx.error();
        return;
      }
      this.app.state.money -= fl.price;
      owned.push(flId);
      sfx.cash();
    } else {
      sfx.place();
    }
    this.activeRoomState.floor = flId;
    this.app.saveAndUpdateHud();
    this.app.checkAchievements();
    this.render();
  }

  render() {
    const roomMeta = this.activeRoomMeta;
    const roomState = this.activeRoomState;
    const state = this.app.state;

    const activeWp = WALLPAPERS.find((w) => w.id === roomState.wallpaper) || WALLPAPERS[0];
    const activeFl = FLOORS.find((f) => f.id === roomState.floor) || FLOORS[0];
    const sellerPos = roomState.sellerPos || { x: 18, y: 74 };

    const selectedItem = roomState.items.find((i) => i.instanceId === this.selectedInstanceId);

    this.root.innerHTML = `
      <div class="house-scene">
        <!-- Верхняя полоса комнат + кнопка нового дня -->
        <div class="house-topbar">
          <div class="room-tabs">
            ${HOUSE_ROOMS.map((r) => `
              <button class="room-tab ${r.id === this.activeRoomId ? 'active' : ''}" data-room="${r.id}">
                <span>${r.icon}</span>
                <span>${r.name}</span>
              </button>
            `).join('')}
          </div>
          <button class="btn-primary btn-new-day" id="btn-start-new-day">
            ☀️ Начать день ${state.day + 1}
          </button>
        </div>

        <!-- Интерактивная комната -->
        <div class="house-stage-wrap">
          <div class="house-room-canvas" id="house-room-canvas" style="background-image: url('${roomMeta.bg}');">
            ${roomMeta.wallArea && activeWp.css !== 'none' ? `
              <div class="room-wallpaper-layer" style="top:${roomMeta.wallArea.top}%; height:${roomMeta.wallArea.height}%; background:${activeWp.css};"></div>
            ` : ''}
            ${roomMeta.floorArea && activeFl.css !== 'none' ? `
              <div class="room-floor-layer" style="top:${roomMeta.floorArea.top}%; height:${roomMeta.floorArea.height}%; background:${activeFl.css};"></div>
            ` : ''}

            <!-- Продавец дома (тоже можно перетаскивать) -->
            <div class="room-seller draggable-el" data-drag-seller="true" style="left:${sellerPos.x}%; top:${sellerPos.y}%;">
              <img src="assets/seller.png" alt="Продавец дома" draggable="false" />
            </div>

            <!-- Расставленная мебель -->
            ${roomState.items.map((inst) => {
              const meta = getFurnitureById(inst.furnId);
              if (!meta) return '';
              const isSel = inst.instanceId === this.selectedInstanceId;
              const widthPct = Math.round((meta.defaultWidth / 900) * 100 * (inst.scale || 1));
              return `
                <div
                  class="room-furniture draggable-el ${isSel ? 'is-selected' : ''}"
                  data-instance="${inst.instanceId}"
                  style="left:${inst.x}%; top:${inst.y}%; width:${widthPct}%;"
                  title="${meta.name} — перетащи в нужное место"
                >
                  <div class="furn-inner" style="transform: scaleX(${inst.flip ? -1 : 1});">
                    ${meta.svg}
                  </div>
                </div>
              `;
            }).join('')}

            ${roomState.items.length === 0 ? `
              <div class="room-empty-tip">
                ✨ Купи мебель в каталоге внизу — её можно свободно перетаскивать по комнате!
              </div>
            ` : ''}
          </div>

          <!-- Панель редактирования выбранного предмета -->
          ${selectedItem ? `
            <div class="item-toolbar">
              <span>Выбрано: <strong>${getFurnitureById(selectedItem.furnId)?.name || ''}</strong></span>
              <div class="item-toolbar-btns">
                <button class="btn-mini" id="btn-flip">↔ Отразить</button>
                <button class="btn-mini" id="btn-smaller">− Меньше</button>
                <button class="btn-mini" id="btn-larger">+ Больше</button>
                <button class="btn-mini btn-mini-danger" id="btn-to-storage">📦 На склад</button>
              </div>
            </div>
          ` : `
            <div class="item-toolbar item-toolbar-hint">
              💡 Перетаскивай мебель и продавца пальцем или мышкой. Нажми на предмет, чтобы отразить, изменить размер или убрать на склад.
            </div>
          `}
        </div>

        <!-- Каталог магазина мебели и ремонта -->
        <div class="house-dock">
          <div class="wardrobe-tabs">
            <button class="wardrobe-tab ${this.activeTab === 'furniture' ? 'active' : ''}" data-htab="furniture">🛋️ Мебель и декор (${FURNITURE_CATALOG.length})</button>
            <button class="wardrobe-tab ${this.activeTab === 'wallpapers' ? 'active' : ''}" data-htab="wallpapers">🎨 Обои (${WALLPAPERS.length})</button>
            <button class="wardrobe-tab ${this.activeTab === 'floors' ? 'active' : ''}" data-htab="floors">🪵 Полы (${FLOORS.length})</button>
            <button class="wardrobe-tab ${this.activeTab === 'storage' ? 'active' : ''}" data-htab="storage">📦 Склад (${state.house.ownedFurniture.length})</button>
          </div>
          ${this.activeTab === 'furniture' ? `
            <div class="furn-filter-row">
              ${['Все', 'Новый год', 'Мебель', 'Декор', 'Ванная и кухня', 'Терраса'].map((g) => `
                <button class="furn-filter-btn ${this.furnitureGroup === g ? 'active' : ''}" data-fgroup="${g}">
                  ${g === 'Новый год' ? '🎄 Новый год' : g === 'Терраса' ? '🌴 Бассейн и терраса' : g === 'Ванная и кухня' ? '🛁 Ванная и кухня' : g}
                </button>
              `).join('')}
            </div>
          ` : ''}
          <div class="house-catalog-grid">
            ${this._renderCatalogContent()}
          </div>
        </div>
      </div>
    `;

    this._bindEvents();
  }

  _renderCatalogContent() {
    const state = this.app.state;
    const roomMeta = this.activeRoomMeta;
    const roomState = this.activeRoomState;

    if (this.activeTab === 'furniture') {
      const list = this.furnitureGroup === 'Все'
        ? FURNITURE_CATALOG
        : FURNITURE_CATALOG.filter((f) => f.group === this.furnitureGroup);
      return list.map((f) => {
        const canAfford = state.money >= f.price;
        return `
          <button class="catalog-card ${canAfford ? '' : 'cant-afford'}" data-buy-furn="${f.id}" ${canAfford ? '' : 'disabled'}>
            <div class="catalog-svg-thumb">${f.svg}</div>
            <span class="catalog-name">${f.name}</span>
            <span class="catalog-price">${f.price} ₽</span>
          </button>
        `;
      }).join('');
    }

    if (this.activeTab === 'wallpapers') {
      if (!roomMeta.wallArea) {
        return `<div class="catalog-notice">🌴 На открытой террасе с бассейном обои клеить не нужно — переключись на комнату в доме!</div>`;
      }
      return WALLPAPERS.map((wp) => {
        const isOwned = state.house.ownedWallpapers.includes(wp.id);
        const isActive = roomState.wallpaper === wp.id;
        const canAfford = isOwned || state.money >= wp.price;
        return `
          <button class="catalog-card ${isActive ? 'selected' : ''} ${canAfford ? '' : 'cant-afford'}" data-buy-wp="${wp.id}" ${canAfford ? '' : 'disabled'}>
            <div class="swatch-thumb" style="background:${wp.preview};"></div>
            <span class="catalog-name">${wp.name}</span>
            <span class="catalog-price">${isActive ? 'Выбрано ✓' : isOwned ? 'Применить' : `${wp.price} ₽`}</span>
          </button>
        `;
      }).join('');
    }

    if (this.activeTab === 'floors') {
      if (!roomMeta.floorArea) {
        return `<div class="catalog-notice">🌴 На террасе с бассейном уже лежит летняя плитка — пол меняется в комнатах дома!</div>`;
      }
      return FLOORS.map((fl) => {
        const isOwned = state.house.ownedFloors.includes(fl.id);
        const isActive = roomState.floor === fl.id;
        const canAfford = isOwned || state.money >= fl.price;
        return `
          <button class="catalog-card ${isActive ? 'selected' : ''} ${canAfford ? '' : 'cant-afford'}" data-buy-fl="${fl.id}" ${canAfford ? '' : 'disabled'}>
            <div class="swatch-thumb" style="background:${fl.preview};"></div>
            <span class="catalog-name">${fl.name}</span>
            <span class="catalog-price">${isActive ? 'Выбрано ✓' : isOwned ? 'Применить' : `${fl.price} ₽`}</span>
          </button>
        `;
      }).join('');
    }

    // Склад
    if (state.house.ownedFurniture.length === 0) {
      return `<div class="catalog-notice">📦 Склад пока пуст. Сюда попадает мебель, которую ты временно убираешь из комнат.</div>`;
    }
    return state.house.ownedFurniture.map((furnId, idx) => {
      const f = getFurnitureById(furnId);
      if (!f) return '';
      return `
        <button class="catalog-card" data-place-storage="${idx}">
          <div class="catalog-svg-thumb">${f.svg}</div>
          <span class="catalog-name">${f.name}</span>
          <span class="catalog-price">Поставить</span>
        </button>
      `;
    }).join('');
  }

  _bindEvents() {
    this.root.querySelectorAll('[data-room]').forEach((btn) => {
      btn.addEventListener('click', () => this.selectRoom(btn.dataset.room));
    });

    this.root.querySelectorAll('[data-htab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.click();
        this.activeTab = btn.dataset.htab;
        this.render();
      });
    });

    this.root.querySelectorAll('[data-fgroup]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.click();
        this.furnitureGroup = btn.dataset.fgroup;
        this.render();
      });
    });

    this.root.querySelectorAll('[data-buy-furn]').forEach((btn) => {
      btn.addEventListener('click', () => this.buyAndPlaceFurniture(btn.dataset.buyFurn));
    });

    this.root.querySelectorAll('[data-buy-wp]').forEach((btn) => {
      btn.addEventListener('click', () => this.buyOrApplyWallpaper(btn.dataset.buyWp));
    });

    this.root.querySelectorAll('[data-buy-fl]').forEach((btn) => {
      btn.addEventListener('click', () => this.buyOrApplyFloor(btn.dataset.buyFl));
    });

    this.root.querySelectorAll('[data-place-storage]').forEach((btn) => {
      btn.addEventListener('click', () => this.placeFromStorage(Number(btn.dataset.placeStorage)));
    });

    const btnNewDay = this.root.querySelector('#btn-start-new-day');
    if (btnNewDay) {
      btnNewDay.addEventListener('click', () => {
        sfx.click();
        this.app.startNextWorkday();
      });
    }

    const btnFlip = this.root.querySelector('#btn-flip');
    if (btnFlip) btnFlip.addEventListener('click', () => this.flipSelected());
    const btnSmaller = this.root.querySelector('#btn-smaller');
    if (btnSmaller) btnSmaller.addEventListener('click', () => this.scaleSelected(-0.15));
    const btnLarger = this.root.querySelector('#btn-larger');
    if (btnLarger) btnLarger.addEventListener('click', () => this.scaleSelected(0.15));
    const btnStorage = this.root.querySelector('#btn-to-storage');
    if (btnStorage) btnStorage.addEventListener('click', () => this.moveSelectedToStorage());

    this._bindDragAndDrop();
  }

  _bindDragAndDrop() {
    const canvas = this.root.querySelector('#house-room-canvas');
    if (!canvas) return;

    // Клик по пустому месту снимает выделение
    canvas.addEventListener('pointerdown', (e) => {
      if (e.target === canvas || e.target.classList.contains('room-wallpaper-layer') || e.target.classList.contains('room-floor-layer')) {
        if (this.selectedInstanceId) {
          this.selectedInstanceId = null;
          this.render();
        }
      }
    });

    canvas.querySelectorAll('.draggable-el').forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const isSeller = el.dataset.dragSeller === 'true';
        const instanceId = el.dataset.instance;
        const rect = canvas.getBoundingClientRect();

        if (!isSeller && this.selectedInstanceId !== instanceId) {
          this.selectedInstanceId = instanceId;
          // Подсветим сразу без полного перерендера до отпускания
          canvas.querySelectorAll('.room-furniture').forEach((node) => {
            node.classList.toggle('is-selected', node.dataset.instance === instanceId);
          });
        }

        el.setPointerCapture(e.pointerId);
        el.classList.add('dragging');

        const startX = e.clientX;
        const startY = e.clientY;
        const targetObj = isSeller
          ? (this.activeRoomState.sellerPos || (this.activeRoomState.sellerPos = { x: 18, y: 74 }))
          : this.activeRoomState.items.find((i) => i.instanceId === instanceId);
        if (!targetObj) return;

        const origX = targetObj.x;
        const origY = targetObj.y;

        const onMove = (ev) => {
          const dxPct = ((ev.clientX - startX) / rect.width) * 100;
          const dyPct = ((ev.clientY - startY) / rect.height) * 100;
          targetObj.x = Math.max(6, Math.min(94, origX + dxPct));
          targetObj.y = Math.max(14, Math.min(92, origY + dyPct));
          el.style.left = `${targetObj.x}%`;
          el.style.top = `${targetObj.y}%`;
        };

        const onUp = () => {
          el.classList.remove('dragging');
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
          el.removeEventListener('pointercancel', onUp);
          this.app.saveAndUpdateHud();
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
