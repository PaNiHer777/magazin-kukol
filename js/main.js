// Точка входа игры «Магазин кукол»
import { loadState, saveState, resetState } from './storage.js';
import { sfx } from './audio.js';
import { ShopController } from './shop.js';
import { HouseController } from './house.js';

class GameApp {
  constructor() {
    this.state = loadState();
    sfx.setMuted(this.state.muted);

    this.stageEl = document.getElementById('game-stage');
    this.hudDayEl = document.getElementById('hud-day');
    this.hudMoneyEl = document.getElementById('hud-money');
    this.hudEnergyFill = document.getElementById('hud-energy-fill');
    this.hudEnergyText = document.getElementById('hud-energy-text');
    this.hudSceneBadge = document.getElementById('hud-scene-badge');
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
    this.btnMute.addEventListener('click', () => {
      this.state.muted = !this.state.muted;
      sfx.setMuted(this.state.muted);
      if (!this.state.muted) sfx.click();
      this.saveAndUpdateHud();
    });

    this.btnReset.addEventListener('click', () => {
      if (confirm('Начать игру «Магазин кукол» с самого начала? Весь прогресс и мебель будут сброшены.')) {
        this.state = resetState();
        sfx.setMuted(this.state.muted);
        this.updateHud();
        this.shop.startNewDay();
      }
    });
  }

  saveAndUpdateHud() {
    saveState(this.state);
    this.updateHud();
  }

  updateHud() {
    this.hudDayEl.textContent = `День ${this.state.day}`;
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
    this.state.energy = 100; // После отдыха дома энергия полная
    this.state.scene = 'shop';
    this.saveAndUpdateHud();
    this.shop.startNewDay();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__dollShopApp = new GameApp();
});
