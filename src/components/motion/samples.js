/*
  Built-in illustrations for the photo slots. Each one is an original pastel drawing made from simple
  shapes (no people, no faces, no text), so every slot looks finished even without a photo.
  A real photo named after a slot (for example dream-1.jpg) always replaces its illustration.
*/
const W = 1600;
const H = 1000;

const grad = (id, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id='${id}' x1='0' y1='0' x2='${x2}' y2='${y2}'>${stops
    .map(([offset, color]) => `<stop offset='${offset}' stop-color='${color}'/>`)
    .join('')}</linearGradient>`;

const STYLE = `<style>
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-24px)}}
@keyframes drift{0%,100%{transform:translateX(0)}50%{transform:translateX(34px)}}
@keyframes glide{0%,100%{transform:translate(0,0) rotate(0deg)}50%{transform:translate(34px,-28px) rotate(-3deg)}}
@keyframes bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-16px) rotate(2deg)}}
@keyframes twinkle{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.2)}}
.floaty{animation:floaty 4.2s ease-in-out infinite}
.drift{animation:drift 10s ease-in-out infinite}
.glide{animation:glide 5.5s ease-in-out infinite}
.bob{animation:bob 3.8s ease-in-out infinite}
.tw{animation:twinkle 2.8s ease-in-out infinite}
.floaty,.glide,.bob,.tw{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

const spark = (x, y, s, color = '#fff', opacity = 0.9) =>
  `<path class='tw' style='animation-delay:${((x + y) % 9) * 0.3}s' d='M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z' fill='${color}' opacity='${opacity}'/>`;

const cloud = (x, y, s = 1, opacity = 0.85, color = '#fff') =>
  `<g transform='translate(${x} ${y}) scale(${s})' fill='${color}' opacity='${opacity}'><g class='drift' style='animation-delay:-${(x % 7) * 1.3}s'>`
  + `<circle cx='0' cy='0' r='40'/><circle cx='52' cy='-26' r='54'/><circle cx='112' cy='-6' r='44'/>`
  + `<rect x='-40' y='0' width='194' height='44' rx='22'/></g></g>`;

const confetti = (points) =>
  points.map(([x, y, rotation, color], i) =>
    `<rect class='tw' style='animation-delay:${(i % 6) * 0.35}s' x='${x}' y='${y}' width='26' height='11' rx='5' fill='${color}' transform='rotate(${rotation} ${x + 13} ${y + 5})'/>`).join('');

const rainbow = (cx, cy, r) =>
  ['#ff9ec0', '#ffd18a', '#8fdcd5', '#c9b3f5'].map((color, i) => {
    const radius = r - i * 34;
    return `<path d='M${cx - radius} ${cy}A${radius} ${radius} 0 0 1 ${cx + radius} ${cy}' fill='none' stroke='${color}' stroke-width='30' opacity='.8'/>`;
  }).join('');

const sparkles = (points, color = '#fff') =>
  points.map(([x, y, s, o]) => spark(x, y, s, color, o ?? 0.9)).join('');

const flower = (cx, cy, r, petal, center = '#ffd18a') => {
  let petals = '';
  for (let i = 0; i < 6; i += 1) {
    const angle = (i * Math.PI) / 3;
    petals += `<circle cx='${(cx + Math.cos(angle) * r).toFixed(1)}' cy='${(cy + Math.sin(angle) * r).toFixed(1)}' r='${(r * 0.78).toFixed(1)}' fill='${petal}'/>`;
  }
  return `${petals}<circle cx='${cx}' cy='${cy}' r='${(r * 0.62).toFixed(1)}' fill='${center}'/>`;
};

const book = (x, y, w, h, color, stripe) =>
  `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='16' fill='${color}'/>`
  + `<rect x='${x + w * 0.78}' y='${y + 12}' width='${w * 0.2}' height='${h - 24}' rx='8' fill='#fff8f3' opacity='.92'/>`
  + `<rect x='${x + 40}' y='${y + h * 0.32}' width='${w * 0.3}' height='${h * 0.16}' rx='8' fill='${stripe}'/>`;

const SCENES = {
  /* Behind the title: a dreamy night sky with glowing orbs */
  hero: {
    sky: [[0, '#2a1448'], [0.55, '#55286b'], [1, '#a8467e']],
    draw: () => `<defs><radialGradient id='orb' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='#ffd1e0' stop-opacity='.55'/><stop offset='1' stop-color='#ffd1e0' stop-opacity='0'/></radialGradient></defs>`
      + `<circle cx='300' cy='260' r='280' fill='url(#orb)'/><circle cx='1260' cy='200' r='340' fill='url(#orb)'/><circle cx='900' cy='780' r='400' fill='url(#orb)'/>`
      + cloud(160, 700, 1.6, 0.14, '#ffd1e0') + cloud(1050, 560, 1.9, 0.12, '#ffd1e0') + cloud(560, 430, 1.2, 0.1, '#ffd1e0')
      + sparkles([[200, 140, 18], [520, 90, 12], [760, 210, 20], [1000, 110, 14], [1380, 360, 18], [1500, 120, 12], [120, 480, 14], [1180, 640, 16], [640, 620, 12], [1420, 780, 14], [380, 820, 16]], '#ffe3ec'),
  },

  /* A graduation cap floating above a stack of books */
  'dream-1': {
    sky: [[0, '#cdb8f2'], [0.6, '#e9a8d0'], [1, '#ffe0cf']],
    draw: () => cloud(180, 780, 1.5, 0.75) + cloud(1180, 220, 1.2, 0.7)
      + `<ellipse cx='800' cy='880' rx='400' ry='34' fill='#8a5cc0' opacity='.18'/>`
      + book(500, 740, 620, 110, '#8a5cc0', '#ffd18a') + book(540, 640, 560, 100, '#e0568a', '#fff8f3') + book(520, 545, 500, 95, '#ffb38a', '#8a5cc0')
      + `<g class='floaty'><path d='M665 350L665 430Q770 490 875 430L875 350Q770 400 665 350Z' fill='#55286b'/>`
      + `<polygon points='770,240 990,320 770,400 550,320' fill='#3a1f47'/>`
      + `<circle cx='770' cy='320' r='13' fill='#ffd18a'/><line x1='770' y1='320' x2='950' y2='332' stroke='#ffd18a' stroke-width='7' stroke-linecap='round'/>`
      + `<line x1='950' y1='332' x2='950' y2='430' stroke='#ffd18a' stroke-width='8' stroke-linecap='round'/><rect x='937' y='430' width='26' height='54' rx='10' fill='#ffd18a'/></g>`
      + sparkles([[420, 300, 24], [1130, 420, 20], [340, 560, 14], [1250, 640, 16], [880, 170, 16], [650, 150, 12]])
      + confetti([[420, 420, 20, '#ff7fae'], [1090, 300, -25, '#ffd18a'], [380, 680, 35, '#8fdcd5'], [1180, 560, -15, '#fff8f3'], [980, 200, 40, '#ff9ec0'], [560, 190, -30, '#ffd18a']]),
  },

  /* A paper plane trailing a dotted line over the clouds */
  'dream-2': {
    sky: [[0, '#a9c4ff'], [0.55, '#d6b8ff'], [1, '#ffd9e6']],
    draw: () => `<circle cx='1260' cy='260' r='110' fill='#fff0c9' opacity='.9'/><circle cx='1260' cy='260' r='170' fill='#fff0c9' opacity='.25'/>`
      + rainbow(1000, 940, 440) + cloud(140, 820, 1.8, 0.85) + cloud(980, 860, 2, 0.8) + cloud(560, 190, 1.1, 0.7)
      + `<path d='M170 840C320 780 200 640 380 600' fill='none' stroke='#fff' stroke-width='8' stroke-linecap='round' stroke-dasharray='2 24'/>`
      + `<g class='glide'><polygon points='1130,320 360,600 700,640' fill='#fff8f3'/><polygon points='1130,320 700,640 810,800' fill='#ffd1e0'/><polygon points='1130,320 700,640 770,545' fill='#e6dcff'/></g>`
      + sparkles([[420, 300, 22], [1060, 520, 18], [300, 440, 14], [1380, 540, 16], [800, 140, 14]]),
  },

  /* A globe with an orbit ring and a location pin */
  'dream-3': {
    sky: [[0, '#ff9ec0'], [0.55, '#ffbd9a'], [1, '#ffe6c0']],
    draw: () => `<defs>${grad('globe', [[0, '#d8f6f3'], [1, '#7fd2cb']], 0.6, 1)}<clipPath id='gc'><circle cx='800' cy='520' r='250'/></clipPath></defs>`
      + cloud(160, 300, 1.2, 0.7) + cloud(1260, 780, 1.5, 0.7)
      + `<circle cx='800' cy='520' r='250' fill='url(#globe)'/>`
      + `<g clip-path='url(#gc)'><path d='M630 430q60-76 150-44q54 52-10 94q-84 42-140-50z' fill='#ffd18a'/><path d='M850 560q86-54 138 12q22 84-62 104q-76-20-76-116z' fill='#ffb38a'/><path d='M690 650q52-22 84 32q-10 54-62 44z' fill='#ffd18a'/>`
      + `<ellipse cx='800' cy='520' rx='110' ry='250' fill='none' stroke='#fff' stroke-opacity='.5' stroke-width='5'/><ellipse cx='800' cy='520' rx='250' ry='80' fill='none' stroke='#fff' stroke-opacity='.5' stroke-width='5'/></g>`
      + `<ellipse cx='800' cy='540' rx='430' ry='110' transform='rotate(-16 800 540)' fill='none' stroke='#fff8f3' stroke-width='7' stroke-linecap='round' stroke-dasharray='3 20'/>`
      + `<g class='floaty'><circle cx='940' cy='300' r='36' fill='#e0568a'/><polygon points='908,322 972,322 940,390' fill='#e0568a'/><circle cx='940' cy='300' r='13' fill='#fff8f3'/></g>`
      + sparkles([[440, 700, 20], [1180, 420, 22], [620, 200, 16], [1330, 220, 14], [1100, 800, 14]], '#fff8f3')
      + confetti([[420, 420, 25, '#ffd18a'], [1220, 640, -20, '#fff8f3'], [1160, 250, 30, '#8fdcd5'], [560, 760, -35, '#e0568a']]),
  },

  /* A market stall with a striped awning and string lights */
  'business-1': {
    sky: [[0, '#ff9ec0'], [0.55, '#ffbd9a'], [1, '#ffe6c0']],
    draw: () => {
      let awning = '';
      for (let i = 0; i < 8; i += 1) {
        const c = i % 2 ? '#fff8f3' : '#ff7fae';
        awning += `<rect x='${400 + i * 100}' y='270' width='100' height='120' fill='${c}'/><circle cx='${450 + i * 100}' cy='390' r='50' fill='${c}'/>`;
      }
      let lights = '';
      for (let i = 0; i < 8; i += 1) lights += `<circle cx='${470 + i * 94}' cy='${470 + (i % 2) * 16}' r='11' fill='#ffd18a'/><circle cx='${470 + i * 94}' cy='${470 + (i % 2) * 16}' r='24' fill='#ffd18a' opacity='.25'/>`;
      return cloud(150, 220, 1.2, 0.6) + cloud(1280, 200, 1, 0.55)
        + `<rect x='424' y='380' width='18' height='360' rx='9' fill='#b0306a'/><rect x='1158' y='380' width='18' height='360' rx='9' fill='#b0306a'/>`
        + awning + lights
        + `<rect x='380' y='650' width='840' height='180' rx='24' fill='#fff8f3'/><rect x='380' y='712' width='840' height='38' fill='#ffb99a'/><rect x='380' y='650' width='840' height='34' rx='17' fill='#e0568a'/>`
        + `<rect x='500' y='575' width='96' height='76' rx='16' fill='#ffd18a'/><rect x='508' y='556' width='80' height='24' rx='10' fill='#e0568a'/>`
        + `<rect x='640' y='590' width='84' height='60' rx='14' fill='#8fdcd5'/><rect x='648' y='572' width='68' height='22' rx='10' fill='#fff8f3'/>`
        + `<path d='M800 610h150a75 75 0 0 1-150 0z' fill='#fff8f3'/><circle cx='842' cy='606' r='22' fill='#ff7fae'/><circle cx='884' cy='598' r='24' fill='#ffd18a'/><circle cx='924' cy='608' r='20' fill='#c9b3f5'/>`
        + `<circle cx='1090' cy='620' r='44' fill='#ffd1e0'/><path d='M1046 620a44 44 0 0 1 88 0z' fill='#fff8f3'/>`
        + sparkles([[300, 480, 20], [1320, 520, 22], [800, 190, 16], [250, 800, 14]], '#fff8f3');
    },
  },

  /* A steaming cup and a bowl of fruit */
  'business-2': {
    sky: [[0, '#ffd9a0'], [0.6, '#ffe3cf'], [1, '#fff3d6']],
    draw: () => cloud(200, 260, 1.2, 0.7) + cloud(1230, 780, 1.4, 0.65)
      + `<ellipse cx='740' cy='790' rx='260' ry='34' fill='#b0306a' opacity='.16'/><ellipse cx='1110' cy='790' rx='190' ry='26' fill='#b0306a' opacity='.16'/>`
      + `<circle cx='848' cy='590' r='46' fill='none' stroke='#fff8f3' stroke-width='24'/>`
      + `<path d='M610 500h220v110a110 110 0 0 1-220 0z' fill='#fff8f3'/><rect x='610' y='500' width='220' height='34' rx='17' fill='#ff9ec0'/><rect x='650' y='590' width='140' height='20' rx='10' fill='#ffd1e0'/>`
      + `<path d='M650 440q-30-50 0-100M720 450q-30-60 0-120M790 440q-30-50 0-100' fill='none' stroke='#fff' stroke-opacity='.85' stroke-width='12' stroke-linecap='round'/>`
      + `<path d='M920 610h280a140 140 0 0 1-280 0z' fill='#ff9ec0'/><rect x='900' y='596' width='320' height='28' rx='14' fill='#e0568a'/>`
      + `<circle cx='980' cy='566' r='42' fill='#ff6f91'/><circle cx='1060' cy='546' r='48' fill='#ffb347'/><circle cx='1140' cy='568' r='40' fill='#b58ae0'/><circle cx='1030' cy='510' r='34' fill='#8fdc9a'/><circle cx='1100' cy='504' r='30' fill='#ff6f91'/>`
      + sparkles([[380, 400, 20], [1300, 400, 22], [800, 200, 16], [520, 760, 12]], '#fff8f3'),
  },

  /* A rising bar chart with a sprout on top */
  'business-3': {
    sky: [[0, '#cdb8f2'], [0.6, '#f1b9dd'], [1, '#ffe0cf']],
    draw: () => cloud(180, 300, 1.2, 0.7) + cloud(1250, 240, 1, 0.6)
      + `<ellipse cx='800' cy='850' rx='460' ry='30' fill='#8a5cc0' opacity='.18'/>`
      + `<rect x='440' y='700' width='150' height='150' rx='20' fill='#ffd1e0'/><rect x='630' y='620' width='150' height='230' rx='20' fill='#ffb99a'/><rect x='820' y='520' width='150' height='330' rx='20' fill='#ffd18a'/><rect x='1010' y='400' width='150' height='450' rx='20' fill='#e0568a'/>`
      + `<g class='bob'><path d='M1085 400C1085 340 1080 300 1065 260' fill='none' stroke='#5fbf8a' stroke-width='14' stroke-linecap='round'/>`
      + `<path d='M1070 280c-70 10-110-30-110-80c60-6 110 20 110 80z' fill='#7ccf9e'/><path d='M1070 300c60 6 110-26 112-80c-62-4-112 26-112 80z' fill='#5fbf8a'/></g>`
      + `<path d='M430 640L630 560L820 470L1010 350' fill='none' stroke='#fff8f3' stroke-width='6' stroke-linecap='round' stroke-dasharray='2 18'/>`
      + sparkles([[360, 520, 22], [1260, 340, 22], [900, 300, 16], [560, 380, 14], [1300, 700, 14]], '#fff8f3'),
  },

  /* A wide banner: sunny waves with a floating ring */
  'fun-1': {
    sky: [[0, '#7fd6d0'], [0.5, '#a8e6e0'], [1, '#e6faf6']],
    draw: () => `<circle cx='1250' cy='240' r='120' fill='#fff0c9'/><circle cx='1250' cy='240' r='190' fill='#fff0c9' opacity='.3'/>`
      + cloud(200, 230, 1.3, 0.8) + cloud(760, 150, 0.9, 0.7)
      + `<path d='M0 560Q200 500 400 560T800 560T1200 560T1600 560V1000H0Z' fill='#6fcfc8'/>`
      + `<g class='bob'><circle cx='620' cy='640' r='170' fill='none' stroke='#ff9ec0' stroke-width='64'/><path d='M620 470a170 170 0 0 1 120 50' fill='none' stroke='#fff8f3' stroke-width='64'/><path d='M620 810a170 170 0 0 1-120-50' fill='none' stroke='#fff8f3' stroke-width='64'/></g>`
      + `<path d='M0 700Q200 640 400 700T800 700T1200 700T1600 700V1000H0Z' fill='#4fbab6' opacity='.92'/><path d='M0 820Q200 770 400 820T800 820T1200 820T1600 820V1000H0Z' fill='#3aa6a6'/>`
      + `<circle cx='1030' cy='760' r='16' fill='#fff' opacity='.7'/><circle cx='1080' cy='720' r='10' fill='#fff' opacity='.7'/><circle cx='1130' cy='770' r='13' fill='#fff' opacity='.6'/>`
      + sparkles([[860, 620, 18], [1380, 620, 16], [300, 420, 16], [1000, 400, 12]], '#fff'),
  },

  /* A kite with a ribbon tail over soft hills */
  'fun-2': {
    sky: [[0, '#ffb38a'], [0.5, '#ffd1e0'], [1, '#e1ecff']],
    draw: () => `<circle cx='300' cy='700' r='110' fill='#fff0c9' opacity='.85'/>`
      + cloud(1180, 250, 1.4, 0.8) + cloud(260, 260, 1, 0.65)
      + `<path d='M0 820Q300 740 620 810T1200 790T1600 800V1000H0Z' fill='#c9b3f5'/><path d='M0 890Q400 830 800 890T1600 870V1000H0Z' fill='#ffb3cf'/>`
      + `<path d='M800 650C760 760 860 780 800 880' fill='none' stroke='#fff8f3' stroke-width='5'/>`
      + `<path d='M800 650C720 700 700 760 740 800S880 760 840 700' fill='none' stroke='#fff8f3' stroke-width='6' stroke-dasharray='2 14' stroke-linecap='round'/>`
      + `<g class='glide'><polygon points='800,230 800,430 650,430' fill='#ff7fae'/><polygon points='800,230 950,430 800,430' fill='#ffd18a'/><polygon points='650,430 800,430 800,650' fill='#8fdcd5'/><polygon points='800,430 950,430 800,650' fill='#b58ae0'/></g>`
      + `<circle cx='740' cy='740' r='18' fill='#e0568a'/><circle cx='860' cy='770' r='18' fill='#ffd18a'/><circle cx='790' cy='830' r='16' fill='#8fdcd5'/>`
      + sparkles([[460, 360, 20], [1180, 540, 22], [560, 160, 14], [1360, 400, 14]], '#fff8f3'),
  },

  /* Flowers in a vase */
  'fun-3': {
    sky: [[0, '#ffd1e0'], [0.6, '#ffe3cf'], [1, '#fff3d6']],
    draw: () => cloud(180, 260, 1.2, 0.7) + cloud(1250, 740, 1.3, 0.6)
      + `<ellipse cx='800' cy='880' rx='250' ry='26' fill='#b0306a' opacity='.16'/>`
      + `<path d='M800 560V470M720 580L640 400M880 580L970 410' stroke='#5fbf8a' stroke-width='14' stroke-linecap='round' fill='none'/>`
      + `<path d='M770 640c-70-20-100-70-90-110c70 0 110 40 90 110z' fill='#7ccf9e'/><path d='M830 650c70-20 100-70 90-110c-70 0-110 40-90 110z' fill='#7ccf9e'/>`
      + flower(800, 420, 52, '#ff7fae') + flower(640, 360, 44, '#fff8f3', '#ffb347') + flower(970, 370, 46, '#c9b3f5', '#fff0c9')
      + `<path d='M690 600h220l-24 250q-2 28-34 28h-104q-32 0-34-28z' fill='#fff8f3'/><path d='M702 680h196l-8 70H710z' fill='#ffb3cf'/><rect x='680' y='588' width='240' height='30' rx='15' fill='#ffd18a'/>`
      + sparkles([[420, 460, 22], [1180, 500, 20], [520, 200, 14], [1100, 200, 16], [300, 700, 14]], '#fff8f3'),
  },

  /* A sunrise over layered hills with a winding path */
  'next-1': {
    sky: [[0, '#ffb99a'], [0.55, '#ffd2a8'], [1, '#fff3d6']],
    draw: () => `<g class='floaty'><circle cx='800' cy='650' r='330' fill='#fff0c9' opacity='.45'/><circle cx='800' cy='650' r='240' fill='#ffe4a8' opacity='.7'/><circle cx='800' cy='650' r='170' fill='#ffd18a'/></g>`
      + cloud(200, 330, 1.3, 0.8) + cloud(1220, 270, 1.5, 0.8)
      + `<path d='M0 720Q300 640 600 710T1200 690T1600 720V1000H0Z' fill='#ff9ec0' opacity='.9'/><path d='M0 800Q400 720 800 800T1600 780V1000H0Z' fill='#c9b3f5'/><path d='M0 890Q400 830 800 890T1600 870V1000H0Z' fill='#8f6fc0'/>`
      + `<path d='M800 1000C700 940 940 920 820 860S760 800 800 770' fill='none' stroke='#fff8f3' stroke-width='10' stroke-linecap='round' stroke-dasharray='2 24'/>`
      + sparkles([[360, 520, 22], [1260, 500, 22], [560, 240, 14], [1060, 200, 14], [800, 400, 18]], '#fff8f3'),
  },
};

const FALLBACK = {
  sky: [[0, '#cdb8f2'], [0.6, '#f1b9dd'], [1, '#ffe0cf']],
  draw: () => cloud(300, 700, 1.6, 0.8) + cloud(1100, 400, 1.2, 0.7) + sparkles([[500, 300, 22], [900, 250, 16], [1200, 600, 20], [400, 500, 14]], '#fff8f3'),
};

export function sampleFor(slot) {
  const scene = SCENES[slot] || FALLBACK;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='xMidYMid slice'>`
    + `${STYLE}<defs>${grad('sky', scene.sky, 0.25, 1)}</defs><rect width='${W}' height='${H}' fill='url(#sky)'/>${scene.draw()}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
