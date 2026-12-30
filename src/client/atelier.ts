// The workshop (iteration 14): a mission editor drawn on a 2D canvas. Paint walls, cork, holes, tunnels and portals,
// drop the starting spots and the enemy tanks, then play the mission online or share it by link.
import { GATE_COLORS, H, PLAYER_COLORS, PORTAL_COLORS, W, enemyColor, isBossKind } from '../shared/constants';
import { BRUSHES, blankMap, checkAtelier, cleanName, type Brush } from '../shared/atelier';
import { ENEMY_CHARS, EXTRA_LEVELS, LEVELS, parseLevel } from '../shared/levels';
import { bridgeAxis, tunnelAxis } from '../shared/physics';
import type { AtelierMap } from '../shared/protocol';

const hex = (c: number) => '#' + c.toString(16).padStart(6, '0');
const GROUND = '.#Ho_=*+><^V~,%[]&/\\@!Y'; // then four conveyor belts (iteration 16), the ice (iteration 21), the sand (iteration 36), the switch and its gates (iteration 40)

/** Draw a map onto a 2D canvas (the editor, the lobby preview). `hot`: a cell to highlight (the brush under the cursor). */
export function drawMap(cv: HTMLCanvasElement, map: string[], hot?: { x: number; y: number; ch: string }) {
  const dpr = Math.min(2, devicePixelRatio || 1);
  const cw = cv.clientWidth || cv.width / dpr;
  const s = cw / W;
  const w = Math.round(cw * dpr), h = Math.round(s * H * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const g = cv.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  // paper
  const grd = g.createLinearGradient(0, 0, 0, s * H);
  grd.addColorStop(0, '#efdcb8'); grd.addColorStop(1, '#e3cba0');
  g.fillStyle = grd;
  g.fillRect(0, 0, s * W, s * H);
  g.strokeStyle = 'rgba(120, 80, 40, 0.12)';
  g.lineWidth = 1;
  g.beginPath();
  for (let x = 1; x < W; x++) { g.moveTo(x * s + 0.5, 0); g.lineTo(x * s + 0.5, s * H); }
  for (let y = 1; y < H; y++) { g.moveTo(0, y * s + 0.5); g.lineTo(s * W, y * s + 0.5); }
  g.stroke();
  const tiles = parseLevel({ name: '', map }).tiles;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const c = map[y]?.[x] ?? '.';
      if (c !== '.') drawCell(g, x * s, y * s, s, c, c === '=' ? tunnelAxis(tiles, y * W + x) : c === ':' || c === '{' || c === '}' ? bridgeAxis(tiles, y * W + x) : 0);
    }
  }
  if (hot && hot.x >= 0 && hot.y >= 0 && hot.x < W && hot.y < H) {
    g.strokeStyle = '#ffb43d'; g.lineWidth = 2;
    g.strokeRect(hot.x * s + 1, hot.y * s + 1, s - 2, s - 2);
    g.lineWidth = 1;
  }
}

/** A picture of one map cell on paper (the manual's terrain page, iteration 40), as an image URL. */
export function cellImage(ch: string, size = 48): string {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d')!;
  g.fillStyle = '#efdcb8'; g.fillRect(0, 0, size, size);
  if (ch !== '.') drawCell(g, 0, 0, size, ch, 0);
  return cv.toDataURL();
}

