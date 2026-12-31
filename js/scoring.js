// Система оценки образа от 0 до 10 и расчёта оплаты на кассе
import { getItemById, COLOR_LABELS, STYLE_LABELS } from './data/wardrobe.js?v=2.3';

/**
 * Оценивает собранный образ куклы относительно запроса покупателя.
 * @param {object} selection - { hair, outfit, top, skirt, accessory }
 * @param {object} request - объект запроса из customers.js
 * @returns {{ score: number, payment: number, feedback: string, breakdown: string[] }}
 */
export function evaluateOutfit(selection, request) {
  const items = [
    selection.hair,
    selection.face,
    selection.outfit,
    selection.top,
    selection.skirt,
    selection.shoes,
    selection.accessory,
    selection.hand,
  ]
    .filter(Boolean)
    .map(getItemById)
    .filter(Boolean);

  if (items.length === 0) {
    return {
      score: 0,
      payment: 15,
      feedback: 'Ой... куколка совсем без наряда! Надень на неё хотя бы что-нибудь, пожалуйста!',
      breakdown: ['Образ пустой'],
    };
  }

  let points = 0;
  const breakdown = [];

  // 1. Полнота образа (до 3.5 баллов)
  const hasHair = Boolean(selection.hair);
  const hasClothes = Boolean(selection.outfit || (selection.top && selection.skirt));
  const hasPartialClothes = Boolean(selection.top || selection.skirt);
  const hasAcc = Boolean(selection.accessory);

  if (hasHair) {
    points += 1.2;
  } else {
    breakdown.push('не хватает причёски');
  }

  if (hasClothes) {
    points += 1.5;
  } else if (hasPartialClothes) {
    points += 0.8;
    breakdown.push('можно дополнить верх или низ');
  } else {
    breakdown.push('нет одежды');
  }

  if (hasAcc) {
    points += 0.8;
  } else {
    breakdown.push('не хватает аксессуара');
  }

  if (selection.shoes) {
    points += 0.6;
  }

  if (selection.hand) {
    points += 0.6;
  }

  if (selection.face) {
    points += 0.5;
  }

  // 2. Совпадение по цветам (до 3.5 баллов)
  let colorMatches = 0;
  const matchedColorSet = new Set();
  for (const item of items) {
    const overlap = item.colors.filter((c) => request.colors.includes(c));
    if (overlap.length > 0) {
      colorMatches += 1;
      overlap.forEach((c) => matchedColorSet.add(c));
    }
  }
  const colorRatio = colorMatches / items.length;
  const colorPoints = Math.min(3.5, colorRatio * 3.1 + (matchedColorSet.size >= 2 ? 0.5 : 0));
  points += colorPoints;

  if (colorMatches === 0) {
    const wantedColor = COLOR_LABELS[request.colors[0]] || request.colors[0];
    breakdown.push(`цвет не совсем тот (хотелось ${wantedColor})`);
  }

  // 3. Совпадение по стилю (до 3.2 баллов)
  let styleMatches = 0;
  const matchedStyleSet = new Set();
  for (const item of items) {
    const overlap = item.styles.filter((s) => request.styles.includes(s));
    if (overlap.length > 0) {
      styleMatches += 1;
      overlap.forEach((s) => matchedStyleSet.add(s));
    }
  }
  const styleRatio = styleMatches / items.length;
  const stylePoints = Math.min(3.2, styleRatio * 2.9 + (matchedStyleSet.size >= 2 ? 0.4 : 0));
  points += stylePoints;

  if (styleMatches === 0) {
    const wantedStyle = STYLE_LABELS[request.styles[0]] || request.styles[0];
    breakdown.push(`стиль немного другой (хотелось ${wantedStyle})`);
  }

  const score = Math.max(0, Math.min(10, Math.round(points)));

  // Расчёт оплаты: чем ближе к 10, тем щедрее покупатель
  const paymentTable = [15, 25, 40, 55, 70, 90, 110, 135, 160, 190, 230];
  const payment = paymentTable[score];

  // Живая реакция покупателя в аниме-облачке
  let feedback = '';
  if (score === 10) {
    feedback = 'Вау!! 10 из 10!! Это абсолютно идеальная куколка, прямо как я мечтала! Держи максимальную оплату и чаевые!';
  } else if (score >= 8) {
    feedback = `Ой, какая прелесть! ${score} из 10! Почти стопроцентное попадание, мне очень нравится!`;
  } else if (score >= 6) {
    const note = breakdown.length ? ` Правда, ${breakdown[0]}.` : '';
    feedback = `Неплохо, ставлю ${score} из 10! Симпатично вышло.${note}`;
  } else if (score >= 4) {
    const note = breakdown.length ? ` Но ${breakdown.slice(0, 2).join(' и ')}.` : '';
    feedback = `Хм... ${score} из 10. В целом мило, но я просила немного другое.${note}`;
  } else {
    const note = breakdown.length ? ` (${breakdown.slice(0, 2).join(', ')}).` : '';
    feedback = `Ой-ой, только ${score} из 10... Это совсем не то, что я хотела${note}`;
  }

  return { score, payment, feedback, breakdown };
}
