// Модуль «игрового сока» (game juice): звёздочки, сердечки, конфетти, вылетающие монетки и тосты
// По правилам game-feel + better-motion: уважает prefers-reduced-motion и никогда не мешает кликам.

function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getFxLayer() {
  let layer = document.getElementById('fx-overlay-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'fx-overlay-layer';
    layer.className = 'fx-overlay-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
  }
  return layer;
}

function getToastStack() {
  let stack = document.getElementById('toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'toast-stack';
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }
  return stack;
}

/**
 * Small tier: вспышка звёздочек и сердечек вокруг куклы при примерке вещи
 */
export function spawnSparkles(targetEl, count = 6) {
  if (prefersReducedMotion() || !targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  const layer = getFxLayer();
  const symbols = ['✨', '💖', '⭐', '🌸', '💫'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'fx-sparkle';
    el.textContent = symbols[i % symbols.length];

    const cx = rect.left + rect.width * (0.22 + Math.random() * 0.56);
    const cy = rect.top + rect.height * (0.18 + Math.random() * 0.58);
    const dx = (Math.random() - 0.5) * 76;
    const dy = -26 - Math.random() * 48;

    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    el.style.animationDelay = `${(i * 28)}ms`;

    layer.appendChild(el);
    setTimeout(() => el.remove(), 760);
  }
}

/**
 * Large tier: пастельный салют из конфетти при 9-10/10, повышении уровня или достижении
 */
export function spawnConfetti(count = 28) {
  if (prefersReducedMotion()) return;
  const layer = getFxLayer();
  const colors = ['#ff7aa8', '#fde047', '#60a5fa', '#c084fc', '#4ade80', '#fb923c', '#f472b6'];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'fx-confetti';
    const left = 10 + Math.random() * 80;
    const drift = (Math.random() - 0.5) * 140;
    const rot = Math.round((Math.random() - 0.5) * 540);
    const dur = 1150 + Math.round(Math.random() * 650);
    const delay = Math.round(Math.random() * 240);

    piece.style.left = `${left}vw`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty('--drift', `${drift.toFixed(0)}px`);
    piece.style.setProperty('--rot', `${rot}deg`);
    piece.style.animationDuration = `${dur}ms`;
    piece.style.animationDelay = `${delay}ms`;

    layer.appendChild(piece);
    setTimeout(() => piece.remove(), dur + delay + 80);
  }
}

/**
 * Вылетающие в кошелёк монетки от кнопки кассы / центра к HUD
 */
export function flyCoinsToWallet(fromEl, count = 6) {
  if (prefersReducedMotion()) return;
  const walletEl = document.getElementById('hud-money');
  if (!walletEl) return;

  const toRect = walletEl.getBoundingClientRect();
  const fromRect = fromEl ? fromEl.getBoundingClientRect() : {
    left: window.innerWidth * 0.5,
    top: window.innerHeight * 0.55,
    width: 20,
    height: 20,
  };

  const layer = getFxLayer();
  const startX = fromRect.left + fromRect.width / 2;
  const startY = fromRect.top + fromRect.height / 2;
  const endX = toRect.left + toRect.width / 2;
  const endY = toRect.top + toRect.height / 2;

  for (let i = 0; i < count; i++) {
    const coin = document.createElement('span');
    coin.className = 'fx-coin';
    coin.textContent = '🪙';
    const jitterX = (Math.random() - 0.5) * 44;
    const jitterY = (Math.random() - 0.5) * 24;

    coin.style.left = `${startX + jitterX}px`;
    coin.style.top = `${startY + jitterY}px`;
    coin.style.setProperty('--tx', `${(endX - (startX + jitterX)).toFixed(1)}px`);
    coin.style.setProperty('--ty', `${(endY - (startY + jitterY)).toFixed(1)}px`);
    coin.style.animationDelay = `${i * 55}ms`;

    layer.appendChild(coin);
    setTimeout(() => coin.remove(), 750 + i * 55);
  }

  // Лёгкий «поп» на кошельке при прилёте монеток
  const widget = walletEl.closest('.money-widget');
  if (widget) {
    setTimeout(() => {
      widget.classList.remove('money-pop');
      void widget.offsetWidth;
      widget.classList.add('money-pop');
    }, 360);
  }
}

/**
 * Пружинный тост-уведомление (достижение, повышение уровня, фото в альбом)
 */
export function showToast(title, subtitle = '', icon = '🏆') {
  const stack = getToastStack();
  const toast = document.createElement('div');
  toast.className = 'game-toast';
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${subtitle ? `<div class="toast-sub">${subtitle}</div>` : ''}
    </div>
  `;
  stack.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 220);
  }, 3400);
}