/** One cell of the map, `axis` for tunnels (0 across, 1 up and down, -1 not between two walls). */
function drawCell(g: CanvasRenderingContext2D, px: number, py: number, s: number, c: string, axis: number) {
  const rr = (x: number, y: number, ww: number, hh: number, r: number) => { g.beginPath(); g.roundRect(x, y, ww, hh, r); };
  if (c === '#') {
    g.fillStyle = '#c8955a'; g.fillRect(px, py, s, s);
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(px, py, s, s * 0.18);
    g.strokeStyle = 'rgba(80,45,15,0.45)'; g.strokeRect(px + 0.5, py + 0.5, s - 1, s - 1);
  } else if (c === 'H') {
    g.fillStyle = '#8b5a2b'; g.fillRect(px, py, s, s);
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(px, py, s, s * 0.3);
    g.strokeStyle = 'rgba(40,20,5,0.6)'; g.strokeRect(px + 0.5, py + 0.5, s - 1, s - 1);
  } else if (c === 'o') {
    g.fillStyle = '#d9b77e'; rr(px + 1, py + 1, s - 2, s - 2, s * 0.15); g.fill();
    g.fillStyle = 'rgba(110,70,30,0.45)';
    for (const [u, v] of [[0.3, 0.3], [0.7, 0.4], [0.45, 0.7], [0.75, 0.75], [0.2, 0.75]]) { g.beginPath(); g.arc(px + u * s, py + v * s, s * 0.06, 0, 7); g.fill(); }
  } else if (c === '_') {
    g.fillStyle = '#3a2a1e'; rr(px + 1.5, py + 1.5, s - 3, s - 3, s * 0.25); g.fill();
    g.fillStyle = '#1b130d'; rr(px + s * 0.2, py + s * 0.25, s * 0.6, s * 0.55, s * 0.2); g.fill();
  } else if (c === '8') {
    // a snowman (iteration 53): seen from above, its round body, its head with a carrot, a red scarf between them
    g.fillStyle = '#dfe9f5'; g.beginPath(); g.arc(px + s * 0.5, py + s * 0.56, s * 0.4, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(px + s * 0.46, py + s * 0.52, s * 0.34, 0, 7); g.fill();
    g.strokeStyle = '#e2453c'; g.lineWidth = Math.max(1.5, s * 0.08); g.beginPath(); g.arc(px + s * 0.5, py + s * 0.42, s * 0.2, 0, 7); g.stroke(); g.lineWidth = 1;
    g.fillStyle = '#23242c'; g.beginPath(); g.arc(px + s * 0.5, py + s * 0.4, s * 0.15, 0, 7); g.fill();
    g.fillStyle = '#ff8a2a'; g.beginPath(); g.moveTo(px + s * 0.6, py + s * 0.36); g.lineTo(px + s * 0.9, py + s * 0.42); g.lineTo(px + s * 0.6, py + s * 0.47); g.fill();
  } else if (c === '/' || c === '\\') {
    // a mirror (iteration 57): its round wooden plinth, the glass across the diagonal, a glint on it
    const a = c === '/';
    g.fillStyle = '#b98a55'; g.beginPath(); g.arc(px + s / 2, py + s / 2, s * 0.2, 0, 7); g.fill();
    g.lineCap = 'round';
    g.strokeStyle = '#7a4f26'; g.lineWidth = Math.max(3, s * 0.2);
    g.beginPath(); g.moveTo(px + s * 0.12, py + s * (a ? 0.88 : 0.12)); g.lineTo(px + s * 0.88, py + s * (a ? 0.12 : 0.88)); g.stroke();
    g.strokeStyle = '#d8ecf7'; g.lineWidth = Math.max(1.5, s * 0.11);
    g.beginPath(); g.moveTo(px + s * 0.16, py + s * (a ? 0.84 : 0.16)); g.lineTo(px + s * 0.84, py + s * (a ? 0.16 : 0.84)); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(1, s * 0.05);
    g.beginPath(); g.moveTo(px + s * 0.3, py + s * (a ? 0.7 : 0.3)); g.lineTo(px + s * 0.42, py + s * (a ? 0.58 : 0.42)); g.stroke();
    g.lineCap = 'butt'; g.lineWidth = 1;
  } else if (c === '%') {
    // a switch (iteration 40): a wooden block with a big red button
    g.fillStyle = '#c8955a'; g.fillRect(px, py, s, s);
    g.strokeStyle = 'rgba(80,45,15,0.45)'; g.strokeRect(px + 0.5, py + 0.5, s - 1, s - 1);
    g.fillStyle = '#3a2a1e'; g.beginPath(); g.arc(px + s / 2, py + s / 2, s * 0.34, 0, 7); g.fill();
    g.fillStyle = hex(GATE_COLORS[0]); g.beginPath(); g.arc(px + s / 2, py + s / 2, s * 0.25, 0, 7); g.fill();
  } else if (c === '[' || c === ']') {
    // a gate (iteration 40): red ones start raised (a solid block), blue ones lowered (a striped slot)
    const col = hex(GATE_COLORS[c === '[' ? 0 : 1]);
    if (c === '[') {
      g.fillStyle = col; rr(px + 1, py + 1, s - 2, s - 2, s * 0.12); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(px + 2, py + 2, s - 4, s * 0.18);
    } else {
      g.save(); g.beginPath(); g.rect(px + 1, py + 1, s - 2, s - 2); g.clip();
      g.fillStyle = col + '33'; g.fillRect(px, py, s, s);
      g.strokeStyle = col; g.lineWidth = Math.max(1.5, s * 0.12);
      for (let k = -s; k < s * 2; k += s * 0.4) { g.beginPath(); g.moveTo(px + k, py); g.lineTo(px + k - s, py + s); g.stroke(); }
      g.restore(); g.lineWidth = 1;
      g.strokeStyle = col; g.strokeRect(px + 1.5, py + 1.5, s - 3, s - 3);
    }
  } else if (c === '{' || c === '}') {
    // a drawbridge (iteration 48): the pit, planks in its colour; the red one starts raised (only its hinge edge shows)
    const col = hex(GATE_COLORS[c === '{' ? 0 : 1]);
    g.fillStyle = '#3a2a1e'; g.fillRect(px, py, s, s);
    g.fillStyle = col; g.strokeStyle = 'rgba(40,20,5,0.6)'; g.lineWidth = 1;
    const n = c === '{' ? 1 : 4;
    for (let k = 0; k < n; k++) {
      const u = 0.06 + k * 0.235;
      if (axis === 1) { g.fillRect(px + s * 0.08, py + s * u, s * 0.84, s * 0.17); g.strokeRect(px + s * 0.08 + 0.5, py + s * u + 0.5, s * 0.84 - 1, s * 0.17 - 1); }
      else { g.fillRect(px + s * u, py + s * 0.08, s * 0.17, s * 0.84); g.strokeRect(px + s * u + 0.5, py + s * 0.08 + 0.5, s * 0.17 - 1, s * 0.84 - 1); }
    }
    if (c === '{') { g.fillStyle = '#e8e0d0'; g.font = `800 ${s * 0.5}px Rubik, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('↑', px + s * 0.6, py + s * 0.55); }
  } else if (c === ':') {
    // a bridge (iteration 33): the pit under it, planks across the way (axis 1: the way runs up and down)
    g.fillStyle = '#3a2a1e'; g.fillRect(px, py, s, s);
    g.fillStyle = '#c79a62'; g.strokeStyle = 'rgba(70,40,15,0.6)'; g.lineWidth = 1;
    for (let k = 0; k < 4; k++) {
      const u = 0.06 + k * 0.235;
      if (axis === 1) { g.fillRect(px + s * 0.08, py + s * u, s * 0.84, s * 0.17); g.strokeRect(px + s * 0.08 + 0.5, py + s * u + 0.5, s * 0.84 - 1, s * 0.17 - 1); }
      else { g.fillRect(px + s * u, py + s * 0.08, s * 0.17, s * 0.84); g.strokeRect(px + s * u + 0.5, py + s * 0.08 + 0.5, s * 0.17 - 1, s * 0.84 - 1); }
    }
  } else if (c === '=') {
    g.fillStyle = axis < 0 ? 'rgba(200,40,40,0.45)' : '#b8432f';
    rr(px + 1, py + 1, s - 2, s - 2, s * 0.2); g.fill();
    g.strokeStyle = '#f2e2c4'; g.lineWidth = Math.max(1, s * 0.08);
    g.beginPath();
    if (axis === 1) { g.moveTo(px + s * 0.5, py + 2); g.lineTo(px + s * 0.5, py + s - 2); } else { g.moveTo(px + 2, py + s * 0.5); g.lineTo(px + s - 2, py + s * 0.5); }
    g.stroke();
    if (axis < 0) { g.fillStyle = '#fff'; g.font = `800 ${s * 0.6}px Rubik, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', px + s / 2, py + s / 2); }
    g.lineWidth = 1;
  } else if (c === '*' || c === '+') {
    g.strokeStyle = hex(PORTAL_COLORS[c === '*' ? 0 : 1]); g.lineWidth = Math.max(2, s * 0.14);
    g.beginPath(); g.arc(px + s / 2, py + s / 2, s * 0.34, 0, 7); g.stroke();
    g.fillStyle = hex(PORTAL_COLORS[c === '*' ? 0 : 1]) + '55'; g.fill();
    g.lineWidth = 1;
  } else if (c === '>' || c === '<' || c === '^' || c === 'V') {
    // a conveyor belt: dark rubber, wooden rails, an orange chevron pointing where it carries
    g.fillStyle = '#3b3f4b'; g.fillRect(px, py, s, s);
    const across = c === '>' || c === '<';
    g.fillStyle = '#b98a55';
    if (across) { g.fillRect(px, py, s, s * 0.12); g.fillRect(px, py + s * 0.88, s, s * 0.12); }
    else { g.fillRect(px, py, s * 0.12, s); g.fillRect(px + s * 0.88, py, s * 0.12, s); }
    const [dx, dy] = c === '>' ? [1, 0] : c === '<' ? [-1, 0] : c === '^' ? [0, -1] : [0, 1];
    const cx = px + s / 2, cy = py + s / 2, k = s * 0.22;
    g.strokeStyle = '#ffb43d'; g.lineWidth = Math.max(1.5, s * 0.12); g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(cx - dx * k - dy * k * 1.2, cy - dy * k - dx * k * 1.2);
    g.lineTo(cx + dx * k, cy + dy * k);
    g.lineTo(cx - dx * k + dy * k * 1.2, cy - dy * k + dx * k * 1.2);
    g.stroke();
    g.lineWidth = 1; g.lineCap = 'butt'; g.lineJoin = 'miter';
  } else if (c === '~') {
    // ice: pale blue, a frosty rim and two white scratches
    g.fillStyle = '#c6e8f7'; g.fillRect(px, py, s, s);
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = Math.max(1, s * 0.07); g.lineCap = 'round';
    g.beginPath();
    g.moveTo(px + s * 0.2, py + s * 0.62); g.lineTo(px + s * 0.55, py + s * 0.3);
    g.moveTo(px + s * 0.45, py + s * 0.8); g.lineTo(px + s * 0.8, py + s * 0.48);
    g.stroke();
    g.lineWidth = 1; g.lineCap = 'butt';
  } else if (c === ',') {
    // sand: warm gold, a few grains and two wind ripples
    g.fillStyle = '#e6b866'; g.fillRect(px, py, s, s);
    g.strokeStyle = 'rgba(150,95,30,0.55)'; g.lineWidth = Math.max(1, s * 0.06); g.lineCap = 'round';
    g.beginPath();
    for (const k of [0.38, 0.7]) {
      g.moveTo(px + s * 0.12, py + s * k);
      g.quadraticCurveTo(px + s * 0.35, py + s * (k - 0.12), px + s * 0.55, py + s * k);
      g.quadraticCurveTo(px + s * 0.72, py + s * (k + 0.1), px + s * 0.88, py + s * (k - 0.04));
    }
    g.stroke();
    g.lineWidth = 1; g.lineCap = 'butt';
  } else if (c === '!') {
    // a street lamp (iteration 62): a warm pool of light, the stone plinth, the post and its glowing globe
    const cx = px + s / 2, cy = py + s / 2;
    const glow = g.createRadialGradient(cx, cy, s * 0.05, cx, cy, s * 0.5);
    glow.addColorStop(0, 'rgba(255,214,120,0.95)'); glow.addColorStop(1, 'rgba(255,214,120,0)');
    g.fillStyle = glow; g.fillRect(px, py, s, s);
    g.fillStyle = '#8f8a80'; g.fillRect(px + s * 0.28, py + s * 0.28, s * 0.44, s * 0.44);
    g.fillStyle = '#2f3138'; g.beginPath(); g.arc(cx, cy, s * 0.17, 0, 7); g.fill();
    g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(cx, cy, s * 0.1, 0, 7); g.fill();
  } else if (c === 'O') {
    // a pinball bumper (iteration 69): a white skirt, a red body ringed with gold, and its lit cap
    const cx = px + s / 2, cy = py + s / 2;
    g.fillStyle = '#f4efe4'; g.beginPath(); g.arc(cx, cy, s * 0.47, 0, 7); g.fill();
    g.fillStyle = '#d8343a'; g.beginPath(); g.arc(cx, cy, s * 0.36, 0, 7); g.fill();
    g.strokeStyle = '#ffcf4a'; g.lineWidth = Math.max(1, s * 0.07); g.beginPath(); g.arc(cx, cy, s * 0.3, 0, 7); g.stroke();
    g.lineWidth = 1;
    g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(cx, cy, s * 0.14, 0, 7); g.fill();
  } else if (c === 'T') {
    // a lightning rod (iteration 70): a grey stone plinth, a dark iron rod and its copper tip, a little blue spark
    const cx = px + s / 2, cy = py + s / 2;
    g.fillStyle = '#9a948a'; g.fillRect(px + s * 0.18, py + s * 0.18, s * 0.64, s * 0.64);
    g.fillStyle = '#2c2f38'; g.fillRect(cx - s * 0.05, py + s * 0.14, s * 0.1, s * 0.62);
    g.fillRect(cx - s * 0.2, py + s * 0.3, s * 0.4, s * 0.07);
    g.fillStyle = '#d9803a'; g.beginPath(); g.moveTo(cx, py + s * 0.04); g.lineTo(cx + s * 0.09, py + s * 0.2); g.lineTo(cx - s * 0.09, py + s * 0.2); g.fill();
    g.strokeStyle = '#9fd0ff'; g.lineWidth = Math.max(1, s * 0.05); g.beginPath(); g.moveTo(px + s * 0.78, py + s * 0.08); g.lineTo(px + s * 0.66, py + s * 0.2); g.lineTo(px + s * 0.76, py + s * 0.22); g.lineTo(px + s * 0.64, py + s * 0.36); g.stroke();
    g.lineWidth = 1;
  } else if (c === '6') {
    // a spinning top (iteration 87): a round of turned wood seen from above, two painted rings, its knob, a swirl
    const cx = px + s / 2, cy = py + s / 2;
    g.fillStyle = 'rgba(60,40,20,0.25)'; g.beginPath(); g.arc(cx + s * 0.04, cy + s * 0.05, s * 0.34, 0, 7); g.fill();
    g.fillStyle = '#e0b07a'; g.beginPath(); g.arc(cx, cy, s * 0.34, 0, 7); g.fill();
    g.strokeStyle = '#e2453c'; g.lineWidth = Math.max(1.5, s * 0.08); g.beginPath(); g.arc(cx, cy, s * 0.27, 0, 7); g.stroke();
    g.strokeStyle = '#3d7bff'; g.beginPath(); g.arc(cx, cy, s * 0.16, 0, 7); g.stroke();
    g.fillStyle = '#ffc93a'; g.beginPath(); g.arc(cx, cy, s * 0.07, 0, 7); g.fill();
    g.strokeStyle = 'rgba(42,29,18,0.7)'; g.lineWidth = Math.max(1, s * 0.035); g.beginPath(); g.arc(cx, cy, s * 0.42, -0.4, 0.9); g.stroke();
    g.beginPath(); g.arc(cx, cy, s * 0.42, Math.PI - 0.4, Math.PI + 0.9); g.stroke();
    g.lineWidth = 1;
  } else if (c === '`') {
    // a ramp (iteration 125), seen from above: a round hump of honey wood, a red rim and four yellow chevrons pointing out
    const cx = px + s / 2, cy = py + s / 2;
    g.fillStyle = '#d8443a'; g.beginPath(); g.arc(cx, cy, s * 0.44, 0, 7); g.fill();
    g.fillStyle = '#d9a35a'; g.beginPath(); g.arc(cx, cy, s * 0.37, 0, 7); g.fill();
    g.fillStyle = '#ffd04a'; g.strokeStyle = '#7a4a22'; g.lineWidth = Math.max(1, s * 0.03);
    for (let a = 0; a < 4; a++) {
      const r = (a * Math.PI) / 2 + Math.PI / 4, ca = Math.cos(r), sa = Math.sin(r);
      const pt = (u: number, v: number) => [cx + (ca * u - sa * v) * s, cy + (sa * u + ca * v) * s] as const;
      g.beginPath(); g.moveTo(...pt(0.1, -0.09)); g.lineTo(...pt(0.32, 0)); g.lineTo(...pt(0.1, 0.09)); g.lineTo(...pt(0.16, 0)); g.closePath(); g.fill(); g.stroke();
    }
    g.lineWidth = 1;
  } else if (c === '0') {
    // a powder keg (iteration 118), seen from above: a round lid of honey wood, a brass hoop, a red band peeking out and the fuse
    const cx = px + s / 2, cy = py + s / 2;
    g.fillStyle = 'rgba(40,30,20,0.25)'; g.beginPath(); g.arc(cx + s * 0.05, cy + s * 0.06, s * 0.42, 0, 7); g.fill();
    g.fillStyle = '#d8443a'; g.beginPath(); g.arc(cx, cy, s * 0.43, 0, 7); g.fill();
    g.fillStyle = '#d2a640'; g.beginPath(); g.arc(cx, cy, s * 0.36, 0, 7); g.fill();
    g.fillStyle = '#a8703c'; g.beginPath(); g.arc(cx, cy, s * 0.3, 0, 7); g.fill();
    g.strokeStyle = 'rgba(60,35,15,0.45)'; g.lineWidth = 1;
    for (const k of [-0.12, 0.02, 0.16]) { g.beginPath(); g.moveTo(cx + s * k, cy - s * 0.27); g.lineTo(cx + s * k, cy + s * 0.27); g.stroke(); }
    g.strokeStyle = '#3a2f28'; g.lineWidth = Math.max(1.5, s * 0.07);
    g.beginPath(); g.moveTo(cx + s * 0.04, cy); g.lineTo(cx + s * 0.2, cy - s * 0.14); g.stroke();
    g.fillStyle = '#ffb43d'; g.beginPath(); g.arc(cx + s * 0.21, cy - s * 0.15, s * 0.06, 0, 7); g.fill();
    g.lineWidth = 1;
  } else if (c === ';') {
    // a hedge (iteration 85): a dark green square of box, rounded, with a few lighter leafy puffs
    g.fillStyle = '#2f6b34'; rr(px + 1, py + 1, s - 2, s - 2, s * 0.22); g.fill();
    g.fillStyle = '#4a8d4b';
    for (const [u, v] of [[0.3, 0.3], [0.7, 0.32], [0.32, 0.7], [0.7, 0.68]]) { g.beginPath(); g.arc(px + u * s, py + v * s, s * 0.17, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(200,240,170,0.35)';
    for (const [u, v] of [[0.26, 0.24], [0.66, 0.26], [0.28, 0.64], [0.66, 0.62]]) { g.beginPath(); g.arc(px + u * s, py + v * s, s * 0.06, 0, 7); g.fill(); }
  } else if (c === '|') {
    // a domino (iteration 79): an ivory slab standing on its edge, seen from above, its dark middle line and a few pips
    g.fillStyle = 'rgba(40,30,20,0.25)'; g.fillRect(px + s * 0.38, py + s * 0.1, s * 0.3, s * 0.84);
    g.fillStyle = '#f6efdc'; g.fillRect(px + s * 0.33, py + s * 0.06, s * 0.3, s * 0.84);
    g.fillStyle = '#2a2620';
    g.fillRect(px + s * 0.33, py + s * 0.47, s * 0.3, s * 0.05);
    for (const k of [0.2, 0.34, 0.62, 0.78]) { g.beginPath(); g.arc(px + s * 0.48, py + s * k, s * 0.045, 0, 7); g.fill(); }
  } else if (c === 'Z') {
    // a lighthouse (iteration 73): a grey rock, the round tower in red and white rings, a yellow beam toward the corner
    const cx = px + s / 2, cy = py + s / 2;
    g.fillStyle = 'rgba(255,226,140,0.55)'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px + s, py + s * 0.02); g.lineTo(px + s, py + s * 0.38); g.closePath(); g.fill();
    g.fillStyle = '#8c8a86'; g.beginPath(); g.arc(cx, cy, s * 0.4, 0, 7); g.fill();
    g.fillStyle = '#f4efe6'; g.beginPath(); g.arc(cx, cy, s * 0.28, 0, 7); g.fill();
    g.strokeStyle = '#d2373a'; g.lineWidth = Math.max(1, s * 0.07); g.beginPath(); g.arc(cx, cy, s * 0.2, 0, 7); g.stroke();
    g.fillStyle = '#ffd977'; g.beginPath(); g.arc(cx, cy, s * 0.1, 0, 7); g.fill();
    g.lineWidth = 1;
  } else if (c === 'Y') {
    // a windmill (iteration 63): the round stone tower, its red roof and four cream sails crossed over the cell
    const cx = px + s / 2, cy = py + s / 2;
    g.strokeStyle = '#7a5532'; g.lineWidth = Math.max(1, s * 0.12); g.lineCap = 'round';
    g.beginPath();
    for (let k = 0; k < 4; k++) { const a = 0.4 + (k * Math.PI) / 2; g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * s * 0.5, cy + Math.sin(a) * s * 0.5); }
    g.stroke();
    g.strokeStyle = '#f3e6c4'; g.lineWidth = Math.max(1, s * 0.07);
    g.beginPath();
    for (let k = 0; k < 4; k++) { const a = 0.4 + (k * Math.PI) / 2; g.moveTo(cx + Math.cos(a) * s * 0.2, cy + Math.sin(a) * s * 0.2); g.lineTo(cx + Math.cos(a) * s * 0.48, cy + Math.sin(a) * s * 0.48); }
    g.stroke();
    g.lineWidth = 1; g.lineCap = 'butt';
    g.fillStyle = '#c9b99a'; g.beginPath(); g.arc(cx, cy, s * 0.24, 0, 7); g.fill();
    g.fillStyle = '#b8473a'; g.beginPath(); g.arc(cx, cy, s * 0.15, 0, 7); g.fill();
  } else if (c === '@') {
    // quicksand (iteration 59): darker wet sand on the gold, and a whirl drawn toward its heart
    g.fillStyle = '#e6b866'; g.fillRect(px, py, s, s);
    const cx = px + s / 2, cy = py + s / 2;
    g.fillStyle = '#b98543'; g.beginPath(); g.arc(cx, cy, s * 0.44, 0, 7); g.fill();
    g.strokeStyle = 'rgba(95,55,20,0.8)'; g.lineWidth = Math.max(1, s * 0.07); g.lineCap = 'round';
    g.beginPath();
    for (let k = 0; k <= 40; k++) {
      const a = k * 0.42, r = s * 0.4 * (1 - k / 44);
      if (k === 0) g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); else g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    g.stroke();
    g.fillStyle = '#5f3714'; g.beginPath(); g.arc(cx, cy, s * 0.07, 0, 7); g.fill();
    g.lineWidth = 1; g.lineCap = 'butt';
  } else if (c === '&') {
    // snow (iteration 42): white with a blue shade, a few flakes
    g.fillStyle = '#f4f8fc'; g.fillRect(px, py, s, s);
    g.fillStyle = 'rgba(150,180,215,0.45)'; g.fillRect(px, py + s * 0.82, s, s * 0.18);
    g.fillStyle = 'rgba(140,170,210,0.7)';
    for (const [fx, fy] of [[0.25, 0.3], [0.68, 0.22], [0.5, 0.6], [0.2, 0.72], [0.8, 0.66]]) { g.beginPath(); g.arc(px + s * fx, py + s * fy, Math.max(0.8, s * 0.05), 0, 7); g.fill(); }
  } else if (c === '1' || c === '2') {
    const col = hex(PLAYER_COLORS[c === '1' ? 0 : 1]);
    g.fillStyle = col + '44'; g.beginPath(); g.arc(px + s / 2, py + s / 2, s * 0.46, 0, 7); g.fill();
    tankIcon(g, px, py, s, col, false);
    g.fillStyle = '#fff'; g.font = `800 ${s * 0.42}px Rubik, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(c, px + s / 2, py + s * 0.53);
  } else if (ENEMY_CHARS[c]) {
    const kind = ENEMY_CHARS[c];
    tankIcon(g, px, py, s, hex(enemyColor(kind)), isBossKind(kind));
  }
}

function tankIcon(g: CanvasRenderingContext2D, px: number, py: number, s: number, col: string, big: boolean) {
  const k = big ? 1.25 : 1;
  const cx = px + s / 2, cy = py + s / 2;
  g.fillStyle = '#2a2b33';
  g.beginPath(); g.roundRect(cx - s * 0.36 * k, cy - s * 0.34 * k, s * 0.72 * k, s * 0.12 * k, 2); g.fill();
  g.beginPath(); g.roundRect(cx - s * 0.36 * k, cy + s * 0.22 * k, s * 0.72 * k, s * 0.12 * k, 2); g.fill();
  g.fillStyle = col;
  g.beginPath(); g.roundRect(cx - s * 0.32 * k, cy - s * 0.24 * k, s * 0.64 * k, s * 0.48 * k, s * 0.1); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.35)'; g.stroke();
  g.fillStyle = '#2a2b33'; g.fillRect(cx, cy - s * 0.05, s * 0.42 * k, s * 0.1);
  g.fillStyle = col; g.beginPath(); g.arc(cx, cy, s * 0.17 * k, 0, 7); g.fill(); g.stroke();
  if (big) { g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(cx, cy, s * 0.07, 0, 7); g.fill(); }
}

function brushSwatch(b: Brush) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 56;
  const g = cv.getContext('2d')!;
  g.fillStyle = '#ead5ae';
  g.beginPath(); g.roundRect(0, 0, 56, 56, 10); g.fill();
  if (b.ch !== '.') drawCell(g, 4, 4, 48, b.ch, 0);
  return cv;
}

/** Templates to start from: an empty table, then the handmade missions. */
const TEMPLATES: { label: string; map: () => string[] }[] = [
  { label: 'Table vide', map: blankMap },
  ...LEVELS.map((l, i) => ({ label: `${i + 1}. ${l.name}`, map: () => l.map.slice() })),
  ...Object.entries(EXTRA_LEVELS).map(([n, l]) => ({ label: `${n}. ${l.name}`, map: () => l.map.slice() })),
];

export interface WorkshopHooks {
  play(a: AtelierMap): void;
  share(a: AtelierMap): void;
  close(): void;
  click(): void;
  place(ch: string): void;
}

export class Workshop {
  map: string[] = blankMap();
  name = 'Ma mission';
  night = false;
  storm = false;
  wind = false; // iteration 23: a wind that blows to the right
  fog = false; // iteration 26: banks of mist drifting over the table
  private brush = '#';
  private mirror = false;
  private undo: string[][] = [];
  private hot?: { x: number; y: number; ch: string };
  private painting = -1; // pointer id while painting
  private erase = false;
  private lastCell = -1;
  private anim?: ReturnType<typeof setInterval>;
  readonly root: HTMLElement;
  private cv: HTMLCanvasElement;

  constructor(root: HTMLElement, private hooks: WorkshopHooks) {
    this.root = root;
    root.innerHTML = `
      <div class="card atelier">
        <div class="at-head">
          <div><div class="kicker">L’atelier</div><h2>Dessine ta mission</h2></div>
          <label class="field at-name"><span>Nom</span><input maxlength="28" spellcheck="false" /></label>
        </div>
        <div class="at-main">
          <div class="at-board"><canvas class="at-canvas"></canvas></div>
          <div class="at-side">
            <div class="kicker">Terrain</div>
            <div class="at-brushes" data-g="sol"></div>
            <div class="kicker">Tanks</div>
            <div class="at-brushes" data-g="tank"></div>
            <div class="at-opts">
              <label class="check"><input type="checkbox" data-o="mirror" /> Miroir</label>
              <label class="check"><input type="checkbox" data-o="night" /> Nuit</label>
              <label class="check"><input type="checkbox" data-o="storm" /> Orage</label>
              <label class="check" title="Le vent souffle vers la droite et courbe les obus"><input type="checkbox" data-o="wind" /> Vent</label>
              <label class="check" title="Des bancs de brume dérivent et cachent les tanks (avec le vent : une tempête de sable)"><input type="checkbox" data-o="fog" /> Brouillard</label>
            </div>
            <div class="at-tools">
              <select class="at-tpl" aria-label="Partir d’une mission"></select>
              <button class="btn small" data-a="undo" title="Annuler (Ctrl+Z)">↶ Annuler</button>
            </div>
          </div>
        </div>
        <p class="at-status muted"></p>
        <div class="at-actions">
          <button class="btn ghost" data-a="close">Fermer</button>
          <button class="btn" data-a="share">Copier le lien</button>
          <button class="btn primary" data-a="play">Jouer en ligne</button>
        </div>
        <p class="muted at-help">Clic ou doigt : peindre · clic droit : gommer · un tank par clic. Les obus rebondissent sur les murs, le liège saute avec les mines, les trous arrêtent les tanks mais pas les obus, et une mine fait s’écrouler les ponts.</p>
      </div>`;
    this.cv = root.querySelector('.at-canvas')!;
    for (const b of BRUSHES) {
      const el = document.createElement('button');
      el.dataset.ch = b.ch;
      el.title = b.label;
      el.append(brushSwatch(b));
      const sp = document.createElement('span');
      sp.textContent = b.label;
      el.append(sp);
      root.querySelector(`.at-brushes[data-g="${b.group}"]`)!.append(el);
    }
    root.querySelectorAll('.at-brushes').forEach((box) => box.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-ch]');
      if (!b) return;
      this.brush = b.dataset.ch!;
      this.hooks.click();
      this.renderUi();
    }));
    const tpl = root.querySelector<HTMLSelectElement>('.at-tpl')!;
    tpl.innerHTML = `<option value="">Partir d’une mission…</option>` + TEMPLATES.map((t, i) => `<option value="${i}">${t.label}</option>`).join('');
    tpl.addEventListener('change', () => {
      const t = TEMPLATES[Number(tpl.value)];
      tpl.value = '';
      if (!t) return;
      this.push();
      this.map = t.map();
      if (t.label !== 'Table vide') this.name = `${t.label.replace(/^\d+\. /, '')} (remix)`.slice(0, 28);
      this.changed();
    });
    const nameIn = root.querySelector<HTMLInputElement>('.at-name input')!;
    nameIn.addEventListener('input', () => { this.name = nameIn.value; this.save(); });
    root.querySelectorAll<HTMLInputElement>('.at-opts input').forEach((i) => i.addEventListener('change', () => {
      const o = i.dataset.o as 'mirror' | 'night' | 'storm' | 'wind' | 'fog' | 'fog';
      this[o] = i.checked;
      this.hooks.click();
      this.changed();
    }));
    root.querySelector('.at-actions')!.addEventListener('click', (e) => {
      const a = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-a]')?.dataset.a;
      if (a === 'close') this.hooks.close();
      if (a === 'share') this.hooks.share(this.value());
      if (a === 'play') { if (!checkAtelier(this.map)) this.hooks.play(this.value()); }
    });
    root.querySelector('[data-a="undo"]')!.addEventListener('click', () => this.doUndo());
    addEventListener('keydown', (e) => {
      if (root.hidden || (e.target as HTMLElement)?.tagName === 'INPUT') return;
      if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); this.doUndo(); }
    });
    const cv = this.cv;
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => {
      if (this.anim) return;
      e.preventDefault();
      cv.setPointerCapture(e.pointerId);
      this.painting = e.pointerId;
      this.erase = e.button === 2;
      this.lastCell = -1;
      this.push();
      this.paintAt(e, true);
    });
    cv.addEventListener('pointermove', (e) => {
      const c = this.cellOf(e);
      this.hot = c ? { ...c, ch: this.brush } : undefined;
      if (this.painting === e.pointerId) this.paintAt(e, false);
      else this.draw();
    });
    const stop = (e: PointerEvent) => { if (this.painting === e.pointerId) { this.painting = -1; this.changed(); } };
    cv.addEventListener('pointerup', stop);
    cv.addEventListener('pointercancel', stop);
    cv.addEventListener('pointerleave', () => { this.hot = undefined; this.draw(); });
    addEventListener('resize', () => { if (!root.hidden) this.draw(); });
    this.load();
  }

  value(): AtelierMap {
    return { name: cleanName(this.name) || 'Ma mission', map: this.map.slice(), night: this.night || undefined, storm: this.storm || undefined, wind: this.wind || undefined, fog: this.fog || undefined };
  }

  set(a: AtelierMap) {
    this.stopAnim();
    this.push();
    this.map = a.map.slice();
    this.name = a.name;
    this.night = !!a.night;
    this.storm = !!a.storm;
    this.wind = !!a.wind;
    this.fog = !!a.fog;
    this.changed();
  }

  open() {
    this.root.hidden = false;
    this.renderUi();
    requestAnimationFrame(() => this.draw());
  }

  private cellOf(e: PointerEvent) {
    const r = this.cv.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * W), y = Math.floor(((e.clientY - r.top) / r.height) * H);
    return x >= 0 && y >= 0 && x < W && y < H ? { x, y } : undefined;
  }

  private setCell(x: number, y: number, ch: string) {
    this.map[y] = this.map[y].slice(0, x) + ch + this.map[y].slice(x + 1);
  }

  private paintAt(e: PointerEvent, first: boolean) {
    const c = this.cellOf(e);
    if (!c) return;
    const idx = c.y * W + c.x;
    if (idx === this.lastCell) return;
    this.lastCell = idx;
    const ch = this.erase ? '.' : this.brush;
    const ground = GROUND.includes(ch);
    if (!ground && !first) return; // tanks: one per click
    if (ch === '1' || ch === '2') this.map = this.map.map((r) => r.replaceAll(ch, '.'));
    if (this.map[c.y][c.x] === ch) return;
    this.setCell(c.x, c.y, ch);
    if (this.mirror && ground) {
      const mx = W - 1 - c.x;
      const there = this.map[c.y][mx];
      const flip = ch === '>' ? '<' : ch === '<' ? '>' : ch === '/' ? '\\' : ch === '\\' ? '/' : ch; // a mirrored belt runs the other way, a mirror leans the other way (iteration 57)
      if (GROUND.includes(there) || ch === '.') this.setCell(mx, c.y, flip);
    }
    this.hooks.place(ch);
    this.draw();
  }

  private push() {
    this.undo.push(this.map.slice());
    if (this.undo.length > 60) this.undo.shift();
  }

  private doUndo() {
    const m = this.undo.pop();
    if (!m) return;
    this.map = m;
    this.hooks.click();
    this.changed();
  }

  private changed() {
    this.save();
    this.renderUi();
    this.draw();
  }

  draw() {
    if (this.root.hidden) return;
    drawMap(this.cv, this.map, this.hot);
  }

  private renderUi() {
    this.root.querySelectorAll<HTMLButtonElement>('.at-brushes button').forEach((b) => b.classList.toggle('on', b.dataset.ch === this.brush));
    const nameIn = this.root.querySelector<HTMLInputElement>('.at-name input')!;
    if (document.activeElement !== nameIn) nameIn.value = this.name;
    this.root.querySelectorAll<HTMLInputElement>('.at-opts input').forEach((i) => (i.checked = this[i.dataset.o as 'mirror' | 'night' | 'storm' | 'wind' | 'fog']));
    const why = checkAtelier(this.map);
    const lvl = parseLevel({ name: '', map: this.map });
    const st = this.root.querySelector('.at-status')!;
    st.classList.toggle('bad', !!why);
    st.textContent = why ?? `Prête à jouer : ${lvl.enemies.length} tank${lvl.enemies.length > 1 ? 's' : ''} ennemi${lvl.enemies.length > 1 ? 's' : ''}${this.night ? ', de nuit' : ''}${this.storm ? ', sous l’orage' : ''}${this.wind && this.fog ? ', dans une tempête de sable' : `${this.wind ? ', dans le vent' : ''}${this.fog ? ', dans le brouillard' : ''}`}.`;
    this.root.querySelector<HTMLButtonElement>('[data-a="play"]')!.disabled = !!why;
    this.root.querySelector<HTMLButtonElement>('[data-a="undo"]')!.disabled = !this.undo.length;
  }

  private save() {
    try { localStorage.setItem('tanks.atelier', JSON.stringify(this.value())); } catch {}
  }

  private load() {
    try {
      const a = JSON.parse(localStorage.getItem('tanks.atelier') ?? 'null') as AtelierMap | null;
      if (a && Array.isArray(a.map) && a.map.length === H && a.map.every((r) => typeof r === 'string' && r.length === W)) {
        this.map = a.map.slice(); this.name = String(a.name ?? 'Ma mission'); this.night = !!a.night; this.storm = !!a.storm; this.wind = !!a.wind; this.fog = !!a.fog;
      }
    } catch {}
  }

  private stopAnim() {
    if (this.anim) clearInterval(this.anim);
    this.anim = undefined;
  }

  /** For the videos: draw a whole mission cell by cell, brush by brush, as if someone was painting it. */
  animate(a: AtelierMap, ms: number) {
    this.stopAnim();
    const order: { x: number; y: number; ch: string }[] = [];
    const rank = (ch: string) => { const i = '#Ho_=*+12'.indexOf(ch); return i < 0 ? 20 : i; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (a.map[y][x] !== '.') order.push({ x, y, ch: a.map[y][x] });
    order.sort((p, q) => rank(p.ch) - rank(q.ch) || (rank(p.ch) < 5 ? p.y - q.y || p.x - q.x : p.x - q.x));
    this.map = blankMap().map((r) => r.replace(/[12]/g, '.'));
    this.name = '';
    this.night = !!a.night; this.storm = !!a.storm; this.wind = !!a.wind; this.fog = !!a.fog;
    this.renderUi();
    this.draw();
    let k = 0;
    const t0 = performance.now();
    const fullName = a.name;
    this.anim = setInterval(() => {
      // paced by the clock, not by the timer: a busy machine skips frames but still ends on time
      const goal = Math.min(order.length, Math.ceil(((performance.now() - t0) / (ms * 0.8)) * order.length));
      for (let n = 0; k < goal; n++, k++) {
        const c = order[k];
        this.brush = c.ch;
        this.setCell(c.x, c.y, c.ch);
        this.hot = c;
        if (n === 0) this.hooks.place(c.ch);
      }
      this.name = fullName.slice(0, Math.ceil((k / order.length) * fullName.length));
      this.renderUi();
      this.draw();
      if (k >= order.length) { this.hot = undefined; this.name = fullName; this.renderUi(); this.draw(); this.stopAnim(); }
    }, 50);
  }
}
