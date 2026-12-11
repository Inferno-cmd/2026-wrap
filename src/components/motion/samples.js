/*
  Placeholder art for photo slots that do not have a photo yet. Each one is labelled with the
  file name to use, so you know exactly what to add. Real photos in src/assets/photos always win.
*/

const THEMES = {
  hero: { top: '#2a1448', mid: '#a8467e', bot: '#ffb38a', accent: '#ffd9e6' },
  dream: { top: '#cdb8f2', mid: '#e9a8d0', bot: '#ffe0cf', accent: '#fff3f8' },
  business: { top: '#ff9ec0', mid: '#ffbd9a', bot: '#ffe6c0', accent: '#fff8ee' },
  fun: { top: '#7fd6d0', mid: '#a8e6e0', bot: '#e6faf6', accent: '#ffffff' },
  next: { top: '#ffb38a', mid: '#ffcf9e', bot: '#fff0cc', accent: '#ffffff' },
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
    <path d='M0 1000V720Q300 ${560 + k * 30} 640 700T1280 660T1600 700V1000Z' fill='#7a2f6a' opacity='.22'/>
    <path d='M0 1000V820Q400 ${700 - k * 20} 820 800T1600 780V1000Z' fill='#7a2f6a' opacity='.34'/>
    <text x='800' y='940' text-anchor='middle' font-family='sans-serif' font-size='40' fill='#fff' opacity='.8' letter-spacing='4'>ADD PHOTO: ${slot}.jpg</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
