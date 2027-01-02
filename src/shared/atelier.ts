// The workshop (iteration 14): missions drawn by the players in the browser, shared by link, played in coop online.
// The room checks every map it is sent with `checkAtelier` before playing it: the client's own check is only a courtesy.
import { TOP_MAX } from './toupie';
import { H, W, Tile, isBossKind, type TankKind } from './constants';
import { parseLevel, type LevelDef, type ParsedLevel } from './levels';
import { tunnelAxis } from './physics';
import type { AtelierMap } from './protocol';

/** Lives of a workshop game (no bonus life: it is a single mission). */
export const ATELIER_LIVES = 3;
/** Enemies a workshop mission may hold. */
export const ATELIER_MAX_ENEMIES = 12;
/** Longest mission name. */
export const ATELIER_NAME_MAX = 28;

/** One brush of the workshop palette: the map character it paints and how the editor shows it. */
export interface Brush { ch: string; label: string; group: 'sol' | 'tank' }
export const BRUSHES: Brush[] = [
  { ch: '.', label: 'Sol', group: 'sol' },
  { ch: '#', label: 'Mur', group: 'sol' },
  { ch: 'H', label: 'Mur haut', group: 'sol' },
  { ch: 'o', label: 'Liège', group: 'sol' },
  { ch: '_', label: 'Trou', group: 'sol' },
  { ch: '=', label: 'Tunnel', group: 'sol' },
  { ch: '*', label: 'Portail bleu', group: 'sol' },
  { ch: '+', label: 'Portail rose', group: 'sol' },
  { ch: '1', label: 'Départ 1', group: 'tank' },
  { ch: '2', label: 'Départ 2', group: 'tank' },
  { ch: 'b', label: 'Brun', group: 'tank' },
  { ch: 'a', label: 'Gris', group: 'tank' },
  { ch: 'm', label: 'Turquoise', group: 'tank' },
  { ch: 'y', label: 'Jaune', group: 'tank' },
  { ch: 'p', label: 'Rose', group: 'tank' },
  { ch: 'g', label: 'Vert', group: 'tank' },
  { ch: 'v', label: 'Violet', group: 'tank' },
  { ch: 'w', label: 'Blanc', group: 'tank' },
  { ch: 'k', label: 'Noir', group: 'tank' },
  { ch: 's', label: 'Acier', group: 'tank' },
  { ch: 'c', label: 'Maçon', group: 'tank' },
  { ch: 'X', label: 'Colosse', group: 'tank' },
  { ch: 'D', label: 'Foreur', group: 'tank' },
  { ch: 't', label: 'Pilleur', group: 'tank' },
  // iteration 16: conveyor belts (share-code letters Y, Z, a, b)
  { ch: '>', label: 'Tapis →', group: 'sol' },
  { ch: '<', label: 'Tapis ←', group: 'sol' },
  { ch: '^', label: 'Tapis ↑', group: 'sol' },
  { ch: 'V', label: 'Tapis ↓', group: 'sol' },
  // iteration 18: the third boss (share-code letter c)
  { ch: 'G', label: 'Grondeur', group: 'tank' },
  // iteration 21: ice (share-code letter d)
  { ch: '~', label: 'Glace', group: 'sol' },
  // iteration 22: the Rempart (share-code letter e)
  { ch: 'r', label: 'Rempart', group: 'tank' },
  // iteration 25: the fourth boss (share-code letter f)
  { ch: 'S', label: 'Semeur', group: 'tank' },
  // iteration 27: the Aimant (share-code letter g)
  { ch: 'A', label: 'Aimant', group: 'tank' },
  // iteration 31: the Givré (share-code letter h)
  { ch: 'f', label: 'Givré', group: 'tank' },
  // iteration 33: bridges (share-code letter i)
  { ch: ':', label: 'Pont', group: 'sol' },
  // iteration 34: the Mortier (share-code letter j)
  { ch: 'M', label: 'Mortier', group: 'tank' },
  // iteration 35: the fifth boss (share-code letter k)
  { ch: 'B', label: 'Bombardier', group: 'tank' },
  // iteration 36: sand (share-code letter l)
  { ch: ',', label: 'Sable', group: 'sol' },
  // iteration 40: « Les interrupteurs » (share-code letters m, n, o)
  { ch: '%', label: 'Interrupteur', group: 'sol' },
  { ch: '[', label: 'Barrière rouge', group: 'sol' },
  { ch: ']', label: 'Barrière bleue', group: 'sol' },
  // iteration 41: « La Sauterelle » (share-code letter p)
  { ch: 'h', label: 'Sauterelle', group: 'tank' },
  // iteration 42: « La neige » (share-code letter q)
  { ch: '&', label: 'Neige', group: 'sol' },
  // iteration 47: « Le Veilleur » (share-code letter r)
  { ch: 'L', label: 'Veilleur', group: 'tank' },
  // iteration 48: « Les ponts-levis » (share-code letters s, t)
  { ch: '{', label: 'Pont-levis rouge', group: 'sol' },
  { ch: '}', label: 'Pont-levis bleu', group: 'sol' },
  // iteration 51: « Le Mécano » (share-code letter u)
  { ch: 'R', label: 'Mécano', group: 'tank' },
  // iteration 53: « Les bonshommes de neige » (share-code letter v)
  { ch: '8', label: 'Bonhomme de neige', group: 'sol' },
  // iteration 56: « Le Spectre » (share-code letter w)
  { ch: 'P', label: 'Spectre', group: 'tank' },
  // iteration 57: « Les miroirs » (share-code letters x, y)
  { ch: '/', label: 'Miroir ╱', group: 'sol' },
  { ch: '\\', label: 'Miroir ╲', group: 'sol' },
  // iteration 58: « L’Illusionniste » (share-code letter z, the last one: the next brush needs a longer code)
  { ch: 'I', label: 'Illusionniste', group: 'tank' },
  // iteration 59: « Les sables mouvants » (share code ~A: past z, the letters start again behind a tilde)
  { ch: '@', label: 'Sables mouvants', group: 'sol' },
  // iteration 62: « Les réverbères » (share code ~B)
  { ch: '!', label: 'Réverbère', group: 'sol' },
  // iteration 63: « Les moulins » (share code ~C)
  { ch: 'Y', label: 'Moulin', group: 'sol' },
  // iteration 64: « Le Meunier » (share code ~D)
  { ch: 'F', label: 'Meunier', group: 'tank' },
  // iteration 68: « Le Ferrailleur » (share code ~E)
  { ch: 'E', label: 'Ferrailleur', group: 'tank' },
  // iteration 69: « Les champignons » (share code ~F)
  { ch: 'O', label: 'Champignon', group: 'sol' },
  // iteration 70: « Les paratonnerres » (share code ~G)
  { ch: 'T', label: 'Paratonnerre', group: 'sol' },
  // iteration 71: « L’Artificier » (share code ~H)
  { ch: 'Q', label: 'Artificier', group: 'tank' },
  // iteration 73: « Le phare » (share code ~I)
  { ch: 'Z', label: 'Phare', group: 'sol' },
  // iteration 74: « Le Pêcheur » (share code ~J)
  { ch: 'N', label: 'Pêcheur', group: 'tank' },
  // iteration 77: « Le Quilleur » (share code ~K)
  { ch: 'K', label: 'Quilleur', group: 'tank' },
  // iteration 79: « Les dominos » (share code ~L)
  { ch: '|', label: 'Domino', group: 'sol' },
  // iteration 80: « Le Yo-yo » (share code ~M)
  { ch: 'U', label: 'Yo-yo', group: 'tank' },
  // iteration 83: « Le Castor » (share code ~N)
  { ch: 'C', label: 'Castor', group: 'tank' },
  // iteration 85: « Les haies » (share code ~O)
  { ch: ';', label: 'Haie', group: 'sol' },
  // iteration 86: « Le Jardinier » (share code ~P)
  { ch: 'J', label: 'Jardinier', group: 'tank' },
  // iteration 87: « Les toupies » (share code ~Q)
  { ch: '6', label: 'Toupie', group: 'sol' },
  // iteration 88: « Le Lanceur » (share code ~R)
  { ch: 'W', label: 'Lanceur', group: 'tank' },
  // iteration 90: « Le Kangourou » (share code ~S)
  { ch: 'j', label: 'Kangourou', group: 'tank' },
  // iteration 92: « Le Grand Lanceur », a boss (share code ~T)
  { ch: 'x', label: 'Grand Lanceur', group: 'tank' },
  // iteration 94: « Le Scarabée » (share code ~U)
  { ch: 'e', label: 'Scarabée', group: 'tank' },
  // iteration 97: « La Patineuse » (share code ~V)
  { ch: 'i', label: 'Patineuse', group: 'tank' },
  // iteration 99: « Le Hérisson » (share code ~W)
  { ch: 'd', label: 'Hérisson', group: 'tank' },
  // iteration 100: « La Piñata » (share code ~X)
  { ch: 'u', label: 'Piñata', group: 'tank' },
  // iteration 102: « La Grande Piñata », a boss (share code ~Y)
  { ch: 'n', label: 'Grande Piñata', group: 'tank' },
  // iteration 105: « Le Bonhomme » (share code ~Z)
  { ch: 'l', label: 'Faux bonhomme', group: 'tank' },
  // iteration 107: « Le Grand Bonhomme », a boss (share code ~a)
  { ch: 'q', label: 'Grand Bonhomme', group: 'tank' },
  // iteration 108: « Le Farceur » (share code ~b)
  { ch: 'z', label: 'Farceur', group: 'tank' },
  // iteration 111: « Le Clairon » (share code ~c)
  { ch: '$', label: 'Clairon', group: 'tank' },
  // iteration 114: « Le Souffleur » (share code ~d)
  { ch: ')', label: 'Souffleur', group: 'tank' },
  // iteration 115: « Le Traîneau », a boss (share code ~e)
  { ch: '7', label: 'Traîneau', group: 'tank' },
  // iteration 116: « Le Vitrier » (share code ~f)
  { ch: '9', label: 'Vitrier', group: 'tank' },
  // iteration 118: « Les tonneaux » (share code ~g)
  { ch: '0', label: 'Tonneau', group: 'sol' },
  // iteration 119: « Le Perroquet » (share code ~h)
  { ch: '5', label: 'Perroquet', group: 'tank' },
  // iteration 120: « Le Photographe » (share code ~i)
  { ch: '(', label: 'Photographe', group: 'tank' },
  // iteration 122: « Le Plieur » (share code ~j)
  { ch: '?', label: 'Plieur', group: 'tank' },
  // iteration 124: « Le Coucou », a boss (share code ~k)
  { ch: '-', label: 'Coucou', group: 'tank' },
  // iteration 125: « Les tremplins » (share code ~l)
  { ch: '`', label: 'Tremplin', group: 'sol' },
  // iteration 126: « Le Prisme » (share code ~m)
  { ch: '"', label: 'Prisme', group: 'tank' },
  // iteration 128: « Le Jongleur » (share code ~n)
  { ch: "'", label: 'Jongleur', group: 'tank' },
  // iteration 130: « La Tortue » (share code ~o)
  { ch: '§', label: 'Tortue', group: 'tank' },
  // iteration 131: « La Grande Tortue », a boss (share code ~p)
  { ch: '¶', label: 'Grande Tortue', group: 'tank' },
];
/** The showcase mission of the videos (and a good first example). */
export const ATELIER_SAMPLE: AtelierMap = {
  name: 'La forge de Lou',
  map: [
    '......................',
    '.........HH........y..',
    '...###...HH....###....',
    '...#.............#....',
    '..1.....o....o.....a..',
    '........o_:__o........',
    '###=##..o....o..##=###',
    '......................',
    '..*.......c........*..',
    '......................',
    '###=##..o....o..##=###',
    '........o__:_o........',
    '..2.....o....o.....s..',
    '...#.............#....',
    '...###...HH....###....',
    '.........HH........p..',
    '......................',
  ],
};

