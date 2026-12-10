/*
  Placeholder art for photo slots that do not have a photo yet. Each one is labelled with the
  file name to use, so you know exactly what to add. Real photos in src/assets/photos always win.
*/

const THEMES = {
  hero: { top: '#0b1030', mid: '#2a2358', bot: '#f2b35a', accent: '#f7d08f' },
  dream: { top: '#1c2354', mid: '#5a4a8a', bot: '#f6c47a', accent: '#fbe3b0' },
  business: { top: '#8a3f5c', mid: '#e0794f', bot: '#f6c47a', accent: '#fff1d0' },
  fun: { top: '#0f5a73', mid: '#1fa3b5', bot: '#bfeee9', accent: '#ffffff' },
  next: { top: '#f19a5c', mid: '#f6c47a', bot: '#fbe3b0', accent: '#ffffff' },
};

export function sampleFor(slot) {
  const [group, num = '1'] = slot.split('-');
  const theme = THEMES[group] || THEMES.hero;
  const k = Number(num) || 1;
  const stars = group === 'hero'
    ? Array.from({ length: 28 }, (_, i) => `<circle cx='${(i * 331) % 1600}' cy='${(i * 173) % 520}' r='${1 + (i % 3)}' fill='#fff' opacity='.7'/>`).join('')
    : '';

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 1000' preserveAspectRatio='xMidYMid slice'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0' stop-color='${theme.top}'/><stop offset='.6' stop-color='${theme.mid}'/><stop offset='1' stop-color='${theme.bot}'/>
    </linearGradient></defs>
    <rect width='1600' height='1000' fill='url(#g)'/>
    ${stars}
    ${group === 'hero' ? `<ellipse cx='1000' cy='760' rx='620' ry='170' fill='${theme.accent}' opacity='.22'/>` : `<circle cx='${380 + k * 330}' cy='${540 - k * 40}' r='${110 + k * 12}' fill='${theme.accent}' opacity='.92'/>`}
    <path d='M0 1000V720Q300 ${560 + k * 30} 640 700T1280 660T1600 700V1000Z' fill='#000' opacity='.28'/>
    <path d='M0 1000V820Q400 ${700 - k * 20} 820 800T1600 780V1000Z' fill='#000' opacity='.4'/>
    <text x='800' y='940' text-anchor='middle' font-family='sans-serif' font-size='40' fill='#fff' opacity='.7' letter-spacing='4'>ADD PHOTO: ${slot}.jpg</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
