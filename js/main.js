// Точка входа игры «Магазин кукол»
export const APP_VERSION = '2.2';

import { loadState, saveState, resetState } from './storage.js?v=2.2';
import { sfx } from './audio.js?v=2.2';
import { ShopController } from './shop.js?v=2.2';
import { HouseController } from './house.js?v=2.2';
import { DOLLS, getItemById } from './data/wardrobe.js?v=2.2';
import { ACHIEVEMENTS, getLevelInfo, addShopXp, checkAndUnlockAchievements } from './progression.js?v=2.2';
import { spawnConfetti, showToast } from './effects.js?v=2.2';

class GameApp {
  constructor() {
    this.state = loadState();
    sfx.setMuted(this.state.muted);

    this.stageEl = document.getElementById('game-stage');
    this.hudDayEl = document.getElementById('hud-day');
    this.hudLevelEl = document.getElementById('hud-level');
    this.hudMoneyEl = document.getElementById('hud-money');
    this.hudEnergyFill = document.getElementById('hud-energy-fill');
    this.hudEnergyText = document.getElementById('hud-energy-text');
    this.hudSceneBadge = document.getElementById('hud-scene-badge');
    this.btnAlbum = document.getElementById('btn-album');
    this.btnAchievements = document.getElementById('btn-achievements');
    this.btnMute = document.getElementById('btn-mute');
    this.btnReset = document.getElementById('btn-reset-save');

    this.shop = new ShopController(this.stageEl, this);
    this.house = new HouseController(this.stageEl, this);

    this._bindHud();
    this.updateHud();

    if (this.state.scene === 'house') {
      this.house.render();
    } else {
      this.shop.startNewDay();
    }
  }

  _bindHud() {
    if (this.btnAlbum) {
      this.btnAlbum.addEventListener('click', () => {
        sfx.click();
        this.openAlbumModal();
      });
    }

    if (this.btnAchievements) {
      this.btnAchievements.addEventListener('click', () => {
        sfx.click();
        this.openAchievementsModal();
      });
    }

    if (this.hudLevelEl) {
      this.hudLevelEl.addEventListener('click', () => {
        sfx.click();
        this.openAchievementsModal();
      });
    }

    this.btnMute.addEventListener('click', () => {
      this.state.muted = !this.state.muted;
      sfx.setMuted(this.state.muted);
      if (!this.state.muted) sfx.click();
      this.saveAndUpdateHud();
    });

    this.btnReset.addEventListener('click', () => {
      if (confirm('Начать игру «Магазин кукол» с самого начала? Весь прогресс, альбом и мебель будут сброшены.')) {
        this.state = resetState();
        sfx.setMuted(this.state.muted);
        this.updateHud();
        this.shop.startNewDay();
      }
    });
  }

  recordProgress(xpAmount) {
    const leveledUp = addShopXp(this.state, xpAmount);
    if (leveledUp) {
      spawnConfetti(36);
      showToast(
        `Новый уровень: ${leveledUp.level} — ${leveledUp.title}!`,
        `Премия магазина: +${leveledUp.reward} ₽`,
        leveledUp.icon
      );
    }
    this.checkAchievements();
    this.saveAndUpdateHud();
  }

  checkAchievements() {
    const unlocked = checkAndUnlockAchievements(this.state);
    if (unlocked.length > 0) {
      this.saveAndUpdateHud();
      unlocked.forEach((ach, i) => {
        setTimeout(() => {
          spawnConfetti(20);
          showToast(`Достижение: ${ach.title}!`, `Награда: +${ach.reward} ₽`, ach.icon);
        }, i * 380);
      });
    }
  }

  saveAndUpdateHud() {
    saveState(this.state);
    this.updateHud();
  }

  updateHud() {
    const lvl = getLevelInfo(this.state.xp || 0);
    this.hudDayEl.textContent = `День ${this.state.day}`;
    if (this.hudLevelEl) {
      this.hudLevelEl.textContent = `${lvl.icon} Ур. ${lvl.level}`;
      this.hudLevelEl.title = `${lvl.title} (${lvl.xp} XP${lvl.next ? ` / ${lvl.next.minXp} XP` : ' • МАКС'})`;
    }
    this.hudMoneyEl.textContent = `${this.state.money} ₽`;
    this.hudEnergyFill.style.width = `${this.state.energy}%`;
    this.hudEnergyFill.classList.toggle('low', this.state.energy <= 25);
    this.hudEnergyText.textContent = `${this.state.energy}%`;
    this.hudSceneBadge.textContent = this.state.scene === 'house' ? '🏠 Дом продавца' : '🎀 Магазин кукол';
    this.btnMute.textContent = this.state.muted ? '🔇' : '🔊';
    this.btnMute.title = this.state.muted ? 'Включить звуки интерфейса' : 'Выключить звуки интерфейса';
  }

  goToHouse() {
    this.state.scene = 'house';
    this.saveAndUpdateHud();
    this.house.render();
  }

  startNextWorkday() {
    this.state.day += 1;
    this.state.energy = 100;
    this.state.scene = 'shop';
    this.saveAndUpdateHud();
    this.shop.startNewDay();
  }

  _closeGlobalModal() {
    const existing = document.getElementById('global-modal-backdrop');
    if (existing) existing.remove();
  }