const CHARS = BRUSHES.map((b) => b.ch).join('');
/** Share-code letter of a brush: A to Z, then a, b… (iteration 16, older codes only use capitals), then ~A, ~B… (iteration 59). */
const letter = (i: number): string => (i >= 52 ? '~' + letter(i - 52) : String.fromCharCode(i < 26 ? 65 + i : 97 + i - 26));
const brushOf = (l: string): string | undefined => {
  if (l.length > 1) { const k = l.charCodeAt(1); return CHARS[52 + (k >= 97 ? k - 97 + 26 : k - 65)]; }
  const c = l.charCodeAt(0);
  return CHARS[c >= 97 ? c - 97 + 26 : c - 65];
};

/** An empty table with the two starting spots on the left. */
export function blankMap(): string[] {
  const rows = Array.from({ length: H }, () => '.'.repeat(W));
  const put = (x: number, y: number, c: string) => { rows[y] = rows[y].slice(0, x) + c + rows[y].slice(x + 1); };
  put(2, 7, '1');
  put(2, 9, '2');
  return rows;
}

/** Clean a mission name: trimmed, short, without control characters. */
export function cleanName(name: unknown): string {
  return String(name ?? '').replace(/\s+/g, ' ').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, ATELIER_NAME_MAX);
}

/** Why this map cannot be played (in French, for the players), or undefined when it is fine. */
export function checkAtelier(map: unknown): string | undefined {
  if (!Array.isArray(map) || map.length !== H) return 'Carte invalide.';
  for (const row of map) {
    if (typeof row !== 'string' || row.length !== W) return 'Carte invalide.';
    for (const c of row) if (!CHARS.includes(c)) return 'Carte invalide.';
  }
  const all = map.join('');
  const count = (c: string) => all.split(c).length - 1;
  if (count('1') !== 1) return 'Place le départ 1 des joueurs.';
  if (count('2') > 1) return 'Un seul départ 2, s’il te plaît.';
  const lvl = parseLevel({ name: '', map: map as string[] });
  if (!lvl.enemies.length) return 'Ajoute au moins un tank ennemi.';
  if (lvl.enemies.length > ATELIER_MAX_ENEMIES) return `Pas plus de ${ATELIER_MAX_ENEMIES} tanks ennemis.`;
  if (lvl.enemies.filter((e) => isBossKind(e.kind)).length > 1) return 'Un seul boss par mission.';
  if ((lvl.tops?.length ?? 0) > TOP_MAX) return `Pas plus de ${TOP_MAX} toupies.`;
  for (const [c, label] of [['*', 'bleu'], ['+', 'rose']]) {
    const n = count(c);
    if (n !== 0 && n !== 2) return `Il faut exactement deux portails ${label}s (ou aucun).`;
  }
  for (let i = 0; i < lvl.tiles.length; i++) {
    if (lvl.tiles[i] === Tile.Tunnel && tunnelAxis(lvl.tiles, i) < 0) return 'Chaque tunnel doit passer entre deux murs (ou trous), à gauche et à droite ou en haut et en bas.';
  }
  if (count('[') + count(']') > 0 && !count('%')) return 'Des barrières sans interrupteur ne bougeront jamais : ajoute un interrupteur.';
  if (count('{') + count('}') > 0 && !count('%')) return 'Des ponts-levis sans interrupteur ne bougeront jamais : ajoute un interrupteur.';
  // the players must be able to drive somewhere: at least one open cell next to the first spot
  const [sx, sy] = lvl.spawns[0];
  const cx = Math.floor(sx), cy = Math.floor(sy);
  const open = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && !'#Ho_%{8/\\!YOTZ'.includes(map[y][x]); // mirrors (iteration 57) stop tanks too
  if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => open(cx + dx, cy + dy))) return 'Le départ 1 est emmuré : laisse-lui de la place.';
  return undefined;
}

