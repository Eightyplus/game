// ---------------------------------------------------------------------------
// Story data: every scene is a hand-drawn inline SVG (1280x720 reference
// frame) plus a list of hotspots. Hotspot coordinates are given in that same
// 1280x720 px space; game.js converts them to percentages at render time.
// ---------------------------------------------------------------------------

function rand(min, max) { return Math.random() * (max - min) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function starField(count, opts = {}) {
  const maxY = opts.maxY ?? 720;
  const minR = opts.minR ?? 0.5;
  const maxR = opts.maxR ?? 2.2;
  let s = '';
  for (let i = 0; i < count; i++) {
    const cx = rand(0, 1280).toFixed(1);
    const cy = rand(0, maxY).toFixed(1);
    const r = rand(minR, maxR).toFixed(2);
    const dur = rand(2, 5).toFixed(2);
    const delay = rand(0, 5).toFixed(2);
    const op = rand(0.3, 1).toFixed(2);
    s += `<circle class="twinkle" cx="${cx}" cy="${cy}" r="${r}" fill="#fff" style="animation-duration:${dur}s;animation-delay:${delay}s" opacity="${op}"/>`;
  }
  return s;
}

function motes(count, color = '#fff8dc', area = { x: 0, y: 0, w: 1280, h: 720 }) {
  let s = '';
  for (let i = 0; i < count; i++) {
    const cx = rand(area.x, area.x + area.w).toFixed(1);
    const cy = rand(area.y, area.y + area.h).toFixed(1);
    const r = rand(1.2, 3.4).toFixed(2);
    const dur = rand(4, 9).toFixed(2);
    const delay = rand(0, 6).toFixed(2);
    s += `<circle class="float" cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${rand(0.25, 0.7).toFixed(2)}" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
  }
  return s;
}

// ---------------------------------------------------------------------------

const SCENES = {

  livingRoom: {
    title: 'The Living Room',
    entryTexts: [
      'Milo has turned the living room upside down. His toys were right here this morning — now not a single one is in sight.',
      'Still no toys. The rug looks a little... crooked. Hadn’t he already checked under there?',
      'Back in the living room again. Somehow it feels bigger than before.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5b4a6b"/>
            <stop offset="100%" stop-color="#3c3150"/>
          </linearGradient>
          <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#a9764a"/>
            <stop offset="100%" stop-color="#7c5334"/>
          </linearGradient>
          <radialGradient id="sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff6d0" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#fff6d0" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1280" height="460" fill="url(#wall)"/>
        <rect y="460" width="1280" height="260" fill="url(#floor)"/>
        <rect y="452" width="1280" height="14" fill="#2c2438"/>
        <!-- window -->
        <rect x="860" y="80" width="300" height="240" rx="8" fill="#bfe3ff"/>
        <circle cx="1010" cy="170" r="140" fill="url(#sun)"/>
        <circle cx="1010" cy="170" r="46" fill="#ffe9a8"/>
        <rect x="860" y="80" width="300" height="240" rx="8" fill="none" stroke="#2c2438" stroke-width="10"/>
        <line x1="1010" y1="80" x2="1010" y2="320" stroke="#2c2438" stroke-width="8"/>
        <line x1="860" y1="200" x2="1160" y2="200" stroke="#2c2438" stroke-width="8"/>
        <!-- rug -->
        <ellipse cx="430" cy="600" rx="270" ry="70" fill="#a13c4f"/>
        <ellipse cx="430" cy="600" rx="220" ry="52" fill="none" stroke="#e8c86b" stroke-width="6"/>
        <ellipse cx="430" cy="600" rx="150" ry="32" fill="none" stroke="#e8c86b" stroke-width="4"/>
        <!-- glowing crack under rug corner (portal hint) -->
        <g class="flicker">
          <ellipse cx="235" cy="632" rx="26" ry="8" fill="#8affe0" opacity="0.85"/>
          <ellipse cx="235" cy="632" rx="12" ry="4" fill="#e8fffa"/>
        </g>
        <!-- couch -->
        <rect x="60" y="330" width="330" height="150" rx="26" fill="#33506b"/>
        <rect x="60" y="300" width="330" height="70" rx="24" fill="#3c5c7a"/>
        <rect x="80" y="320" width="130" height="60" rx="18" fill="#4a6c8c"/>
        <rect x="220" y="320" width="130" height="60" rx="18" fill="#4a6c8c"/>
        <rect x="60" y="470" width="330" height="26" rx="8" fill="#22344a"/>
        <!-- toybox -->
        <g>
          <rect x="600" y="500" width="220" height="130" rx="10" fill="#7a3b3b"/>
          <rect x="590" y="470" width="240" height="40" rx="10" fill="#9a4c4c"/>
          <rect x="600" y="500" width="220" height="18" fill="#5c2b2b"/>
          <text x="710" y="565" font-family="system-ui" font-size="22" fill="#f0d9b5" text-anchor="middle" opacity="0.7">empty...</text>
        </g>
        <!-- floor lamp -->
        <line x1="1150" y1="180" x2="1150" y2="600" stroke="#2c2438" stroke-width="8"/>
        <ellipse cx="1150" cy="170" rx="60" ry="34" fill="#ffe9a8"/>
        <ellipse cx="1150" cy="600" rx="50" ry="10" fill="#2c2438"/>
        ${motes(18, '#ffe9c8', { x: 700, y: 100, w: 400, h: 300 })}
      </svg>`;
    },
    hotspots: [
      {
        id: 'toybox', x: 590, y: 470, w: 240, h: 160, tip: 'Check the toybox',
        type: 'flavor',
        texts: [
          'Milo flips the toybox lid open. Nothing but dust bunnies and an old sock.',
          'He checks again, just in case a toy magically appeared. It didn’t.',
          'Definitely, absolutely empty. Weird.'
        ]
      },
      {
        id: 'couch', x: 60, y: 300, w: 330, h: 196, tip: 'Look under the couch',
        type: 'flavor',
        texts: [
          'He gets down and peers under the couch cushions. Just crumbs and a pencil.',
          'Still nothing under there but dust and shadows.'
        ]
      },
      {
        id: 'crack', x: 195, y: 610, w: 90, h: 50, tip: 'Peer at the strange glow',
        type: 'travel', dest: 'microWorld',
        arriveText: 'Milo kneels down to look closer at the glow under the rug’s corner. It grows brighter... and brighter... until the whole room dissolves into light.'
      }
    ]
  },

  microWorld: {
    title: 'The Micro World',
    entryTexts: [
      'Suddenly the living room floor looks like a canyon. Towering carpet fibers sway overhead like a forest, and something enormous is crawling nearby.',
      'Shrunk down again. The dust bunnies look like tumbleweeds from here.',
      'The giant fibers still tower overhead, but Milo is getting used to being tiny.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mbg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e9d9a8"/>
            <stop offset="100%" stop-color="#c8ab6e"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#mbg)"/>
        ${motes(30, '#fffbe0')}
        <!-- giant carpet fibers -->
        ${[120, 260, 980, 1120, 1200].map((x, i) => `
          <path d="M${x} 720 C ${x - 20} 500 ${x + 30} 380 ${x - 10} 180" stroke="#d9c37c" stroke-width="${26 - i}" fill="none" stroke-linecap="round"/>
        `).join('')}
        <!-- sunbeam -->
        <polygon points="700,0 900,0 640,720 460,720" fill="#fff6d0" opacity="0.35"/>
        <!-- dust mite creature -->
        <g class="float" style="animation-duration:5s">
          <ellipse cx="860" cy="520" rx="70" ry="46" fill="#c98b5e"/>
          <circle cx="900" cy="490" r="8" fill="#3a2312"/>
          <circle cx="880" cy="485" r="8" fill="#3a2312"/>
          <line x1="820" y1="540" x2="780" y2="580" stroke="#c98b5e" stroke-width="10" stroke-linecap="round"/>
          <line x1="850" y1="560" x2="830" y2="610" stroke="#c98b5e" stroke-width="10" stroke-linecap="round"/>
          <line x1="900" y1="560" x2="920" y2="610" stroke="#c98b5e" stroke-width="10" stroke-linecap="round"/>
          <line x1="920" y1="540" x2="960" y2="580" stroke="#c98b5e" stroke-width="10" stroke-linecap="round"/>
        </g>
        <!-- pollen grain -->
        <g class="float" style="animation-duration:7s">
          <circle cx="360" cy="240" r="30" fill="#e8c34a"/>
          <circle cx="360" cy="240" r="30" fill="none" stroke="#b98e1f" stroke-width="4" stroke-dasharray="6 6"/>
        </g>
        <!-- gap leading to sewer (a floorboard crack, deep and dark) -->
        <g>
          <ellipse cx="620" cy="660" rx="120" ry="34" fill="#241a10"/>
          <ellipse cx="620" cy="660" rx="120" ry="34" fill="none" stroke="#4b3a22" stroke-width="6"/>
          <ellipse cx="620" cy="660" rx="60" ry="16" fill="#0c0806"/>
        </g>
        <!-- beam of light back up -->
        <g class="flicker">
          <polygon points="120,60 200,60 190,220 130,220" fill="#fff9dd" opacity="0.75"/>
        </g>
      </svg>`;
    },
    hotspots: [
      {
        id: 'mite', x: 780, y: 470, w: 220, h: 160, tip: 'Approach the dust mite',
        type: 'flavor',
        texts: [
          'The dust mite waves its many legs. It seems friendly, in a deeply unsettling way.',
          'It just stares back. Milo decides not to make eye contact again.'
        ]
      },
      {
        id: 'pollen', x: 320, y: 200, w: 90, h: 90, tip: 'Poke the pollen grain',
        type: 'flavor',
        texts: [
          'The pollen grain bounces away like a fuzzy little planet.',
          'It bobs gently in the sunbeam, unbothered.'
        ]
      },
      {
        id: 'lightbeam', x: 110, y: 50, w: 100, h: 190, tip: 'Climb back toward the light',
        type: 'travel', dest: 'livingRoom',
        arriveText: 'Milo scrambles up the beam of light, growing bigger and bigger until he tumbles back onto the living room rug.'
      },
      {
        id: 'crevice', x: 500, y: 630, w: 240, h: 70, tip: 'Slip into the dark crevice',
        type: 'travel', dest: 'sewer',
        arriveText: 'The crevice swallows him whole. Milo tumbles down through the floorboards, down, down, down — and lands with a splash.'
      }
    ]
  },

  sewer: {
    title: 'The Sewer',
    entryTexts: [
      'A vast brick tunnel stretches into darkness. Water trickles somewhere far off, and green light flickers off wet stone.',
      'Back in the tunnel again — it echoes differently this time, like something is listening.',
      'The sewer feels almost familiar now, murky green glow and all.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sewerbg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f1a16"/>
            <stop offset="100%" stop-color="#040806"/>
          </linearGradient>
          <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#7fffbf" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#7fffbf" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#sewerbg)"/>
        <!-- brick tunnel arch -->
        <path d="M0,720 L0,260 Q640,20 1280,260 L1280,720 Z" fill="none" stroke="#2a2f2c" stroke-width="26"/>
        ${Array.from({length: 8}).map((_, i) => `<path d="M${i * 170},720 Q${i * 170 + 80},260 ${i * 170 + 160},720" stroke="#22271f" stroke-width="4" fill="none" opacity="0.5"/>`).join('')}
        <!-- water channel -->
        <rect x="0" y="560" width="1280" height="160" fill="#0c2b28"/>
        <rect x="0" y="560" width="1280" height="14" fill="#123a34"/>
        <ellipse cx="640" cy="620" rx="640" ry="60" fill="url(#glow2)"/>
        <!-- big drain pipe forward -->
        <ellipse cx="640" cy="600" rx="130" ry="70" fill="#050b09"/>
        <ellipse cx="640" cy="600" rx="130" ry="70" fill="none" stroke="#3a4b45" stroke-width="10"/>
        <ellipse cx="640" cy="600" rx="70" ry="34" fill="#7fffbf" opacity="0.3" class="flicker"/>
        <!-- manhole light above (loop back) -->
        <g>
          <ellipse cx="1080" cy="120" rx="90" ry="40" fill="#dff5ff" opacity="0.55" class="flicker"/>
          <ellipse cx="1080" cy="120" rx="90" ry="40" fill="none" stroke="#9fd8e8" stroke-width="4"/>
        </g>
        <!-- rat silhouette -->
        <g class="float" style="animation-duration:4s">
          <ellipse cx="220" cy="640" rx="46" ry="22" fill="#1c1c1c"/>
          <circle cx="260" cy="628" r="12" fill="#1c1c1c"/>
          <path d="M180,645 Q140,660 110,640" stroke="#1c1c1c" stroke-width="4" fill="none"/>
          <circle cx="264" cy="624" r="2" fill="#ff5f5f"/>
        </g>
        ${motes(14, '#7fffbf', { x: 0, y: 300, w: 1280, h: 260 })}
      </svg>`;
    },
    hotspots: [
      {
        id: 'rat', x: 100, y: 590, w: 200, h: 110, tip: 'Watch the rat',
        type: 'flavor',
        texts: [
          'The rat freezes, sniffs the air, and scurries off into a side pipe.',
          'It’s gone now. Probably for the best.'
        ]
      },
      {
        id: 'manhole', x: 990, y: 80, w: 180, h: 100, tip: 'Climb toward the light above',
        type: 'travel', dest: 'microWorld',
        arriveText: 'Milo climbs toward the light above the pipe and squeezes back up into the towering carpet fibers.'
      },
      {
        id: 'drain', x: 510, y: 530, w: 260, h: 140, tip: 'Follow the rushing water',
        type: 'travel', dest: 'river',
        arriveText: 'The current grabs him and sweeps him down the pipe. Light floods in ahead — and suddenly he’s bursting out into open air above a rushing river.'
      }
    ]
  },

  river: {
    title: 'The River',
    entryTexts: [
      'Milo bobs along a wide, sun-dappled river. Green banks rise on either side, and the water sings over smooth stones.',
      'The river carries him along again, the same cool spray on his face.',
      'Familiar water, familiar current — but the jungle ahead still looks wild and new.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skybg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#a6d8f2"/>
            <stop offset="100%" stop-color="#e7f6ff"/>
          </linearGradient>
          <linearGradient id="riverbg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3f9ec2"/>
            <stop offset="100%" stop-color="#1f5f7d"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="380" fill="url(#skybg)"/>
        <circle cx="1080" cy="120" r="70" fill="#fff2b8"/>
        <rect y="330" width="1280" height="390" fill="url(#riverbg)"/>
        <!-- banks -->
        <path d="M0,330 Q200,290 0,250 Z" fill="#4c7f3f"/>
        <path d="M1280,330 Q1080,300 1280,240 Z" fill="#3f6e35"/>
        <!-- ripples -->
        ${Array.from({length: 6}).map((_, i) => `<path d="M${-100 + i * 260},${420 + i * 40} q120,30 240,0" stroke="#bfe9ff" stroke-width="4" fill="none" opacity="0.5" class="drift" style="animation-duration:${6 + i}s"/>`).join('')}
        <!-- fish -->
        <g class="float" style="animation-duration:3.5s">
          <ellipse cx="420" cy="520" rx="34" ry="16" fill="#ffb347"/>
          <polygon points="450,520 480,505 480,535" fill="#ffb347"/>
          <circle cx="405" cy="516" r="3" fill="#3a2000"/>
        </g>
        <!-- whirlpool back to sewer -->
        <g class="spin-slow" style="transform-origin:230px 600px">
          <circle cx="230" cy="600" r="60" fill="none" stroke="#0c3a4a" stroke-width="8" stroke-dasharray="20 12"/>
          <circle cx="230" cy="600" r="34" fill="#0a2a36"/>
        </g>
        <!-- downstream current toward jungle -->
        <g>
          <ellipse cx="1000" cy="560" rx="220" ry="70" fill="#bfe9ff" opacity="0.25"/>
        </g>
        ${motes(10, '#eaffff', { x: 0, y: 380, w: 1280, h: 200 })}
      </svg>`;
    },
    hotspots: [
      {
        id: 'fish', x: 360, y: 470, w: 160, h: 110, tip: 'Watch the fish',
        type: 'flavor',
        texts: [
          'The fish leaps clean out of the water and splashes back down.',
          'It circles once more, curious, then darts away.'
        ]
      },
      {
        id: 'whirlpool', x: 150, y: 520, w: 170, h: 170, tip: 'Get pulled into the whirlpool',
        type: 'travel', dest: 'sewer',
        arriveText: 'The whirlpool yanks him under and spits him straight back into the echoing sewer tunnel.'
      },
      {
        id: 'current', x: 850, y: 470, w: 400, h: 200, tip: 'Ride the current downstream',
        type: 'travel', dest: 'jungle',
        arriveText: 'The current speeds up, carrying Milo past the bank and straight into a wall of green — he’s in the jungle now.'
      }
    ]
  },

  jungle: {
    title: 'The Jungle',
    entryTexts: [
      'Towering trees and hanging vines swallow the light. Somewhere close, leaves rustle with unseen life.',
      'The jungle hums around him again, thick and green and alive.',
      'Back among the vines. The waterfall still roars somewhere behind him.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="junglebg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1c4a2c"/>
            <stop offset="100%" stop-color="#0d2717"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#junglebg)"/>
        <polygon points="500,0 780,0 1000,720 260,720" fill="#fff6d0" opacity="0.08"/>
        <!-- trees -->
        ${[100, 260, 1040, 1180].map((x, i) => `
          <rect x="${x}" y="200" width="${30 - i}" height="520" fill="#241a10"/>
          <ellipse cx="${x + 14}" cy="180" rx="140" ry="90" fill="#2d5a37"/>
        `).join('')}
        <!-- hanging vines -->
        ${[420, 560, 760, 900].map((x, i) => `<path d="M${x},0 Q${x + 20},260 ${x - 10},520" stroke="#3c6b3f" stroke-width="10" fill="none"/>`).join('')}
        <!-- tiger eyes in the bush -->
        <g class="flicker">
          <ellipse cx="1090" cy="470" rx="10" ry="6" fill="#ffde59"/>
          <ellipse cx="1120" cy="470" rx="10" ry="6" fill="#ffde59"/>
          <circle cx="1090" cy="470" r="3" fill="#000"/>
          <circle cx="1120" cy="470" r="3" fill="#000"/>
        </g>
        <ellipse cx="1105" cy="500" rx="120" ry="60" fill="#0a1f10" opacity="0.7"/>
        <!-- climbing vine path upward (forward to mountain) -->
        <path d="M660,720 Q640,400 700,120" stroke="#5c8a4a" stroke-width="18" fill="none" stroke-linecap="round"/>
        ${Array.from({length: 6}).map((_, i) => `<ellipse cx="${660 + (i%2===0?-18:18)}" cy="${650 - i * 100}" rx="16" ry="10" fill="#3c6b3f"/>`).join('')}
        <!-- waterfall back to river -->
        <g>
          <rect x="60" y="0" width="90" height="720" fill="#bfe9ff" opacity="0.5"/>
          <rect x="60" y="0" width="90" height="720" fill="#eaffff" opacity="0.25" class="drift" style="animation-duration:2s"/>
        </g>
        ${motes(20, '#c8ffb0', { x: 200, y: 100, w: 900, h: 500 })}
      </svg>`;
    },
    hotspots: [
      {
        id: 'tiger', x: 1000, y: 420, w: 220, h: 160, tip: 'Peer into the bushes',
        type: 'flavor',
        texts: [
          'Two golden eyes blink slowly from the shadows, then vanish. Milo steps back, heart pounding.',
          'The bush rustles once more, then goes still.'
        ]
      },
      {
        id: 'waterfall', x: 40, y: 0, w: 130, h: 720, tip: 'Slide down the waterfall',
        type: 'travel', dest: 'river',
        arriveText: 'Milo slides down the roaring waterfall and splashes back into the wide river below.'
      },
      {
        id: 'vine', x: 580, y: 60, w: 200, h: 640, tip: 'Climb the vine upward',
        type: 'travel', dest: 'mountain',
        arriveText: 'Hand over hand, Milo climbs the long vine up through the canopy until the trees fall away and jagged rock rises ahead.'
      }
    ]
  },

  mountain: {
    title: 'The Mountain',
    entryTexts: [
      'Thin, cold air. Grey rock climbs up into a swirl of clouds far above, and the jungle is a green smudge below.',
      'The mountain wind bites just as sharply the second time around.',
      'Back on the ledge — the peak still waits above the clouds.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mtnsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7fa8c9"/>
            <stop offset="100%" stop-color="#d6e9f2"/>
          </linearGradient>
          <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8a8a92"/>
            <stop offset="100%" stop-color="#4c4c56"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#mtnsky)"/>
        <polygon points="0,720 260,140 520,720" fill="url(#rock)"/>
        <polygon points="380,720 700,40 1020,720" fill="#5c5c68"/>
        <polygon points="780,720 1080,220 1280,720" fill="#6b6b78"/>
        <polygon points="620,140 700,40 780,150 700,190" fill="#fff"/>
        <polygon points="230,220 260,140 300,225 260,255" fill="#fff"/>
        <!-- clouds -->
        <g class="drift" style="animation-duration:22s">
          <ellipse cx="200" cy="180" rx="110" ry="34" fill="#fff" opacity="0.85"/>
          <ellipse cx="270" cy="165" rx="80" ry="28" fill="#fff" opacity="0.85"/>
        </g>
        <g class="drift" style="animation-duration:30s">
          <ellipse cx="950" cy="120" rx="130" ry="36" fill="#fff" opacity="0.8"/>
          <ellipse cx="1030" cy="105" rx="90" ry="30" fill="#fff" opacity="0.8"/>
        </g>
        <!-- cave entrance -->
        <ellipse cx="330" cy="560" rx="70" ry="90" fill="#1c1c22"/>
        <!-- eagle -->
        <g class="float" style="animation-duration:5s">
          <path d="M900,300 Q940,270 980,300 Q940,290 900,300 Z" fill="#2c2418"/>
          <path d="M900,300 Q860,270 820,300 Q860,290 900,300 Z" fill="#2c2418"/>
        </g>
        <!-- snowy slope back to jungle -->
        <polygon points="0,720 260,140 300,225 60,720" fill="#eaf4fa" opacity="0.7"/>
        <!-- climb path to peak / into clouds -->
        <path d="M700,720 Q660,400 700,190" stroke="#d8d8de" stroke-width="14" fill="none" stroke-dasharray="4 10"/>
      </svg>`;
    },
    hotspots: [
      {
        id: 'cave', x: 260, y: 470, w: 140, h: 180, tip: 'Look into the cave',
        type: 'flavor',
        texts: [
          'Cold air drifts from the cave. Something echoes deep within — best not to find out what.',
          'Still just darkness and a faint, distant drip.'
        ]
      },
      {
        id: 'slope', x: 0, y: 140, w: 300, h: 580, tip: 'Slide down the snowy slope',
        type: 'travel', dest: 'jungle',
        arriveText: 'Milo tumbles down the snowy slope, faster and faster, until snow turns to leaves and he lands back in the warm jungle.'
      },
      {
        id: 'peak', x: 600, y: 40, w: 220, h: 260, tip: 'Climb toward the peak',
        type: 'travel', dest: 'sky',
        arriveText: 'Milo scrambles up through thinning air, past the last jagged rocks, and steps straight into the clouds.'
      }
    ]
  },

  sky: {
    title: 'Among the Clouds',
    entryTexts: [
      'Soft white clouds stretch in every direction, glowing gold at the edges. The mountain is nowhere to be seen.',
      'The clouds drift past again, endless and quiet.',
      'Still floating among the clouds — the gap above shows a darker blue now.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skybg2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3f7cc9"/>
            <stop offset="60%" stop-color="#a9d6f0"/>
            <stop offset="100%" stop-color="#fdeec6"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#skybg2)"/>
        <circle cx="220" cy="150" r="60" fill="#fff6d0"/>
        <!-- rainbow -->
        <g opacity="0.7">
          <path d="M100,650 A400,400 0 0 1 900,650" fill="none" stroke="#ff6b6b" stroke-width="10"/>
          <path d="M120,650 A380,380 0 0 1 880,650" fill="none" stroke="#ffd166" stroke-width="10"/>
          <path d="M140,650 A360,360 0 0 1 860,650" fill="none" stroke="#8ee08e" stroke-width="10"/>
          <path d="M160,650 A340,340 0 0 1 840,650" fill="none" stroke="#6bb8ff" stroke-width="10"/>
        </g>
        <!-- clouds, layered -->
        ${[[150, 400, 1.2], [500, 320, 1.4], [900, 460, 1.0], [1100, 250, 0.9], [300, 560, 1.1]].map(([x, y, s]) => `
          <g class="drift" style="animation-duration:${18 + x % 10}s">
            <ellipse cx="${x}" cy="${y}" rx="${140*s}" ry="${44*s}" fill="#fff"/>
            <ellipse cx="${x+70*s}" cy="${y-20*s}" rx="${100*s}" ry="${34*s}" fill="#fff"/>
            <ellipse cx="${x-70*s}" cy="${y-10*s}" rx="${90*s}" ry="${30*s}" fill="#fff"/>
          </g>
        `).join('')}
        <!-- bird -->
        <g class="float" style="animation-duration:4s">
          <path d="M600,220 Q630,195 660,220 Q630,210 600,220 Z" fill="#2c2438"/>
          <path d="M600,220 Q570,195 540,220 Q570,210 600,220 Z" fill="#2c2438"/>
        </g>
        <!-- gap parting to reveal stars above -->
        <g>
          <ellipse cx="900" cy="140" rx="140" ry="60" fill="#0b0a1c"/>
          ${starField(24, { maxY: 200 })}
        </g>
      </svg>`;
    },
    hotspots: [
      {
        id: 'bird', x: 520, y: 180, w: 180, h: 90, tip: 'Watch the bird',
        type: 'flavor',
        texts: [
          'The bird tilts its head at Milo, then glides off between the clouds.',
          'It circles once more overhead before disappearing into the white.'
        ]
      },
      {
        id: 'rainbow', x: 90, y: 560, w: 820, h: 100, tip: 'Slide down the rainbow',
        type: 'travel', dest: 'mountain',
        arriveText: 'Milo slides down the rainbow like a playground slide, landing with a bump back on the rocky mountain peak.'
      },
      {
        id: 'gap', x: 780, y: 70, w: 260, h: 160, tip: 'Step through the gap in the clouds',
        type: 'travel', dest: 'stars',
        arriveText: 'Milo steps through the gap in the clouds. The blue fades to black, and suddenly he’s surrounded by a thousand stars.'
      }
    ]
  },

  stars: {
    title: 'Among the Stars',
    entryTexts: [
      'Utter silence. Countless stars glitter around Milo, closer than he ever imagined they could be.',
      'The stars stretch on forever, just as quiet as before.',
      'Back among the stars — the bright band of light ahead looks closer this time.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <rect width="1280" height="720" fill="#050318"/>
        ${starField(140)}
        <!-- small distant planets -->
        <circle cx="200" cy="180" r="26" fill="#7fa8ff"/>
        <circle cx="1100" cy="560" r="40" fill="#ff9f7f"/>
        <ellipse cx="1100" cy="560" rx="66" ry="14" fill="none" stroke="#ffd7b0" stroke-width="3"/>
        <!-- shooting star -->
        <g class="drift" style="animation-duration:6s">
          <line x1="380" y1="200" x2="480" y2="240" stroke="#fff" stroke-width="3" opacity="0.9"/>
          <circle cx="480" cy="240" r="4" fill="#fff"/>
        </g>
        <!-- comet, loop back to sky -->
        <g class="float" style="animation-duration:6s">
          <circle cx="220" cy="520" r="20" fill="#bfe9ff"/>
          <polygon points="220,520 60,470 220,540" fill="#bfe9ff" opacity="0.5"/>
        </g>
        <!-- bright constellation shaped like an arrow forward -->
        <g>
          <line x1="820" y1="480" x2="920" y2="380" stroke="#fff" stroke-width="2" opacity="0.6"/>
          <line x1="920" y1="380" x2="1040" y2="420" stroke="#fff" stroke-width="2" opacity="0.6"/>
          <line x1="920" y1="380" x2="960" y2="260" stroke="#fff" stroke-width="2" opacity="0.6"/>
          <circle cx="820" cy="480" r="6" fill="#ffe9a8"/>
          <circle cx="920" cy="380" r="9" fill="#ffe9a8"/>
          <circle cx="1040" cy="420" r="6" fill="#ffe9a8"/>
          <circle cx="960" cy="260" r="6" fill="#ffe9a8"/>
        </g>
        <!-- milky way band hinting forward -->
        <ellipse cx="960" cy="380" rx="340" ry="120" fill="#cbb8ff" opacity="0.12"/>
      </svg>`;
    },
    hotspots: [
      {
        id: 'shootingstar', x: 350, y: 170, w: 180, h: 110, tip: 'Wish on the shooting star',
        type: 'flavor',
        texts: [
          'Milo makes a wish. He wishes he could find his toys — obviously.',
          'Another one streaks by. He wishes again, just in case the first one didn’t count.'
        ]
      },
      {
        id: 'comet', x: 60, y: 460, w: 260, h: 120, tip: 'Grab the passing comet',
        type: 'travel', dest: 'sky',
        arriveText: 'The comet whips past and Milo grabs on, tumbling back down through the gap in the clouds.'
      },
      {
        id: 'constellation', x: 780, y: 230, w: 300, h: 280, tip: 'Follow the constellation',
        type: 'travel', dest: 'milkyWay',
        arriveText: 'Milo follows the pattern of stars, and they blur together into a great glowing river of light — the Milky Way itself.'
      }
    ]
  },

  milkyWay: {
    title: 'The Milky Way',
    entryTexts: [
      'A vast spiral of light and dust swirls slowly below him, billions of stars folded into one impossible shape.',
      'The galaxy still turns, slow and silent, beneath him.',
      'Back at the great spiral. Its glowing core pulses steadily ahead.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff6d0"/>
            <stop offset="40%" stop-color="#ffd27a"/>
            <stop offset="100%" stop-color="#ffd27a" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="planetg" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#9fd8ff"/>
            <stop offset="100%" stop-color="#3560a0"/>
          </radialGradient>
        </defs>
        <rect width="1280" height="720" fill="#020112"/>
        ${starField(90)}
        <g class="spin-slow" style="transform-origin:640px 360px">
          ${Array.from({length: 4}).map((_, i) => `
            <path d="M640,360 Q${640 + 260 * Math.cos(i*1.6)},${360 + 260 * Math.sin(i*1.6)} ${640 + 420 * Math.cos(i*1.6+0.8)},${360 + 420 * Math.sin(i*1.6+0.8)}"
              stroke="#cbb8ff" stroke-width="${34 - i*4}" fill="none" opacity="0.28"/>
          `).join('')}
        </g>
        <circle cx="640" cy="360" r="160" fill="url(#core)"/>
        <circle cx="640" cy="360" r="46" fill="#fffbe8"/>
        <!-- distant planet -->
        <circle cx="1080" cy="180" r="44" fill="url(#planetg)"/>
        <ellipse cx="1080" cy="180" rx="76" ry="16" fill="none" stroke="#bcd8ff" stroke-width="4" opacity="0.7"/>
        <!-- black hole loop back to stars -->
        <g>
          <circle cx="200" cy="560" r="50" fill="#000"/>
          <circle cx="200" cy="560" r="70" fill="none" stroke="#ff9d5c" stroke-width="4" opacity="0.7"/>
          <circle cx="200" cy="560" r="86" fill="none" stroke="#ff9d5c" stroke-width="2" opacity="0.35"/>
        </g>
      </svg>`;
    },
    hotspots: [
      {
        id: 'planet', x: 1010, y: 110, w: 170, h: 150, tip: 'Examine the distant planet',
        type: 'flavor',
        texts: [
          'A tiny blue world spins quietly, rings of ice catching the starlight. No toys there either.',
          'It just keeps spinning, indifferent to the search.'
        ]
      },
      {
        id: 'blackhole', x: 100, y: 460, w: 220, h: 220, tip: 'Drift toward the black hole',
        type: 'travel', dest: 'stars',
        arriveText: 'The black hole’s pull spins Milo around and flings him back out among the scattered stars.'
      },
      {
        id: 'core', x: 540, y: 250, w: 200, h: 220, tip: 'Head for the glowing core',
        type: 'travel', dest: 'redDwarf',
        arriveText: 'Milo drifts toward the galaxy’s glowing heart. The light swells until one enormous, deep-red star fills his entire view.'
      }
    ]
  },

  redDwarf: {
    title: 'The Red Dwarf',
    entryTexts: [
      'An enormous, dim red star fills the sky, its surface rippling with slow, smoldering flares.',
      'The old red star still glows quietly, patient as ever.',
      'Back at the great red star. One last flare rises on its surface, brighter than before.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="dwarf" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stop-color="#ffb27a"/>
            <stop offset="55%" stop-color="#e2523a"/>
            <stop offset="100%" stop-color="#5c0f10"/>
          </radialGradient>
        </defs>
        <rect width="1280" height="720" fill="#0a0202"/>
        ${starField(40, { maxY: 200 })}
        <circle cx="640" cy="420" r="330" fill="url(#dwarf)"/>
        <circle cx="640" cy="420" r="330" fill="none" stroke="#ff8a5c" stroke-width="6" opacity="0.5" class="flicker"/>
        <!-- surface texture -->
        ${Array.from({length: 8}).map(() => `<ellipse cx="${rand(400,880).toFixed(0)}" cy="${rand(220,620).toFixed(0)}" rx="${rand(30,70).toFixed(0)}" ry="${rand(14,26).toFixed(0)}" fill="#c73a2a" opacity="0.5"/>`).join('')}
        <!-- flare (loop, flavor) -->
        <g class="flicker" style="animation-duration:1.8s">
          <path d="M300,500 Q260,420 310,340 Q330,430 300,500 Z" fill="#ffce8a" opacity="0.85"/>
        </g>
        <!-- big flare eruption, forward to finish -->
        <g class="float" style="animation-duration:3s">
          <path d="M960,470 Q1040,340 1000,220 Q1120,340 1010,470 Z" fill="#ffe9a8" opacity="0.9"/>
        </g>
      </svg>`;
    },
    hotspots: [
      {
        id: 'flare', x: 240, y: 320, w: 130, h: 220, tip: 'Watch the small flare',
        type: 'flavor',
        texts: [
          'A ribbon of fire curls off the star’s surface and folds back in on itself.',
          'Another small flare rises and fades, endlessly patient.'
        ]
      },
      {
        id: 'bigflare', x: 900, y: 190, w: 260, h: 300, tip: 'Reach for the great flare',
        type: 'travel', dest: 'finish',
        arriveText: 'The great flare erupts, swallowing Milo in pure golden light. Everything goes white.'
      }
    ]
  },

  finish: {
    title: 'Home Again',
    entryTexts: [
      'The light fades. Milo blinks — and he’s back on the living room rug, sunlight streaming through the window. Right in front of him, tucked behind the toybox, sits every single toy he was looking for.',
      'Milo grins at his toys, still a little amazed at how far one afternoon can take you.'
    ],
    art() {
      return `<svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="finishglow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#fff6d0"/>
            <stop offset="100%" stop-color="#5b4a6b"/>
          </radialGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#finishglow)"/>
        <rect y="460" width="1280" height="260" fill="#a9764a"/>
        <ellipse cx="500" cy="600" rx="270" ry="70" fill="#a13c4f"/>
        <ellipse cx="500" cy="600" rx="220" ry="52" fill="none" stroke="#e8c86b" stroke-width="6"/>
        <!-- toybox with toys spilling out, found at last -->
        <rect x="640" y="480" width="220" height="130" rx="10" fill="#7a3b3b"/>
        <rect x="630" y="450" width="240" height="40" rx="10" fill="#9a4c4c"/>
        <circle cx="700" cy="470" r="26" fill="#ffb347"/>
        <rect x="760" y="440" width="50" height="50" rx="8" fill="#6bb8ff"/>
        <polygon points="840,490 870,440 900,490" fill="#8ee08e"/>
        <circle cx="600" cy="520" r="20" fill="#ff6b6b"/>
        ${motes(26, '#fff2c0')}
        ${starField(20, { maxY: 200, minR: 0.6, maxR: 1.6 })}
      </svg>`;
    },
    hotspots: []
  }

};

const START_SCENE = 'livingRoom';
