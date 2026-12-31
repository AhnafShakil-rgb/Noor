import type { Quote } from './types';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export async function makeQuoteImage(q: Quote): Promise<string | null> {
  if (typeof document === 'undefined') return null;
  try { await document.fonts?.ready; } catch { /* ignore */ }
  const W = 1080, H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(160, 180, 40, 540, 675, 1200);
  grad.addColorStop(0, '#125c46');
  grad.addColorStop(0.55, '#0b3b2e');
  grad.addColorStop(1, '#06231c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle Islamic geometric lattice
  ctx.strokeStyle = 'rgba(229,200,138,0.10)';
  ctx.lineWidth = 1.5;
  for (let x = -80; x < W + 80; x += 90) {
    for (let y = -80; y < H + 80; y += 90) {
      ctx.beginPath();
      ctx.moveTo(x + 45, y); ctx.lineTo(x + 90, y + 45);
      ctx.lineTo(x + 45, y + 90); ctx.lineTo(x, y + 45); ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(229,200,138,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.strokeRect(62, 62, W - 124, H - 124);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e5c88a';
  ctx.font = '600 28px Inter, system-ui, sans-serif';
  ctx.fillText('نور القرآن  ·  NOOR AL-QURAN', W / 2, 155);

  // Arabic verse
  ctx.direction = 'rtl';
  ctx.fillStyle = '#ffffff';
  const arSize = q.arabic.length > 180 ? 46 : q.arabic.length > 110 ? 54 : 62;
  ctx.font = `${arSize}px "Amiri Quran", "Amiri", serif`;
  const arLines = wrap(ctx, q.arabic, W - 210);
  let y = 300;
  for (const line of arLines) { ctx.fillText(line, W / 2, y); y += arSize * 1.9; }

  ctx.direction = 'ltr';
  ctx.strokeStyle = 'rgba(229,200,138,0.5)';
  ctx.beginPath(); ctx.moveTo(W / 2 - 70, y + 10); ctx.lineTo(W / 2 + 70, y + 10); ctx.stroke();

  y += 80;
  ctx.fillStyle = '#f3f7f4';
  ctx.font = '400 34px Inter, system-ui, sans-serif';
  for (const line of wrap(ctx, q.translationEn, W - 220)) { ctx.fillText(line, W / 2, y); y += 52; }

  y += 45;
  ctx.fillStyle = '#c9dbd1';
  ctx.font = '400 30px "Noto Sans Bengali", Inter, sans-serif';
  for (const line of wrap(ctx, q.translationBn, W - 220)) { ctx.fillText(line, W / 2, y); y += 48; }

  ctx.fillStyle = '#e5c88a';
  ctx.font = '600 32px Inter, system-ui, sans-serif';
  ctx.fillText(`Qur'an ${q.surah}:${q.ayah}  ·  ${q.surahNameEn}`, W / 2, H - 125);

  return canvas.toDataURL('image/png');
}