/** The level the room plays for a checked workshop map. */
export function atelierLevel(a: AtelierMap): ParsedLevel {
  return parseLevel({ name: cleanName(a.name) || 'Mission maison', map: a.map, night: !!a.night, storm: !!a.storm, wind: a.wind ? 0 : undefined, fog: a.fog ? 1 : undefined } satisfies LevelDef); // the wind blows to the right (iteration 23)
}

/** Enemy kinds on a map, for the lobby summary. */
export function atelierKinds(map: string[]): TankKind[] {
  return [...new Set(parseLevel({ name: '', map }).enemies.map((e) => e.kind))];
}

// ---------------------------------------------------------------- share codes
// Each cell becomes a letter (A, B, C… in BRUSHES order, then a, b… past Z); a run of identical cells is the letter followed by its length.
// The name goes first, as base64url, then a dot, the cells, and optionally a dot and the weather (n night, s storm, w wind, f fog). The code lives in the link's hash: it never reaches the server.

const b64 = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const unb64 = (s: string) => {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

export function encodeAtelier(a: AtelierMap): string {
  const cells = a.map.join('');
  let out = '';
  for (let i = 0; i < cells.length;) {
    let j = i;
    while (j < cells.length && cells[j] === cells[i]) j++;
    out += letter(CHARS.indexOf(cells[i])) + (j - i > 1 ? String(j - i) : '');
    i = j;
  }
  const flags = (a.night ? 'n' : '') + (a.storm ? 's' : '') + (a.wind ? 'w' : '') + (a.fog ? 'f' : '');
  return `${b64(cleanName(a.name))}.${out}${flags ? '.' + flags : ''}`;
}

export function decodeAtelier(code: string): AtelierMap | undefined {
  try {
    const [head, body, flags = ''] = code.split('.');
    if (body === undefined) return;
    const name = cleanName(unb64(head));
    let cells = '';
    const re = /(~?[A-Za-z])(\d*)/g;
    let m: RegExpExecArray | null;
    let used = 0;
    while ((m = re.exec(body))) {
      const ch = brushOf(m[1]);
      const n = m[2] ? Number(m[2]) : 1;
      if (!ch || n < 1 || cells.length + n > W * H) return;
      cells += ch.repeat(n);
      used += m[0].length;
    }
    if (used !== body.length || cells.length !== W * H) return;
    const map = Array.from({ length: H }, (_, y) => cells.slice(y * W, (y + 1) * W));
    return { name, map, night: flags.includes('n') || undefined, storm: flags.includes('s') || undefined, wind: flags.includes('w') || undefined, fog: flags.includes('f') || undefined };
  } catch {
    return;
  }
}
