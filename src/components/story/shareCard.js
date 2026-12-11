/*
  Draws a story card onto a 1080 x 1920 canvas (Instagram story size) and downloads it as a PNG.
  No libraries: it paints the gradient, sparkles and text itself.
*/
const THEMES = {
  night: ['#2a1448', '#55286b', '#a8467e', '#fff8f3'],
  rose: ['#ffd1e0', '#ff9ec0', '#ffb38a', '#3a1f47'],
  peach: ['#ffe3cf', '#ffb99a', '#ff9ec0', '#3a1f47'],
  sun: ['#fff0c9', '#ffd18a', '#ff9ec0', '#3a1f47'],
  lilac: ['#eadfff', '#c9b3f5', '#f5b3d9', '#3a1f47'],
  aqua: ['#d6f6f2', '#8fdcd5', '#b8c8ff', '#3a1f47'],
  sky: ['#e1ecff', '#a9c4ff', '#d6b8ff', '#3a1f47'],
};

const W = 1080;
const H = 1920;
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

function wrap(ctx, text, maxWidth) {
  const lines = [];
  text.split('\n').forEach((paragraph) => {
    let line = '';
    paragraph.split(/\s+/).filter(Boolean).forEach((word) => {
      const attempt = line ? `${line} ${word}` : word;
      if (ctx.measureText(attempt).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = attempt;
      }
    });
    if (line) lines.push(line);
  });
  return lines;
}

function bigTextOf(card) {
  if (card.kind === 'words') return card.words.join('\n');
  if (card.kind === 'count') return `${card.from} → ${card.to}`;
  return card.big || '';
}

export async function saveCardImage(card) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  try {
    await Promise.all([
      document.fonts.load('600 120px Fraunces'),
      document.fonts.load('italic 400 52px Fraunces'),
      document.fonts.load('700 64px "Dancing Script"'),
      document.fonts.load('500 40px "DM Sans"'),
    ]);
  } catch {
    // The system fallback fonts below are used instead.
  }

  const [c1, c2, c3, ink] = THEMES[card.theme] || THEMES.rose;
  const sky = ctx.createLinearGradient(0, 0, W * 0.45, H);
  sky.addColorStop(0, c1);
  sky.addColorStop(0.6, c2);
  sky.addColorStop(1, c3);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.85, 160, 0, W * 0.85, 160, 620);
  glow.addColorStop(0, 'rgba(255,255,255,.5)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 22; i += 1) {
    ctx.beginPath();
    ctx.arc((i * 397) % W, (i * 613) % H, 3 + (i % 4) * 1.6, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${0.35 + (i % 3) * 0.15})`;
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = ink;
  let y = 330;

  if (card.kicker) {
    ctx.font = '700 70px "Dancing Script", "Brush Script MT", cursive';
    ctx.fillText(`✦ ${card.kicker}`, W / 2, y);
  }

  if (card.emoji) {
    ctx.font = `200px ${EMOJI_FONT}`;
    ctx.fillText(card.emoji, W / 2, 640);
  }

  const big = bigTextOf(card);
  let size = 170;
  let lines = [];
  for (; size >= 84; size -= 8) {
    ctx.font = `600 ${size}px Fraunces, Georgia, serif`;
    lines = wrap(ctx, big, 900);
    if (lines.length <= 3 && lines.every((line) => ctx.measureText(line).width <= 900)) break;
  }
  ctx.fillStyle = ink;
  y = card.emoji ? 880 : 760;
  lines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += size * 1.08;
  });

  if (card.text) {
    ctx.font = 'italic 400 56px Fraunces, Georgia, serif';
    y += 50;
    wrap(ctx, card.text, 820).forEach((line) => {
      ctx.fillText(line, W / 2, y);
      y += 78;
    });
  }

  ctx.font = '700 64px "Dancing Script", "Brush Script MT", cursive';
  ctx.fillText('The Year Nobody Saw', W / 2, H - 170);
  ctx.globalAlpha = 0.7;
  ctx.font = '500 36px "DM Sans", system-ui, sans-serif';
  ctx.fillText(window.location.host, W / 2, H - 110);
  ctx.globalAlpha = 1;

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not create the image');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `the-year-nobody-saw-${card.id}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}
