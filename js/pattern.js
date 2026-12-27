/* The four-petal mark, and the artwork built from it. */
{
const PETAL = 'M0-7C42-28 47-84 0-113C-47-84-42-28 0-7Z';
const ANGLE = { analytical: -45, curious: 45, creative: 135, human: 225 };
const COLOR = { analytical: '#a9bb8d', curious: '#dca63a', creative: '#a85a3c', human: '#e6c79c' };
let uid = 0;

/* Each side has its own paper texture. */
const texture = {
  analytical() {
    let s = '';
    for (let y = -108; y < 0; y += 9) for (let x = -40; x <= 40; x += 9) {
      const r = 1 + 2.3 * Math.abs(Math.sin(x * .31 + y * .17) * Math.cos(y * .09 - x * .05));
      s += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}"/>`;
    }
    return s;
  },
  curious: () => [8, 17, 26, 35, 44, 53, 62].map(r => `<ellipse cy="-58" rx="${r * .72}" ry="${r}" fill="none" stroke="currentColor" stroke-width="2.4"/>`).join(''),
  creative: () => Array.from({ length: 13 }, (_, i) => `<path d="M-50 ${-116 + i * 10}q12.500-9 25 0t25 0t25 0t25 0" fill="none" stroke="currentColor" stroke-width="3"/>`).join(''),
  human() {
    let s = '';
    for (let i = 0; i < 13; i++) for (let j = 0; j < 10; j++)
      s += (i + j) % 2 ? `<path d="M${-45 + j * 9} ${-115 + i * 9}v7m3-7v7m3-7v7" stroke="currentColor" stroke-width="1.500"/>`
                       : `<path d="M${-45 + j * 9} ${-115 + i * 9}h7m-7 3h7m-7 3h7" stroke="currentColor" stroke-width="1.500"/>`;
    return s;
  }
};

/* Large flower with textured petals. */
window.flower = (cls = '') => {
  const id = 'fl' + (++uid);
  return `<svg class="flower ${cls}" viewBox="-86 -86 172 172" aria-hidden="true"><defs><clipPath id="${id}"><path d="${PETAL}"/></clipPath></defs>${
    Object.keys(ANGLE).map(k => `<g transform="rotate(${ANGLE[k]})"><g class="petal" data-side="${k}">
      <path class="body" d="${PETAL}" fill="${COLOR[k]}"/><g class="tex" clip-path="url(#${id})" color="#17372a" fill="#17372a">${texture[k]()}</g></g></g>`).join('')
  }</svg>`;
};

/* Small mark: filled petals are the sides a piece of work drew on. */
window.mark = (sides = [], label = true) => {
  const names = SITE.sides.filter(s => sides.includes(s.id)).map(s => s.name.toLowerCase());
  return `<svg class="mark" viewBox="-86 -86 172 172" ${label && names.length ? `role="img" aria-label="Draws on: ${names.join(', ')}"` : 'aria-hidden="true"'}>${
    Object.keys(ANGLE).map(k => `<path transform="rotate(${ANGLE[k]})" d="${PETAL}" ${sides.includes(k) ? 'fill="currentColor"' : 'fill="none"'} stroke="currentColor" stroke-width="7"/>`).join('')}</svg>`;
};

/* Batik-style paper, different for every seed. Stands in for missing pictures. */
window.paper = (seed, sides = [], cols = 6, rows = 4) => {
  let h = 7; for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => (h = (h * 1664525 + 1013904223) >>> 0) / 4294967296;
  const own = sides.length ? sides.map(s => COLOR[s]) : Object.values(COLOR);
  const ground = rnd() > .5 ? '#17372a' : '#2c5440';
  const inks = [...own, '#f4ecd8'];
  const k = Math.floor(rnd() * 4), a = inks[0], b = inks[1 % inks.length], c = inks[inks.length - 1];
  let s = '';
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const diag = (x + y) % 2 ? 45 : -45;
    const fill = k === 0 ? [a, b, c][(x + y * 2) % 3] : k === 1 ? (y % 2 ? a : b) : k === 2 ? ((x >> 1) + (y >> 1)) % 2 ? a : c : [a, a, b, c][Math.floor(rnd() * 4)];
    s += `<g transform="translate(${x * 40 + 20} ${y * 40 + 20}) rotate(${diag})"><path d="M0-27C17-15 17 15 0 27C-17 15-17-15 0-27Z" fill="${fill}"/><path d="M0-12V12" stroke="${ground}" stroke-width="3" stroke-linecap="round"/></g>`;
  }
  return `<svg class="paper" viewBox="0 0 ${cols * 40} ${rows * 40}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100%" height="100%" fill="${ground}"/>${s}</svg>`;
};

/* Paper cut-out that holds the place of a portrait. */
window.cutout = () => `<svg class="cutout" viewBox="0 0 320 420" role="img" aria-label="Placeholder for a cut-out portrait">
  <defs><pattern id="kw" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f4ecd8"/>${
    [[0, 0, 45], [40, 0, -45], [0, 40, -45], [40, 40, 45]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[45, 135, 225, 315].map(r => `<path transform="rotate(${r})" d="M0-3C9-8 9-21 0-26C-9-21-9-8 0-3Z" fill="#17372a"/>`).join('')}</g>`).join('')
  }<circle cx="20" cy="20" r="3" fill="#a85a3c"/></pattern></defs>
  <path d="M160 22C110 22 86 60 88 108C90 146 102 172 124 190C130 214 122 230 98 240C56 254 26 274 16 324C11 350 10 390 10 420H310C310 390 309 350 304 324C294 274 264 254 222 240C198 230 190 214 196 190C218 172 230 146 232 108C234 60 210 22 160 22Z" fill="url(#kw)" stroke="#f4ecd8" stroke-width="13" stroke-linejoin="round" paint-order="stroke"/></svg>`;
}