  openAlbumModal() {
    this._closeGlobalModal();
    const album = this.state.album || [];
    const canTryOn = this.state.scene === 'shop' && this.shop.phase === 'serving' && !this.shop.isHungry;

    const backdrop = document.createElement('div');
    backdrop.id = 'global-modal-backdrop';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal-card album-modal">
        <div class="modal-header">
          <h2>📸 Фотоальбом кукол (${album.length}/24)</h2>
          <button class="btn-icon-close" id="btn-close-global">✕</button>
        </div>
        ${album.length === 0 ? `
          <div class="empty-album">
            <div class="empty-album-icon">📷</div>
            <p>Альбом пока пуст! Нажми кнопку <strong>📸</strong> рядом с куклой в магазине, чтобы сохранить любимый образ.</p>
          </div>
        ` : `
          <div class="album-grid">
            ${album.map((entry) => {
              const dollObj = DOLLS.find((d) => d.id === entry.dollId) || DOLLS[0];
              const layers = Object.values(entry.selection || {})
                .filter(Boolean)
                .map(getItemById)
                .filter(Boolean)
                .sort((a, b) => a.pos.zIndex - b.pos.zIndex);
              return `
                <div class="polaroid-card">
                  <div class="polaroid-frame">
                    <div class="polaroid-doll">
                      <img class="doll-base" src="${dollObj.src}" alt="Кукла" />
                      ${layers.map((item) => {
                        const tr = (entry.layerTransforms && entry.layerTransforms[item.category]) || { top: item.pos.top, left: item.pos.left, scale: 1 };
                        const w = Number((item.pos.width * (tr.scale || 1)).toFixed(1));
                        return `<div class="doll-layer" data-layer-cat="${item.category}" style="top:${tr.top}%; left:${tr.left}%; width:${w}%; z-index:${item.pos.zIndex};">${item.svg}</div>`;
                      }).join('')}
                    </div>
                  </div>
                  <div class="polaroid-meta">
                    <span>День ${entry.day || 1}${entry.score !== null && entry.score !== undefined ? ` • ${entry.score}/10 ⭐` : ''}</span>
                  </div>
                  <div class="polaroid-actions">
                    ${canTryOn ? `<button class="btn-mini btn-mini-primary" data-try-photo="${entry.id}">Примерить</button>` : ''}
                    <button class="btn-mini btn-mini-danger" data-del-photo="${entry.id}">Удалить</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this._closeGlobalModal();
    });
    backdrop.querySelector('#btn-close-global').addEventListener('click', () => {
      sfx.click();
      this._closeGlobalModal();
    });
    backdrop.querySelectorAll('[data-try-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = (this.state.album || []).find((p) => p.id === btn.dataset.tryPhoto);
        if (found) {
          this.shop.loadFromAlbum(found);
          this._closeGlobalModal();
        }
      });
    });
    backdrop.querySelectorAll('[data-del-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.click();
        this.state.album = (this.state.album || []).filter((p) => p.id !== btn.dataset.delPhoto);
        this.saveAndUpdateHud();
        this.openAlbumModal();
      });
    });
  }

  openAchievementsModal() {
    this._closeGlobalModal();
    const lvl = getLevelInfo(this.state.xp || 0);
    const unlockedSet = new Set(this.state.achievements || []);

    const backdrop = document.createElement('div');
    backdrop.id = 'global-modal-backdrop';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal-card achievements-modal">
        <div class="modal-header">
          <h2>🏆 Уровень и достижения</h2>
          <button class="btn-icon-close" id="btn-close-global">✕</button>
        </div>

        <div class="level-card">
          <div class="level-card-top">
            <span class="level-big-icon">${lvl.icon}</span>
            <div class="level-card-info">
              <strong>Уровень ${lvl.level}: ${lvl.title}</strong>
              <span>${lvl.next ? `До «${lvl.next.title}»: ${lvl.xp} / ${lvl.next.minXp} XP (премия +${lvl.next.reward} ₽)` : `Максимальный ранг! (${lvl.xp} XP)`}</span>
            </div>
          </div>
          <div class="level-progress-bar">
            <div class="level-progress-fill" style="width:${lvl.progressPct}%;"></div>
          </div>
        </div>

        <div class="ach-summary">Открыто достижений: <strong>${unlockedSet.size} из ${ACHIEVEMENTS.length}</strong></div>

        <div class="ach-list">
          ${ACHIEVEMENTS.map((ach) => {
            const done = unlockedSet.has(ach.id);
            return `
              <div class="ach-item ${done ? 'ach-done' : ''}">
                <span class="ach-icon">${ach.icon}</span>
                <div class="ach-info">
                  <strong>${ach.title}</strong>
                  <span>${ach.desc}</span>
                </div>
                <span class="ach-reward">${done ? '✓ Получено' : `+${ach.reward} ₽`}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this._closeGlobalModal();
    });
    backdrop.querySelector('#btn-close-global').addEventListener('click', () => {
      sfx.click();
      this._closeGlobalModal();
    });
  }
}

function cleanVersionQueryParam() {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('v')) {
      url.searchParams.delete('v');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  } catch {
    // Игнорируем в средах без History API
  }
}

async function checkForAppUpdate() {
  if (window.location.protocol === 'file:') return;
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    const remoteVersion = typeof data?.version === 'string' ? data.version.trim() : '';
    if (!remoteVersion || remoteVersion === APP_VERSION) return;

    const reloadKey = 'magazin_kukol_reloaded_ver';
    if (sessionStorage.getItem(reloadKey) === remoteVersion) return;
    sessionStorage.setItem(reloadKey, remoteVersion);

    const url = new URL(window.location.href);
    url.searchParams.set('v', remoteVersion);
    window.location.replace(url.toString());
  } catch {
    // Тихо игнорируем при отсутствии сети или офлайн-открытии
  }
}

window.addEventListener('DOMContentLoaded', () => {
  cleanVersionQueryParam();
  checkForAppUpdate();
  window.__dollShopApp = new GameApp();
});
