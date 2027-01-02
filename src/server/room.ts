import { DurableObject } from 'cloudflare:workers';
import { BOOM_MAX, BOOM_MIN } from '../shared/boomerang';
import META from '../shared/meta.json';
import { BOSS_HP_PER_PLAYER, DT, TICK_RATE, PLAYER_COLORS, SETTLE_MAX, TankKind, Weapon, isCheckpoint, isWeapon, Tile } from '../shared/constants';
import { ATELIER_LIVES, atelierLevel, checkAtelier, cleanName } from '../shared/atelier';
import { applyTwist, DAILY_LIVES, DAILY_STAGES, dailyLevel, dailyTwist, dayNumber } from '../shared/daily';
import { RUSH_DUO_HP, RUSH_DUO_HP_PER_PLAYER, RUSH_LIVES, RUSH_STAGES, rushLevel, rushStageBosses, weekNumber } from '../shared/rush';
import { VERSUS_ARENAS, getMission, nearestFree, versusArena, type ParsedLevel } from '../shared/levels';
import type { AtelierMap, BoardDay, ClientMsg, DailyState, Input, Mode, Phase, PlayerInfo, Results, RushState, ServerMsg } from '../shared/protocol';
import { Game } from '../shared/sim';
import { SHEET_EXTRA, TallyCount, parSeconds, shotBudget } from '../shared/bilan';
import { MAX_RIVALS, RIVAL_LEVELS, RIVAL_NAMES, RIVAL_PREFIX, isRivalId, makeRival, randomWeapon, rivalMode } from '../shared/rivals';
import { canBuy, canBuyAny, killXp, startGalons, TRAINING_SECONDS, XP_CLEAR, XP_PER_GALON, type Progress } from '../shared/skills';
import { HUNT_CRATES, HUNT_ROUND, HUNT_TARGET, huntArena, huntLeader, newHunt } from '../shared/caisses';
import { SIEGE_BREAK, SIEGE_REPAIR, fortMaxHp, isSiegeBossWave, settleWorks, siegeLevel, turretSites } from '../shared/siege';
import { CROWN_HOLD, CROWN_ROUND, CROWN_TARGET, crownArena, crownLeader, newCrown } from '../shared/couronne';
import { PETARD_TARGET, newPetard, petardArena } from '../shared/petard';
import { CHAIR_TARGET, chairArena, newChairs } from '../shared/chaises';
import { HIDE_SAFE, HIDE_TARGET, hideArena, hidePoints, newHide } from '../shared/cachecache';
import { FLIP_ROUND, FLIP_TARGET, flipArena, flipFmt, flipLeader, newFlip } from '../shared/flipper';
import { BILLARD_ROUND, BILLARD_TARGET, billardArena, billardLeader, newBillard } from '../shared/billard';
import { CURL_ROUND, CURL_TARGET, curlArena, newCurling } from '../shared/curling';
import { RALLY_LAPS, RALLY_ROUND, RALLY_TARGET, RALLY_TOTAL, newRally, rallyArena, rallyLeader } from '../shared/rallye';
import { PUZZLE_TARGET, newPuzzle, puzzleArena, puzzleStyle } from '../shared/puzzle';
import { BALLOON_MAX, BALLOON_START, BALLOON_SUDDEN, BALLOON_TARGET, newBalloons } from '../shared/baudruche';
import { PAINT_ROUND, PAINT_TARGET, newPaint, paintArena, paintCounts, paintLeader, paintPct } from '../shared/peinture';
import { BALL_CRATES, BALL_ROUND, BALL_TARGET, ballArena, newBall } from '../shared/ballon';
import { CTF_ROUND, CTF_TARGET, TEAM_NAMES, TEAM_TANK_COLORS, ctfArena, ctfTeam, newFlags } from '../shared/drapeau';
import { COUNCIL_SECONDS, councilVerdict, TAUPE_LIVES, TAUPE_MIN_PLAYERS, TAUPE_STAGES, taupeLevel, VERDICT_SECONDS, type CouncilState, type TaupeResult } from '../shared/taupe';

interface Attachment {
  pid: string;
  name: string;
  color: number;
  joined: number;
  weapon?: Weapon;
  v?: number; // the client's iteration (sent in the socket URL from iteration 10; absent for older tabs)
}

interface Player extends Attachment {
  ws?: WebSocket;
  queue: Input[];
  last: Input;
  ack: number;
  score: number;
  kills: Partial<Record<TankKind, number>>;
  deaths: number;
  ff: number; // teammates destroyed (coop-like modes)
  inGame: boolean;
  prog?: Progress; // coop campaign (iteration 19): experience, galons and skills, for this run
  galonBase: number; // galons given at the start (checkpoint head start)
}

/** An AI rival of the versus mode (iteration 17): scored like a player, driven by the shared AI. */
interface Rival {
  pid: string;
  name: string;
  color: number;
  level: number;
  weapon: Weapon;
  score: number;
  kills: Partial<Record<TankKind, number>>;
  deaths: number;
}
type StoredRival = Pick<Rival, 'pid' | 'name' | 'color' | 'level' | 'weapon'>;

const MAX_PLAYERS = 4;
const VERSUS_TARGET = 5;
/** Modes played in rounds between players and rivals: free-for-all versus, and « Drapeaux » in two teams (iteration 24). */
/** Seconds between the end of a mission (or round) and what comes next: room for « Le ralenti » (iteration 32, was 3.5). */
const END_PAUSE = 4.5;
const pvp = (m: Mode) => m === 'cachecache' || m === 'chaises' || m === 'curling' || m === 'billard' || m === 'baudruche' || m === 'puzzle' || m === 'rallye' || m === 'versus' || m === 'drapeau' || m === 'caisses' || m === 'couronne' || m === 'ballon' || m === 'petard' || m === 'peinture' || m === 'flipper'; // « Le flipper » (iteration 72), « La peinture » (iteration 67), « Le pétard » (iteration 61) too; « La chasse aux caisses » (iteration 37), « La couronne » (iteration 50) and « Le ballon » (iteration 55) too
/** Free-for-all modes played in rounds on the versus arenas: one team per tank. */
const ffa = (m: Mode) => m === 'cachecache' || m === 'chaises' || m === 'curling' || m === 'billard' || m === 'baudruche' || m === 'puzzle' || m === 'rallye' || m === 'versus' || m === 'caisses' || m === 'couronne' || m === 'petard' || m === 'peinture' || m === 'flipper';
/** Modes played in two teams, Bleus against Rouges: « Drapeaux » (iteration 24) and « Le ballon » (iteration 55). */
const teamPlay = (m: Mode) => m === 'drapeau' || m === 'ballon';
const EMPTY_INPUT: Input = { s: 0, mx: 0, my: 0, a: 0, f: 0, m: 0 };

export class Room extends DurableObject<Env> {
  private players = new Map<string, Player>();
  private lastOrder = new Map<string, number>(); // « Suis-moi ! »: when each player last called (iteration 20)
  private rivals: Rival[] = []; // versus rivals (iteration 17) and coop teammates (iteration 20); cleared when the host picks another mode
  private mode: Mode = 'coop';
  private phase: Phase = 'lobby';
  private overShown = false; // the results of the game just over went out to everyone: the wait may be skipped (iteration 30)
  private game?: Game;
  private level?: ParsedLevel;
  private mission = 1;
  private from = 1; // coop: checkpoint the campaign starts at
  private settle = -1; // seconds spent waiting for the last shells once a mission/round is decided (-1: not decided)
  private lives = 3;
  private round = 0;
  /** Versus (iteration 40): each game starts on a random arena of the pool, so the later ones (the switches…) come up too. */
  private arenaBase = 0;
  private tally: TallyCount | undefined; // « Le bilan » (iteration 45): the count of the current mission, all its tries together
  private killedEnemies = new Set<number>(); // enemy indices destroyed in current mission (persist across retries)
  private enemyIndexByTank = new Map<number, number>();
  private enemyHp = new Map<number, number>(); // damage dealt to tough enemies (the boss) sticks across retries
  private phaseTimer = 0;
  private day = 0; // daily challenge: the day the run started (it keeps it past midnight)
  private runTicks = 0; // daily challenge: ticks spent fighting
  private board?: BoardDay; // daily challenge (and « La ronde des boss »): the board once the run is over
  private week = 0; // « La ronde des boss » (iteration 28): the week the run started (it keeps it past Monday)
  private splits: number[] = []; // « La ronde des boss »: fighting time of each stage cleared
  private mole?: string; // mole mode: pid of the hidden saboteur
  private taupeSeed = 0; // mole mode: seed of the stages
  private council?: CouncilState; // mole mode: the vote in progress (or its verdict)
  private votes: Record<string, string> = {}; // mole mode: secret ballots of the council in progress
  private taupeEnd?: TaupeResult; // mole mode: outcome, once the game is over
  private atelier?: AtelierMap; // workshop mode (iteration 14): the mission the host drew, already checked
  private atelierWon = false;
  private teams: [number, number] = [0, 0]; // « Drapeaux »: rounds won by the Bleus and the Rouges
  private caps = new Map<string, number>(); // « Drapeaux »: flags each entrant brought home
  private crates = new Map<string, number>(); // « La chasse aux caisses » (iteration 37): crates each entrant picked up, all rounds
  private gated = new Map<string, number>(); // « Le rallye » (iteration 82): checkpoints each entrant passed, all rounds
  private pots = new Map<string, number>(); // « Le billard » (iteration 106): the points each entrant potted over the game
  private flipped = new Map<string, number>(); // « Le flipper » (iteration 72): the best score each entrant made in a round
  private painted = new Map<string, number>(); // « La peinture » (iteration 67): the best share of the floor each entrant covered in a round (%)
  private passes = new Map<string, number>(); // « Le pétard » (iteration 61): firecrackers each entrant handed over, all rounds
  private finds = new Map<string, number>(); // « Le cache-cache » (iteration 123): hiders each entrant found, all rounds
  private seats = new Map<string, number>(); // « Les chaises musicales » (iteration 117): stools each entrant kept, all rounds
  private fortHp: number | undefined; // « Le siège » (iteration 76): the fort's hit points carried from one wave to the next
  private siegeHeld = 0; // « Le siège »: waves pushed back
  private siegeBoss = 0; // « Le siège »: bosses among them
  private siegeUp: boolean[] = []; // « Les renforts » (iteration 78): the turrets standing around the fort, carried from one wave to the next
  private siegePile = 0; // « Les renforts »: planks in the team's pile
  private reigns = new Map<string, number>(); // « La couronne » (iteration 50): seconds each entrant wore the crown, all rounds
  private bases?: [number, number][]; // « Drapeaux »: the bases of the round
  private roundWin = 0; // « Drapeaux »: the team that took the last round
  private training = new Set<string>(); // coop, end of a mission: players still picking skills (iteration 19)
  private loop?: ReturnType<typeof setInterval>;
  private roomCode = '';

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    // rehydrate after hibernation (lobby only: games keep the object awake through the interval)
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment() as Attachment | null;
      if (att) this.players.set(att.pid, this.makePlayer(att, ws));
    }
    ctx.blockConcurrencyWhile(async () => {
      this.mode = (await ctx.storage.get<Mode>('mode')) ?? 'coop';
      this.roomCode = (await ctx.storage.get<string>('code')) ?? '';
      this.atelier = await ctx.storage.get<AtelierMap>('atelier');
      const stored = (await ctx.storage.get<StoredRival[]>('rivals')) ?? [];
      this.rivals = rivalMode(this.mode) ? stored.slice(0, MAX_RIVALS).map((r) => ({ ...r, score: 0, kills: {}, deaths: 0 })) : [];
    });
  }

  private makePlayer(att: Attachment, ws?: WebSocket): Player {
    return { ...att, ws, queue: [], last: { ...EMPTY_INPUT }, ack: 0, score: 0, kills: {}, deaths: 0, ff: 0, inGame: false, galonBase: 0 };
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('expected websocket', { status: 426 });
    const asked = (url.searchParams.get('pid') ?? '').slice(0, 64);
    const pid = asked && !isRivalId(asked) ? asked : crypto.randomUUID(); // rival ids are the room's own
    const code = url.searchParams.get('room') ?? '';
    if (code && !this.roomCode) {
      this.roomCode = code;
      await this.ctx.storage.put('code', code);
    }
    const existing = this.players.get(pid);
    if (!existing && this.connectedCount() >= MAX_PLAYERS) {
      return new Response('room full', { status: 403 });
    }
    const pair = new WebSocketPair();
    const [client, server] = [pair[0], pair[1]];
    this.ctx.acceptWebSocket(server);
    const v = Math.floor(Number(url.searchParams.get('v'))) || undefined;
    const att: Attachment = existing
      ? { pid, name: existing.name, color: existing.color, joined: existing.joined, weapon: existing.weapon, v }
      : { pid, name: 'Joueur', color: this.freeColor(), joined: Date.now(), v };
    server.serializeAttachment(att);
    if (existing) {
      try { existing.ws?.close(4000, 'replaced'); } catch {}
      existing.ws = server;
      existing.v = v;
      // a reloaded tab numbers its inputs from 1 again: forget the old count, or every input would be ignored
      // as already seen (players found their tank frozen after reloading mid-game)
      existing.ack = 0;
      existing.queue = [];
    } else {
      this.players.set(pid, this.makePlayer(att, server));
    }
    // a newcomer takes the seat of a rival (in the lobby; during a game, they watch and the rival leaves afterwards)
    if (this.phase === 'lobby') this.trimRivals();
    this.send(server, { t: 'welcome', id: pid, room: this.roomCode, v: META.iteration });
    // a tab opened before iteration 10 does not say its version: tell it to reload (it shows errors as a message)
    if (!v) this.send(server, { t: 'error', msg: 'Une nouvelle version de Tanks! est en ligne : recharge la page.' });
    this.broadcastLobby();
    if (this.game && this.level) this.sendLevel(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  private saveAttachment(p: Player, ws: WebSocket) {
    ws.serializeAttachment({ pid: p.pid, name: p.name, color: p.color, joined: p.joined, weapon: p.weapon, v: p.v } satisfies Attachment);
  }

  private connectedCount() {
    let n = 0;
    for (const p of this.players.values()) if (p.ws) n++;
    return n;
  }

  private freeColor() {
    const used = new Set([...this.players.values(), ...this.rivals].map((p) => p.color));
    return PLAYER_COLORS.find((c) => !used.has(c)) ?? PLAYER_COLORS[0];
  }

  private playerFor(ws: WebSocket): Player | undefined {
    const att = ws.deserializeAttachment() as Attachment | null;
    if (!att) return;
    let p = this.players.get(att.pid);
    if (!p) {
      p = this.makePlayer(att, ws);
      this.players.set(att.pid, p);
    }
    p.ws = ws;
    return p;
  }

  private hostId(): string | undefined {
    let best: Player | undefined;
    for (const p of this.players.values()) if (p.ws && (!best || p.joined < best.joined)) best = p;
    return best?.pid;
  }

  async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer) {
    if (typeof raw !== 'string' || raw.length > 4096) return;
    const p = this.playerFor(ws);
    if (!p) return;
    let msg: ClientMsg;
    try { msg = JSON.parse(raw); } catch { return; }
    switch (msg.t) {
      case 'hello': {
        p.name = String(msg.name ?? '').trim().slice(0, 16) || 'Joueur';
        const wanted = Number(msg.color);
        const taken = [...this.players.values()].some((o) => o !== p && o.ws && o.color === wanted);
        if (PLAYER_COLORS.includes(wanted) && !taken) {
          p.color = wanted;
          // a rival wearing that colour hands it over (it only wears it to tell the tanks apart)
          for (const r of this.rivals) if (r.color === wanted) r.color = this.freeColor();
          void this.saveRivals();
        }
        this.saveAttachment(p, ws);
        this.broadcastLobby();
        break;
      }
      case 'arm':
        if (isWeapon(msg.w)) {
          p.weapon = msg.w;
          this.saveAttachment(p, ws);
          this.broadcastLobby();
        }
        break;
      case 'from':
        if (p.pid === this.hostId() && this.phase === 'lobby' && isCheckpoint(Number(msg.n))) {
          this.from = Number(msg.n);
          this.broadcastLobby();
        }
        break;
      case 'mode':
        if (p.pid === this.hostId() && this.phase === 'lobby' && (msg.mode === 'coop' || msg.mode === 'versus' || msg.mode === 'daily' || msg.mode === 'taupe' || msg.mode === 'atelier' || msg.mode === 'drapeau' || msg.mode === 'rush' || msg.mode === 'caisses' || msg.mode === 'couronne' || msg.mode === 'ballon' || msg.mode === 'petard' || msg.mode === 'peinture' || msg.mode === 'flipper' || msg.mode === 'siege' || msg.mode === 'rallye' || msg.mode === 'puzzle' || msg.mode === 'baudruche' || msg.mode === 'billard' || msg.mode === 'curling' || msg.mode === 'chaises' || msg.mode === 'cachecache')) {
          this.mode = msg.mode;
          if (!rivalMode(this.mode)) this.rivals = [];
          await this.ctx.storage.put('mode', this.mode);
          await this.saveRivals();
          this.broadcastLobby();
        }
        break;
      case 'atelier': {
        if (p.pid !== this.hostId() || this.phase !== 'lobby') break;
        const why = checkAtelier(msg.map);
        if (why) { this.send(ws, { t: 'error', msg: `Atelier : ${why}` }); break; }
        this.atelier = { name: cleanName(msg.name) || 'Mission maison', map: (msg.map as string[]).slice(), night: msg.night === true || undefined, storm: msg.storm === true || undefined, wind: msg.wind === true || undefined, fog: msg.fog === true || undefined };
        this.mode = 'atelier';
        this.rivals = [];
        void this.saveRivals();
        await this.ctx.storage.put('atelier', this.atelier);
        await this.ctx.storage.put('mode', this.mode);
        this.broadcastLobby();
        break;
      }
      case 'rival':
        if (p.pid === this.hostId() && this.phase === 'lobby' && rivalMode(this.mode)) this.onRival(msg.op, String(msg.id ?? ''));
        break;
      case 'skill':
        this.onSkill(p, Math.floor(Number(msg.b)));
        break;
      case 'order': {
        // « Suis-moi ! » (iteration 20): the AI teammates come to the caller's tank (once a second at most)
        if ((this.mode !== 'coop' && this.mode !== 'siege') || this.phase !== 'playing' || !this.game) break;
        const now = Date.now();
        if (now - (this.lastOrder.get(p.pid) ?? 0) < 1000) break;
        this.lastOrder.set(p.pid, now);
        const me = this.game.tanks.find((t) => t.pid === p.pid && t.alive);
        if (me) this.game.rally(me);
        break;
      }
      case 'vote':
        this.onVote(p, String(msg.who ?? ''));
        break;
      case 'start':
        if (p.pid === this.hostId() && this.phase === 'lobby') this.startGame();
        break;
      case 'stop':
        if (p.pid === this.hostId() && this.phase !== 'lobby') this.endToLobby();
        // the game is over and everyone has the results (iteration 30, players asked for it): anyone may skip the wait
        else if (this.phase === 'gameover' && this.overShown && p.inGame) this.endToLobby();
        break;
      case 'again':
        // « Rejouer » (iteration 30): the host starts the same mode again straight from the results
        if (p.pid === this.hostId() && (this.phase === 'lobby' || this.phase === 'gameover' && this.overShown)) {
          if (this.phase !== 'lobby') this.endToLobby();
          this.startGame();
        }
        break;
      case 'emote': {
        // « Les bulles » (iteration 30): a quick-chat line above the sender's tank, picked from a fixed list
        const me = this.game?.tanks.find((t) => t.pid === p.pid);
        if (me && this.game && this.phase !== 'lobby') this.game.emote(me, Math.floor(Number(msg.n)));
        break;
      }
      case 'in':
        if (Array.isArray(msg.i)) {
          for (const i of msg.i.slice(0, 8)) {
            if (typeof i?.s !== 'number' || i.s <= p.ack || p.queue.some((q) => q.s === i.s)) continue;
            p.queue.push({
              s: i.s,
              mx: clamp(+i.mx || 0, -1, 1),
              my: clamp(+i.my || 0, -1, 1),
              a: Number.isFinite(+i.a) ? +i.a : 0,
              f: i.f ? 1 : 0,
              m: i.m ? 1 : 0,
              d: typeof i.d === 'number' && Number.isFinite(i.d) ? clamp(i.d, BOOM_MIN, BOOM_MAX) : undefined, // « Le Boomerang » (iteration 89)
            });
          }
          p.queue.sort((a, b) => a.s - b.s);
        }
        break;
      case 'ping':
        this.send(ws, { t: 'pong', c: msg.c });
        break;
    }
  }

  async webSocketClose(ws: WebSocket, code: number) {
    this.dropSocket(ws);
    try { ws.close(code === 1005 ? 1000 : code, 'bye'); } catch {}
  }

  async webSocketError(ws: WebSocket) {
    this.dropSocket(ws);
  }

  private dropSocket(ws: WebSocket) {
    for (const p of this.players.values()) {
      if (p.ws === ws) {
        p.ws = undefined;
        // drop the player for good if they are not part of a running game
        if (!p.inGame || this.phase === 'lobby') this.players.delete(p.pid);
      }
    }
    if (this.connectedCount() === 0) {
      this.stopLoop();
      this.phase = 'lobby';
      this.game = undefined;
      this.players.clear();
      return;
    }
    this.broadcastLobby();
  }

  // ---------------------------------------------------------------- versus rivals (iteration 17)

  private onRival(op: string, id: string) {
    if (op === 'add') {
      if (this.rivals.length >= MAX_RIVALS || this.connectedCount() + this.rivals.length >= MAX_PLAYERS) return;
      const taken = new Set([...[...this.players.values()].map((p) => p.name), ...this.rivals.map((r) => r.name)]);
      const names = RIVAL_NAMES.filter((n) => !taken.has(n));
      const name = names[Math.floor(Math.random() * names.length)] ?? `Robot ${this.rivals.length + 1}`;
      let k = 1;
      while (this.rivals.some((r) => r.pid === RIVAL_PREFIX + k)) k++;
      // a new rival copies the level of the last one (the host usually wants them all alike)
      const level = this.rivals.length ? this.rivals[this.rivals.length - 1].level : 1;
      this.rivals.push({ pid: RIVAL_PREFIX + k, name, color: this.freeColor(), level, weapon: randomWeapon(), score: 0, kills: {}, deaths: 0 });
    } else if (op === 'del') {
      this.rivals = this.rivals.filter((r) => r.pid !== id);
    } else if (op === 'lvl') {
      const r = this.rivals.find((o) => o.pid === id);
      if (r) r.level = (r.level + 1) % RIVAL_LEVELS.length;
    } else return;
    void this.saveRivals();
    this.broadcastLobby();
  }

  /** Never more than 4 tanks: rivals give their seat to players. */
  private trimRivals() {
    const room = Math.max(0, MAX_PLAYERS - this.connectedCount());
    if (this.rivals.length > room) {
      this.rivals = this.rivals.slice(0, room);
      void this.saveRivals();
    }
  }

  private async saveRivals() {
    const list: StoredRival[] = this.rivals.map(({ pid, name, color, level, weapon }) => ({ pid, name, color, level, weapon }));
    try { await this.ctx.storage.put('rivals', list); } catch {}
  }

  /** A player or a rival, by id (scores, kills and round wins are counted the same way). */
  private entrant(pid: string | undefined): { score: number; kills: Partial<Record<TankKind, number>>; deaths: number; name: string } | undefined {
    if (!pid) return undefined;
    return this.players.get(pid) ?? this.rivals.find((r) => r.pid === pid);
  }

  /** The AI tanks that play this mode: rivals in versus, teammates in the coop campaign (iteration 20). */
  private versusRivals() {
    return rivalMode(this.mode) ? this.rivals : [];
  }

  // ---------------------------------------------------------------- game flow

  private startGame() {
    const active = [...this.players.values()].filter((p) => p.ws);
    if (pvp(this.mode) && active.length + this.versusRivals().length < 2) {
      for (const p of active) this.send(p.ws!, { t: 'error', msg: this.mode === 'drapeau' ? 'Il faut au moins 2 tanks pour jouer aux drapeaux : invite un ami ou ajoute un rival.' : this.mode === 'caisses' ? 'Il faut au moins 2 tanks pour la chasse aux caisses : invite un ami ou ajoute un rival.' : this.mode === 'couronne' ? 'Il faut au moins 2 tanks pour se disputer la couronne : invite un ami ou ajoute un rival.' : this.mode === 'ballon' ? 'Il faut au moins 2 tanks pour jouer au ballon : invite un ami ou ajoute un rival.' : this.mode === 'petard' ? 'Il faut au moins 2 tanks pour se refiler le pétard : invite un ami ou ajoute un rival.' : this.mode === 'peinture' ? 'Il faut au moins 2 tanks pour la peinture : invite un ami ou ajoute un rival.' : this.mode === 'flipper' ? 'Il faut au moins 2 tanks pour jouer au flipper : invite un ami ou ajoute un rival.' : this.mode === 'rallye' ? 'Il faut au moins 2 tanks pour faire la course : invite un ami ou ajoute un rival.' : this.mode === 'baudruche' ? 'Il faut au moins 2 tanks pour jouer aux baudruches : invite un ami ou ajoute un rival.' : this.mode === 'billard' ? 'Il faut au moins 2 tanks pour jouer au billard : invite un ami ou ajoute un rival.' : this.mode === 'curling' ? 'Il faut au moins 2 tanks pour jouer au curling : invite un ami ou ajoute un rival.' : this.mode === 'chaises' ? 'Il faut au moins 2 tanks pour les chaises musicales : invite un ami ou ajoute un rival.' : this.mode === 'cachecache' ? 'Il faut au moins 2 tanks pour jouer à cache-cache : invite un ami ou ajoute un rival.' : this.mode === 'puzzle' ? 'Il faut au moins 2 tanks pour jouer au puzzle : invite un ami ou ajoute un rival.' : 'Il faut au moins 2 tanks pour le mode versus : invite un ami ou ajoute un rival.' });
      return;
    }
    if (this.mode === 'atelier' && !this.atelier) {
      for (const p of active) this.send(p.ws!, { t: 'error', msg: 'L’hôte doit d’abord dessiner une mission dans l’atelier.' });
      return;
    }
    if (this.mode === 'taupe' && active.length < TAUPE_MIN_PLAYERS) {
      for (const p of active) this.send(p.ws!, { t: 'error', msg: `Il faut au moins ${TAUPE_MIN_PLAYERS} joueurs pour démasquer une taupe.` });
      return;
    }
    for (const p of this.players.values()) {
      p.score = 0; p.kills = {}; p.deaths = 0; p.ff = 0; p.inGame = !!p.ws;
      p.prog = undefined; // the skill tree starts over with every campaign
    }
    this.training.clear();
    for (const r of this.rivals) { r.score = 0; r.kills = {}; r.deaths = 0; }
    this.mission = this.mode === 'coop' ? this.from : 1;
    this.lives = this.mode === 'daily' ? DAILY_LIVES : this.mode === 'rush' ? RUSH_LIVES : this.mode === 'taupe' ? TAUPE_LIVES : this.mode === 'atelier' ? ATELIER_LIVES : this.mode === 'siege' ? 1 : 3; // « Le siège » (iteration 76): only the fort counts
    this.atelierWon = false;
    this.mole = this.mode === 'taupe' ? active[Math.floor(Math.random() * active.length)].pid : undefined;
    this.taupeSeed = (Math.random() * 2 ** 31) >>> 0;
    this.council = undefined;
    this.taupeEnd = undefined;
    this.round = 0;
    this.arenaBase = Math.floor(Math.random() * VERSUS_ARENAS);
    this.teams = [0, 0];
    this.caps.clear();
    this.crates.clear();
    this.reigns.clear();
    this.passes.clear();
    this.seats.clear();
    this.finds.clear();
    this.painted.clear();
    this.flipped.clear();
    this.pots.clear();
    this.gated.clear();
    this.fortHp = undefined;
    this.siegeHeld = this.siegeBoss = 0;
    this.siegeUp = [];
    this.siegePile = 0;
    this.day = dayNumber();
    this.week = weekNumber(this.day);
    this.splits = [];
    this.runTicks = 0;
    this.board = undefined;
    this.killedEnemies.clear();
    this.enemyHp.clear();
    this.tally = undefined;
    this.loadStage();
    this.startLoop();
  }

  private loadStage() {
    const participants = [...this.players.values()].filter((p) => p.ws).sort((a, b) => a.joined - b.joined);
    for (const p of participants) {
      p.inGame = true;
      if (this.mode === 'coop' && !p.prog) {
        // a newcomer to the campaign (at the start, or joining later): the head start of the mission they arrive at
        p.galonBase = startGalons(this.mission);
        p.prog = { xp: 0, g: p.galonBase, r: [0, 0, 0] };
      }
    }
    this.training.clear();
    this.level = this.mode === 'coop' ? getMission(this.mission)
      : this.mode === 'daily' ? dailyLevel(this.day, this.mission)
      : this.mode === 'rush' ? rushLevel(this.week, this.mission)
      : this.mode === 'taupe' ? taupeLevel(this.taupeSeed, this.mission)
      : this.mode === 'atelier' && this.atelier ? atelierLevel(this.atelier)
      : this.mode === 'drapeau' ? ctfArena(this.round)
      : this.mode === 'caisses' ? huntArena(this.round)
      : this.mode === 'couronne' ? crownArena(this.round)
      : this.mode === 'ballon' ? ballArena(this.round)
      : this.mode === 'petard' ? petardArena(this.arenaBase + this.round)
      : this.mode === 'chaises' ? chairArena(this.arenaBase + this.round)
      : this.mode === 'cachecache' ? hideArena(this.arenaBase + this.round)
      : this.mode === 'peinture' ? paintArena(this.arenaBase + this.round)
      : this.mode === 'flipper' ? flipArena(this.arenaBase + this.round)
      : this.mode === 'billard' ? billardArena(this.arenaBase + this.round)
      : this.mode === 'curling' ? curlArena(this.arenaBase + this.round)
      : this.mode === 'rallye' ? rallyArena(this.arenaBase + this.round)
      : this.mode === 'puzzle' ? puzzleArena(this.arenaBase + this.round)
      : this.mode === 'siege' ? siegeLevel(this.mission)
      : versusArena(this.arenaBase + this.round);
    this.bases = this.mode === 'drapeau' ? (this.level as ReturnType<typeof ctfArena>).bases : undefined;
    this.council = undefined;
    const game = new Game(this.level.tiles, this.level.belts);
    game.setRail(this.level.rail); // « Le Tortillard » (iteration 49), before its train is put on the table
    game.setTops(this.level.tops); // « Les toupies » (iteration 87)
    const spawns = this.level.spawns.slice();
    const used: [number, number][] = [];
    const rivals = this.versusRivals().slice(0, Math.max(0, MAX_PLAYERS - participants.length));
    const entrants: { pid: string; name: string; color: number; weapon?: Weapon; rival?: number; player?: Player }[] = [
      ...participants.map((p) => ({ pid: p.pid, name: p.name, color: p.color, weapon: p.weapon, player: p })),
      ...rivals.map((r) => ({ pid: r.pid, name: r.name, color: r.color, weapon: r.weapon, rival: r.level })),
    ];
    entrants.forEach((p, i) => {
      let pos: [number, number];
      if (spawns[i]) pos = spawns[i];
      else {
        const base = spawns[i % Math.max(1, spawns.length)] ?? [2.5, 8.5];
        pos = nearestFree(this.level!.tiles, Math.floor(base[0]), Math.floor(base[1]) + (i >= 2 ? 2 : -2), [...spawns, ...used]);
      }
      used.push(pos);
      const team = ffa(this.mode) ? i + 1 : teamPlay(this.mode) ? ctfTeam(i) : 0;
      // « Drapeaux »: tanks wear their team's colours (blue and cyan, red and orange)
      const color = teamPlay(this.mode) ? TEAM_TANK_COLORS[team - 1][Math.floor(i / 2) % 2] : p.color;
      const t = game.addTank('player', team, pos[0], pos[1], color, p.pid, p.name);
      game.arm(t, this.mode === 'curling' && p.rival !== undefined ? 'canon' : p.weapon ?? 'canon'); // « Le curling » (iteration 109): the rivals play the stones with the plain canon
      if (this.mode === 'coop' && p.player?.prog) game.train(t, p.player.prog.r);
      if (pvp(this.mode)) {
        t.body = t.turret = Math.atan2(8.5 - pos[1], 11 - pos[0]);
      }
      if (p.rival !== undefined) {
        makeRival(game, t, p.rival);
      }
      if (p.player) {
        p.player.queue = [];
        p.player.last = { ...EMPTY_INPUT, a: t.turret };
      }
    });
    this.enemyIndexByTank.clear();
    this.level.enemies.forEach((e, idx) => {
      if (this.killedEnemies.has(idx)) return;
      const t = game.addTank(e.kind, 99, e.x, e.y, 0);
      if (t.maxHp > 1) {
        // only the boss grows tougher with a crowd; steel tanks always have their two hits
        const crowd = Math.max(0, participants.length + rivals.length - 1); // teammates count too
        const duo = this.mode === 'rush' && this.mission >= RUSH_STAGES; // « La ronde des boss »: the finale's two bosses are lighter
        const max = !t.boss ? t.maxHp : duo ? RUSH_DUO_HP + RUSH_DUO_HP_PER_PLAYER * crowd : t.maxHp + BOSS_HP_PER_PLAYER * crowd;
        game.setHp(t, this.enemyHp.get(idx) ?? max, max);
      }
      this.enemyIndexByTank.set(t.id, idx);
    });
    if (this.mode === 'siege') {
      // « Le siège » (iteration 76): the fort in the middle, as tough as the crowd defending it, with what it kept of the last wave
      const [fx, fy] = (this.level as ReturnType<typeof siegeLevel>).fort;
      const fort = game.addTank('fort', 0, fx, fy, 0);
      const max = fortMaxHp(participants.length + rivals.length);
      game.setHp(fort, Math.min(max, this.fortHp ?? max), max);
      game.siege = true;
      game.siegeWorks(turretSites(game.tiles, [fx, fy], [...spawns, ...used]), this.siegeUp, this.siegePile); // « Les renforts » (iteration 78)
    }
    game.bonusOn = true;
    game.night = !!this.level.night;
    game.storm = !!this.level.storm;
    game.wind = this.level.wind;
    game.fog = this.level.fog;
    game.blizzard = !!this.level.blizzard; // « Le blizzard » (iteration 54)
    if (pvp(this.mode)) { game.bonusNext = 5; game.bonusEvery = [8, 12]; }
    if (this.level.crates?.length && !pvp(this.mode)) { game.bonusKinds = this.level.crates; game.bonusNext = 3; game.bonusEvery = [7, 10]; } // a mission's own crates (iteration 52)
    if (this.bases) game.flags = newFlags(this.bases);
    if (this.mode === 'caisses') {
      game.hunt = newHunt();
      game.bonusNext = HUNT_CRATES.first; game.bonusEvery = HUNT_CRATES.every; game.bonusCap = HUNT_CRATES.cap;
    }
    if (this.mode === 'couronne') {
      const [cx, cy] = (this.level as ReturnType<typeof crownArena>).crown;
      game.crown = newCrown(cx, cy);
    }
    if (this.mode === 'petard') { // « Le pétard » (iteration 61): no « Gel » nor remote mines (shells only daze anyway)
      game.petard = newPetard();
      game.bonusKinds = ['shield', 'bounce', 'fan', 'heavy'];
    }
    if (this.mode === 'chaises') { // « Les chaises musicales » (iteration 117): no « Gel » (a frozen tank could not reach a stool), nor remote mines
      game.chairs = newChairs();
      game.bonusKinds = ['shield', 'turbo', 'bounce', 'fan'];
    }
    if (this.mode === 'cachecache') { // « Le cache-cache » (iteration 123): the seeker changes every round; a few crates to run for (no « Gel »: shells only daze anyway)
      game.hide = newHide(this.round);
      game.bonusKinds = ['shield', 'turbo'];
      game.bonusNext = 12; game.bonusEvery = [12, 16];
    }
    if (this.mode === 'peinture') { // « La peinture » (iteration 67): the floor starts bare; no « Gel » (it would end a round in silence)
      game.paint = newPaint(game.tiles);
      game.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    }
    if (this.mode === 'flipper') { // « Le flipper » (iteration 72): extra bounces are welcome, a « Gel » would end a round in silence
      game.flip = newFlip(game.tiles);
      game.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    }
    if (this.mode === 'billard') { // « Le billard » (iteration 106): the rack in the middle; no « Gel » nor magnet (a round would stall)
      game.billard = newBillard(game.tiles, 900000);
      game.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    }
    if (this.mode === 'curling') { // « Le curling » (iteration 109): three stones in front of every tank; no « Gel » nor magnet either
      game.billard = newCurling(game.tiles, game.tanks.filter((t) => t.kind === 'player'), 900000);
      game.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    }
    if (this.mode === 'rallye') { // « Le rallye » (iteration 82): the four arches; the turbo is the crate of a race (a « Gel » would stop it dead)
      game.race = newRally((this.level as ReturnType<typeof rallyArena>).gates);
      game.bonusKinds = ['turbo', 'turbo', 'shield', 'bounce', 'fan', 'heavy'];
    }
    if (this.mode === 'puzzle') { // « Le puzzle » (iteration 91): the pieces come loose; no « Gel » (a frozen tank on a loose piece could do nothing)
      game.puzzle = newPuzzle(this.arenaBase + this.round);
      game.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy'];
    }
    if (this.mode === 'baudruche') { // « Les baudruches » (iteration 98): three balloons on every tank; no « Gel » nor yo-yo (shells cut the strings)
      game.balloons = newBalloons();
      for (const t of game.tanks) if (t.kind === 'player') game.setHp(t, BALLOON_START, BALLOON_MAX);
      game.bonusKinds = ['shield', 'turbo', 'bounce', 'fan', 'heavy', 'ghost'];
    }
    if (this.mode === 'ballon') { game.ball = newBall(); game.bonusKinds = BALL_CRATES; } // « Le ballon » (iteration 55): on the kick-off spot (iteration 104: no magnet, it would keep a goal shut)
    if (this.mode === 'daily') applyTwist(game, dailyTwist(this.day));
    // « La relève » (iteration 66): in the campaign and the workshop's missions, a teammate can put a wreck back on its tracks
    game.rescue = this.mode === 'coop' || this.mode === 'atelier';
    game.onRescue = (_t, by) => {
      if (this.tally && this.phase === 'playing') this.tally.up++;
      if (this.mode === 'coop' && by.pid) this.addXp(this.players.get(by.pid), 2);
    };
    game.onFlak = (by) => { // « Le ball-trap » (iteration 96): a cannonball shot down in flight
      if (by.kind !== 'player') return;
      if (this.tally && this.phase === 'playing') this.tally.flak++;
      if (this.mode === 'coop' && by.pid) this.addXp(this.players.get(by.pid), 1);
    };
    game.onRepel = (t) => { if (t.kind === 'player' && this.tally && this.phase === 'playing') this.tally.repel++; }; // « L’Aimant de poche » (iteration 104)
    game.onBrolly = (t) => { if (t.kind === 'player' && this.tally && this.phase === 'playing') this.tally.brolly++; }; // « Le Parapluie » (iteration 110)
    game.onKill = (victim, killer) => this.onKill(victim, killer);
    game.onRevive = (t) => { // « Le Mécano » (iteration 51): a repaired enemy is no longer destroyed for the next try
      const idx = this.enemyIndexByTank.get(t.id);
      if (idx !== undefined) this.killedEnemies.delete(idx);
    };
    if (pvp(this.mode) || this.mode === 'siege') this.tally = undefined; // « Le siège »: the waves follow each other, no sheet
    else if (!this.tally || this.tally.mission !== this.mission) {
      // a new mission (not a retry): its par time and its shell budget, from the tanks as they stand now
      const foes = game.tanks.filter((t) => t.team === 99);
      this.tally = new TallyCount(this.mission, parSeconds(foes.map((t) => ({ boss: !!t.boss }))), shotBudget(foes.reduce((n, t) => n + t.maxHp, 0), participants.length));
    }
    this.game = game;
    this.setPhase('intro', 3);
    this.lastEnemyCount = -1;
    this.settle = -1;
    for (const p of this.players.values()) if (p.ws) this.sendLevel(p.ws);
  }

  private sendLevel(ws: WebSocket) {
    if (!this.game || !this.level) return;
    const att = ws.deserializeAttachment() as Attachment | null;
    let tanks = this.game.tankInfos();
    // tabs older than iteration 10 don't know the steel tank: they draw a grey one instead of crashing
    if (!att?.v) tanks = tanks.map((t) => (t.kind === 'steel' || t.kind === 'mason' || t.kind === 'thief' || t.kind === 'rampart' || t.kind === 'magnet' ? { ...t, kind: 'ash' } : t.kind === 'drill' || t.kind === 'thunder' || t.kind === 'sower' ? { ...t, kind: 'boss' } : t));
    // and tabs older than iteration 22 draw the Rempart as a plain grey tank (without its shield)
    else if (att.v < 22) tanks = tanks.map((t) => (t.kind === 'rampart' || t.kind === 'magnet' ? { ...t, kind: 'ash' } : t.kind === 'sower' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 25 draw the Semeur as a Colosse (its seeds look like plain mines to them)
    else if (att.v < 25) tanks = tanks.map((t) => (t.kind === 'sower' ? { ...t, kind: 'boss' } : t.kind === 'magnet' ? { ...t, kind: 'ash' } : t));
    // and tabs older than iteration 27 draw the Aimant as a plain grey tank (its field and its catches are not shown)
    else if (att.v < 27) tanks = tanks.map((t) => (t.kind === 'magnet' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 31 draw the Givré as a plain grey tank (its frost is not shown, they just see tanks slide)
    if (!att?.v || att.v < 31) tanks = tanks.map((t) => (t.kind === 'frost' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 34 draw the Mortier as a brown turret (its cannonballs are not shown, they just see the blasts)
    if (!att?.v || att.v < 34) tanks = tanks.map((t) => (t.kind === 'mortar' ? { ...t, kind: 'brown' } : t));
    // tabs older than iteration 35 draw the Bombardier as a Colosse (its rows of cannonballs show as plain ones)
    if (!att?.v || att.v < 35) tanks = tanks.map((t) => (t.kind === 'bombard' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 41 draw the Sauterelle as a plain grey tank (it just seems to glide over the walls)
    if (!att?.v || att.v < 41) tanks = tanks.map((t) => (t.kind === 'hopper' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 47 draw the Veilleur as a plain brown tank (it never moves either, its beam just does not show)
    if (!att?.v || att.v < 47) tanks = tanks.map((t) => (t.kind === 'watcher' ? { ...t, kind: 'brown' } : t));
    // tabs older than iteration 51 draw the Mécano as a plain grey tank (its wrecks just come back to life)
    if (!att?.v || att.v < 51) tanks = tanks.map((t) => (t.kind === 'mechanic' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 56 draw the Spectre as a plain grey tank (its ghost shells already show since iteration 52)
    if (!att?.v || att.v < 56) tanks = tanks.map((t) => (t.kind === 'spectre' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 58 draw the Illusionniste as a pink tank (its mirages do not show, their shells look real)
    if (!att?.v || att.v < 58) tanks = tanks.map((t) => (t.kind === 'conjurer' ? { ...t, kind: 'pink' } : t));
    // tabs older than iteration 68 draw the Ferrailleur as a plain grey tank (the mines it carries simply vanish and come back)
    if (!att?.v || att.v < 68) tanks = tanks.map((t) => (t.kind === 'scrap' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 74 draw the Pêcheur as a plain grey tank (its nets fly as shells, a caught tank sits in an ice cube)
    if (!att?.v || att.v < 74) tanks = tanks.map((t) => (t.kind === 'fisher' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 80 draw the Yo-yo as a plain grey tank (its yo-yo flies as a plain shell)
    if (!att?.v || att.v < 80) tanks = tanks.map((t) => (t.kind === 'yoyo' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 83 draw the Castor as a plain grey tank (the cork it gnaws simply vanishes, as under a mine)
    if (!att?.v || att.v < 83) tanks = tanks.map((t) => (t.kind === 'beaver' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 86 draw the Jardinier as a plain grey tank (its saplings only appear when they are grown)
    if (!att?.v || att.v < 86) tanks = tanks.map((t) => (t.kind === 'gardener' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 88 draw the Lanceur as a plain grey tank (its tops spin as the level's do)
    if (!att?.v || att.v < 88) tanks = tanks.map((t) => (t.kind === 'launcher' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 90 draw the Kangourou as a plain grey tank (its boomerangs fly as they know them)
    if (!att?.v || att.v < 90) tanks = tanks.map((t) => (t.kind === 'kangaroo' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 100 draw the Piñata as a plain grey tank (its sweets fly as plain shells)
    if (!att?.v || att.v < 100) tanks = tanks.map((t) => (t.kind === 'pinata' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 99 draw the Hérisson as a plain grey tank (rolled up, it simply rolls)
    // tabs older than iteration 105 draw the Bonhomme as a plain grey tank (disguised, it simply waits)
    // tabs older than iteration 120 draw the Photographe as a plain grey tank (its flashes are unknown events to them: they see the dazed stars)
    if (!att?.v || att.v < 120) tanks = tanks.map((t) => (t.kind === 'photographer' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 122 draw the Plieur as a plain grey tank (its folds are unknown events to them: they see its planes as white ones)
    if (!att?.v || att.v < 122) tanks = tanks.map((t) => (t.kind === 'folder' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 128 draw the Jongleur as a plain grey tank (its juggles are unknown events to them: they see white shells circling it)
    if (!att?.v || att.v < 128) tanks = tanks.map((t) => (t.kind === 'juggler' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 130 draw the Tortue as a plain grey tank (its shell is unknown to them: they see shells glance off it)
    if (!att?.v || att.v < 130) tanks = tanks.map((t) => (t.kind === 'turtle' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 126 draw the Prisme as a plain grey tank (its splits are unknown events to them: they see the twins appear)
    if (!att?.v || att.v < 126) tanks = tanks.map((t) => (t.kind === 'prism' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 119 draw the Perroquet as a plain grey tank (its squawks are unknown events to them: they see its shells)
    if (!att?.v || att.v < 119) tanks = tanks.map((t) => (t.kind === 'parrot' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 116 draw the Vitrier as a plain grey tank (its panes are unknown events to them: the server still turns their shells)
    if (!att?.v || att.v < 116) tanks = tanks.map((t) => (t.kind === 'glazier' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 114 draw the Souffleur as a plain grey tank (its gusts are unknown events to them: they only see the pushes)
    if (!att?.v || att.v < 114) tanks = tanks.map((t) => (t.kind === 'blower' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 111 draw the Clairon as a plain grey tank (its calls are unknown events to them)
    if (!att?.v || att.v < 111) tanks = tanks.map((t) => (t.kind === 'bugler' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 108 draw the Farceur as a plain grey tank (its surprise boxes are plain mines to them)
    if (!att?.v || att.v < 108) tanks = tanks.map((t) => (t.kind === 'jester' ? { ...t, kind: 'ash' } : t));
    if (!att?.v || att.v < 105) tanks = tanks.map((t) => (t.kind === 'bonhomme' ? { ...t, kind: 'ash' } : t));
    if (!att?.v || att.v < 99) tanks = tanks.map((t) => (t.kind === 'hedgehog' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 97 draw the Patineuse as a plain grey tank (her star flies as plain shells)
    if (!att?.v || att.v < 97) tanks = tanks.map((t) => (t.kind === 'skater' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 94 draw the Scarabée as a plain grey tank (under the table, it simply drives on unhurt)
    if (!att?.v || att.v < 94) tanks = tanks.map((t) => (t.kind === 'scarab' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 77 draw the Quilleur as a plain grey tank (its bowling balls roll as plain shells)
    if (!att?.v || att.v < 77) tanks = tanks.map((t) => (t.kind === 'bowler' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 71 draw the Artificier as a plain grey tank (its firecrackers fly as cannonballs and never land)
    if (!att?.v || att.v < 71) tanks = tanks.map((t) => (t.kind === 'artificer' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 64 draw the Meunier as a plain grey tank (they never see its flour)
    if (!att?.v || att.v < 64) tanks = tanks.map((t) => (t.kind === 'miller' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 92 draw the Grand Lanceur as a Colosse (its tops spin as the Lanceur's do)
    if (!att?.v || att.v < 92) tanks = tanks.map((t) => (t.kind === 'spinner' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 102 draw the Grande Piñata as a Colosse (its sweets fly as they know them)
    if (!att?.v || att.v < 102) tanks = tanks.map((t) => (t.kind === 'bigpinata' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 107 draw the Grand Bonhomme as a Colosse (its snowballs fly as plain shells, its fallen balls roll as bowling balls)
    if (!att?.v || att.v < 107) tanks = tanks.map((t) => (t.kind === 'bigsnowman' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 115 draw the Traîneau as a Colosse (its parcels are surprise boxes to them, or plain mines before iteration 113)
    if (!att?.v || att.v < 115) tanks = tanks.map((t) => (t.kind === 'sleigh' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 131 draw the Grande Tortue as a Colosse (her eggs are plain mines to them)
    if (!att?.v || att.v < 131) tanks = tanks.map((t) => (t.kind === 'bigturtle' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 124 draw the Coucou as a Colosse (its fans and its midnight ring fly as plain shells)
    if (!att?.v || att.v < 124) tanks = tanks.map((t) => (t.kind === 'cuckoo' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 84 draw the Chasse-neige as a Colosse (it simply slides fast down its lane)
    if (!att?.v || att.v < 84) tanks = tanks.map((t) => (t.kind === 'plow' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 75 draw the Chalutier as a Colosse (its nets fly as shells, a caught tank sits in an ice cube)
    if (!att?.v || att.v < 75) tanks = tanks.map((t) => (t.kind === 'trawler' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 76 draw the fort of « Le siège » as a brown tank (it never moves either)
    if (!att?.v || att.v < 76) tanks = tanks.map((t) => (t.kind === 'fort' ? { ...t, kind: 'brown' } : t));
    // tabs older than iteration 78 draw the turrets of « Les renforts » as brown tanks (they never move either)
    if (!att?.v || att.v < 78) tanks = tanks.map((t) => (t.kind === 'turret' ? { ...t, kind: 'brown' } : t));
    // tabs older than iteration 65 draw the Grand Moulin as a Colosse (its sails, appended to the windmills' angles, are ignored)
    if (!att?.v || att.v < 65) tanks = tanks.map((t) => (t.kind === 'windmill' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 60 draw the Grand Illusionniste as a Colosse (its mirages, copies of it, too)
    if (!att?.v || att.v < 60) tanks = tanks.map((t) => (t.kind === 'magus' ? { ...t, kind: 'boss' } : t));
    // tabs older than iteration 49 draw the Tortillard as a Colosse and its wagons as grey tanks (gliding round the table)
    if (!att?.v || att.v < 49) tanks = tanks.map((t) => (t.kind === 'train' ? { ...t, kind: 'boss' } : t.kind === 'wagon' ? { ...t, kind: 'ash' } : t));
    // tabs older than iteration 89 do not know the boomerang: a plain cannon for them (its boomerangs fly as plain shells)
    if (!att?.v || att.v < 89) tanks = tanks.map((t) => (t.w === 'boomerang' ? { ...t, w: undefined } : t));
    // tabs older than iteration 95 do not know the Obusier: a plain cannon for them (its cannonballs fly as the Mortier's)
    if (!att?.v || att.v < 95) tanks = tanks.map((t) => (t.w === 'obusier' ? { ...t, w: undefined } : t));
    // tabs older than iteration 103 do not know the Tromblon: a plain cannon for them (its marbles fly as plain shells)
    if (!att?.v || att.v < 103) tanks = tanks.map((t) => (t.w === 'tromblon' ? { ...t, w: undefined } : t));
    // tabs older than iteration 112 do not know the Lance-bulles: a plain cannon for them (its bubbles fly as plain shells, a swallowed tank shows in an ice cube)
    if (!att?.v || att.v < 112) tanks = tanks.map((t) => (t.w === 'bulles' ? { ...t, w: undefined } : t));
    // tabs older than iteration 121 do not know the Avion en papier: a plain cannon for them (its planes fly as plain shells)
    if (!att?.v || att.v < 121) tanks = tanks.map((t) => (t.w === 'avion' ? { ...t, w: undefined } : t));
    // tabs older than iteration 127 do not know the Balle magique: a plain cannon for them (its balls fly as plain shells, hopping as off a ramp)
    if (!att?.v || att.v < 127) tanks = tanks.map((t) => (t.w === 'balle' ? { ...t, w: undefined } : t));
    this.send(ws, {
      t: 'level',
      mode: this.mode,
      mission: pvp(this.mode) ? this.round + 1 : this.mission,
      name: ffa(this.mode) ? `Manche ${this.round + 1}` : this.level.name,
      tiles: !att?.v || att.v < 85 ? this.game.tiles.map((t) => (t === Tile.Hedge || t === Tile.HedgeCut || t === Tile.Ramp ? Tile.Empty : t === Tile.Keg ? Tile.Wall : t)) : att.v < 118 ? this.game.tiles.map((t) => (t === Tile.Keg ? Tile.Wall : t === Tile.Ramp ? Tile.Empty : t)) : att.v < 125 ? this.game.tiles.map((t) => (t === Tile.Ramp ? Tile.Empty : t)) : this.game.tiles, // (iteration 125: nor the ramps: plain floor for them, which they are for the tanks) // (iteration 118: they do not know the powder kegs either: a wall for them, gone when it bursts) // tabs older than iteration 85 would take the hedges for walls: plain floor for them
      tanks,
      lives: this.lives,
      tick: this.game.tick,
      night: this.level.night ? 1 : undefined,
      storm: this.level.storm ? 1 : undefined,
      wind: this.level.wind,
      fog: this.level.fog,
      blizzard: this.level.blizzard ? 1 : undefined,
      belts: this.game.floorBelts(), // the map's own floor (the Givré's frost comes with the snapshots, iteration 31)
      daily: this.dailyState(),
      rush: this.rushState(),
      bases: this.bases?.flat(),
      crown: this.game.crown ? [this.game.crown.hx, this.game.crown.hy] : undefined,
      gates: this.game.race ? this.game.race.gates.flat() : undefined,
      cracks: this.game.netCracks(),
      puzzle: this.game.puzzle ? puzzleStyle(this.arenaBase + this.round) : undefined,
      ball: this.game.ball ? 1 : undefined,
      rail: this.level.rail,
      fort: this.game.tanks.find((t) => t.kind === 'fort')?.hp,
    });
    if (this.mode === 'taupe') {
      this.send(ws, { t: 'role', mole: !!att && att.pid === this.mole });
    }
    this.send(ws, this.phaseMsg());
  }

  private onKill(victim: { pid?: string; kind: TankKind; id: number; team: number; x: number; y: number }, killer?: { pid?: string; team: number; id: number }) {
    if (this.tally && this.phase === 'playing') {
      if (victim.team === 99) this.tally.kill(victim.kind);
      else if (victim.pid) this.tally.falls++; // a player or an AI teammate
    }
    if (victim.pid) {
      const vp = this.entrant(victim.pid);
      if (vp) vp.deaths++;
      if (killer?.pid && !pvp(this.mode)) {
        // friendly fire is public: everyone sees who hit whom (the mole has to make it look like an accident)
        this.game?.events.push(['ff', +victim.x.toFixed(2), +victim.y.toFixed(2), victim.id, killer.id]);
        const kp = this.players.get(killer.pid);
        if (kp && killer.pid !== victim.pid) kp.ff++;
      }
    } else {
      const idx = this.enemyIndexByTank.get(victim.id);
      if (idx !== undefined) this.killedEnemies.add(idx);
    }
    if (killer?.pid) {
      const kp = this.entrant(killer.pid);
      const coop = !pvp(this.mode);
      const mate = teamPlay(this.mode) && killer.team === victim.team; // a teammate's shell: no trophy
      if (kp && killer.pid !== victim.pid && !(coop && victim.pid) && !mate) {
        const key: TankKind = victim.kind;
        kp.kills[key] = (kp.kills[key] ?? 0) + 1;
        if (coop) kp.score++;
        if (this.mode === 'coop') this.addXp(this.players.get(killer.pid), killXp(victim.kind));
      }
    }
  }

  // ---------------------------------------------------------------- coop campaign: experience and skill tree (iteration 19)

  private addXp(p: Player | undefined, n: number) {
    if (!p?.prog) return;
    p.prog.xp += n;
    p.prog.g = p.galonBase + Math.floor(p.prog.xp / XP_PER_GALON);
  }

  /** Buy the next rank of a branch (b = 0 to 2), or say « ready » (b = -1) at the end of a mission. Effective from the next mission. */
  private onSkill(p: Player, b: number) {
    if (this.mode !== 'coop' || this.phase === 'lobby' || this.phase === 'gameover' || !p.inGame || !p.prog) return;
    if (b >= 0 && b <= 2) {
      if (!canBuy(p.prog, b)) return;
      p.prog.r[b]++;
      if (!canBuyAny(p.prog)) this.training.delete(p.pid);
    } else if (b === -1) this.training.delete(p.pid);
    else return;
    if (this.phase === 'cleared' && !this.training.size) this.phaseTimer = Math.min(this.phaseTimer, 0.8);
    this.broadcastPhase();
  }

  /** A mission cleared: everyone in it gets a little experience, then those with galons to spend get time to choose. */
  private clearedTraining(): number {
    if (this.mode === 'siege') return SIEGE_BREAK; // « Le siège » (iteration 76): a breather, then the next wave
    if (this.mode !== 'coop') return END_PAUSE + SHEET_EXTRA; // « Le bilan » (iteration 45): time to read the sheet
    for (const p of this.players.values()) if (p.inGame) this.addXp(p, XP_CLEAR);
    this.training.clear();
    for (const p of this.players.values()) if (p.inGame && p.ws && p.prog && canBuyAny(p.prog)) this.training.add(p.pid);
    return (this.training.size ? TRAINING_SECONDS : END_PAUSE) + SHEET_EXTRA;
  }

  private progress(): Record<string, Progress> | undefined {
    if (this.mode !== 'coop' || this.phase === 'lobby') return undefined;
    const out: Record<string, Progress> = {};
    for (const p of this.players.values()) if (p.prog) out[p.pid] = p.prog;
    return out;
  }

  private setPhase(phase: Phase, seconds: number) {
    this.phase = phase;
    this.phaseTimer = seconds;
    if (this.game) this.game.frozen = phase !== 'playing';
  }

  private phaseMsg(): ServerMsg {
    const scores: Record<string, number> = {};
    for (const p of this.players.values()) scores[p.pid] = p.score;
    if (this.game) for (const r of this.versusRivals()) scores[r.pid] = r.score;
    return {
      t: 'phase',
      phase: this.phase,
      mission: pvp(this.mode) ? this.round + 1 : this.mission,
      lives: this.lives,
      enemies: this.game ? this.game.aliveCount(99) : 0,
      scores,
      results: this.phase === 'gameover' ? this.results() : undefined,
      daily: this.dailyState(),
      rush: this.rushState(),
      council: this.council && this.phase === 'council' ? { ...this.council, left: Math.max(0, +this.phaseTimer.toFixed(1)) } : undefined,
      stages: this.mode === 'taupe' ? TAUPE_STAGES : undefined,
      prog: this.progress(),
      training: this.phase === 'cleared' && this.training.size ? [...this.training] : undefined,
      tally: this.phase === 'cleared' && this.tally && this.tally.mission === this.mission ? this.tally.sheet(TICK_RATE) : undefined,
      teams: teamPlay(this.mode) ? [this.teams[0], this.teams[1]] : undefined,
      win: teamPlay(this.mode) && this.phase === 'roundEnd' ? this.roundWin : undefined,
      left: this.mode === 'drapeau' && this.game ? Math.max(0, +(CTF_ROUND - this.game.ctfTime).toFixed(1))
        : this.mode === 'caisses' && this.game?.hunt ? Math.max(0, +(HUNT_ROUND - this.game.hunt.time).toFixed(1))
        : this.mode === 'couronne' && this.game?.crown ? Math.max(0, +(CROWN_ROUND - this.game.crown.time).toFixed(1))
        : this.mode === 'peinture' && this.game?.paint ? Math.max(0, +(PAINT_ROUND - this.game.paint.time).toFixed(1))
        : this.mode === 'flipper' && this.game?.flip ? Math.max(0, +(FLIP_ROUND - this.game.flip.time).toFixed(1))
        : this.mode === 'billard' && this.game?.billard ? Math.max(0, +(BILLARD_ROUND - this.game.billard.time).toFixed(1))
        : this.mode === 'curling' && this.game?.billard ? Math.max(0, +(CURL_ROUND - this.game.billard.time).toFixed(1))
        : this.mode === 'rallye' && this.game?.race ? Math.max(0, +(RALLY_ROUND - this.game.race.time).toFixed(1))
        : this.mode === 'ballon' && this.game?.ball ? Math.max(0, +(BALL_ROUND - this.game.ball.time).toFixed(1))
        : this.mode === 'baudruche' && this.game?.balloons ? Math.max(0, +(BALLOON_SUDDEN - this.game.balloons.time).toFixed(1)) : undefined,
    };
  }

  private dailyState(): DailyState | undefined {
    if (this.mode !== 'daily') return undefined;
    return { day: this.day, twist: dailyTwist(this.day), stage: this.mission, stages: DAILY_STAGES, ticks: this.runTicks };
  }

  private rushState(): RushState | undefined {
    if (this.mode !== 'rush') return undefined;
    return { week: this.week, stage: this.mission, stages: RUSH_STAGES, ticks: this.runTicks, splits: this.splits.slice(), bosses: rushStageBosses(this.week, this.mission) };
  }

  /** Stages cleared in the current daily run (or « La ronde des boss »). */
  private dailyCleared() {
    const stages = this.mode === 'rush' ? RUSH_STAGES : DAILY_STAGES;
    return this.phase === 'gameover' && this.lives > 0 ? stages : this.mission - 1;
  }

  /**
   * End of a daily run, or of « La ronde des boss » (all stages cleared, or no lives left): post it to its board
   * (the daily board by day, the boss board by week), then show everyone the results.
   */
  private async finishDaily() {
    this.setPhase('gameover', 14);
    const mode = this.mode;
    const key = mode === 'rush' ? this.week : this.day;
    const cleared = this.dailyCleared();
    try {
      const board = this.env.BOARD.get(this.env.BOARD.idFromName(mode === 'rush' ? 'rush' : 'daily'));
      const team = [...this.players.values()].filter((p) => p.inGame).sort((a, b) => a.joined - b.joined).map((p) => ({ name: p.name, color: p.color }));
      const res = cleared > 0
        ? await board.submit(key, { team, cleared, ticks: this.runTicks, lives: this.lives })
        : await board.get(key);
      this.board = res;
    } catch {
      this.board = undefined; // the board is down: results without a rank
    }
    if (this.phase === 'gameover' && this.mode === mode) this.broadcastPhase();
  }

  private broadcastPhase() {
    this.overShown = this.phase === 'gameover'; // the daily board and the boss board only broadcast once their rank is known
    this.broadcast(this.phaseMsg());
  }

  private results(): Results {
    const players = [...this.players.values()]
      .filter((p) => p.inGame)
      .map((p) => ({ id: p.pid, name: p.name, color: p.color, kills: p.kills, deaths: p.deaths, score: p.score, ff: pvp(this.mode) ? undefined : p.ff, g: this.mode === 'coop' ? p.prog?.g : undefined } as Results['players'][number]))
      .concat(this.versusRivals().map((r) => ({ id: r.pid, name: r.name, color: r.color, kills: r.kills, deaths: r.deaths, score: r.score, bot: r.level })))
      .sort((a, b) => b.score - a.score);
    let drapeau: Results['drapeau'];
    if (teamPlay(this.mode)) {
      // each entrant keeps the team and colours of the last round (caps: flags brought home, or goals scored)
      for (const pl of players) {
        const t = this.game?.tanks.find((o) => o.pid === pl.id);
        if (t) { pl.team = t.team; pl.color = t.color; }
        pl.caps = this.caps.get(pl.id) ?? 0;
      }
      const winner = this.teams[0] === this.teams[1] ? 0 : this.teams[0] > this.teams[1] ? 1 : 2;
      players.sort((a, b) => (a.team === winner ? 0 : 1) - (b.team === winner ? 0 : 1) || (b.caps ?? 0) - (a.caps ?? 0) || b.score - a.score);
      drapeau = { teams: [this.teams[0], this.teams[1]], winner };
    }
    if (this.mode === 'caisses') {
      for (const pl of players) pl.crates = this.crates.get(pl.id) ?? 0;
      players.sort((a, b) => b.score - a.score || (b.crates ?? 0) - (a.crates ?? 0));
    }
    if (this.mode === 'petard') for (const pl of players) pl.passes = this.passes.get(pl.id) ?? 0;
    if (this.mode === 'chaises') for (const pl of players) pl.seats = this.seats.get(pl.id) ?? 0;
    if (this.mode === 'cachecache') for (const pl of players) pl.finds = this.finds.get(pl.id) ?? 0;
    if (this.mode === 'peinture') {
      for (const pl of players) pl.paint = this.painted.get(pl.id) ?? 0;
      players.sort((a, b) => b.score - a.score || (b.paint ?? 0) - (a.paint ?? 0));
    }
    if (this.mode === 'flipper') {
      for (const pl of players) pl.flip = this.flipped.get(pl.id) ?? 0;
      players.sort((a, b) => b.score - a.score || (b.flip ?? 0) - (a.flip ?? 0));
    }
    if (this.mode === 'billard' || this.mode === 'curling') { // « Le curling » (iteration 109): the points made over the game
      for (const pl of players) pl.pots = this.pots.get(pl.id) ?? 0;
      players.sort((a, b) => b.score - a.score || (b.pots ?? 0) - (a.pots ?? 0));
    }
    if (this.mode === 'rallye') {
      for (const pl of players) pl.rally = this.gated.get(pl.id) ?? 0;
      players.sort((a, b) => b.score - a.score || (b.rally ?? 0) - (a.rally ?? 0));
    }
    if (this.mode === 'couronne') {
      for (const pl of players) pl.crown = Math.round(this.reigns.get(pl.id) ?? 0);
      players.sort((a, b) => b.score - a.score || (b.crown ?? 0) - (a.crown ?? 0));
    }
    const daily = this.mode === 'daily' ? { state: this.dailyState()!, cleared: this.dailyCleared(), board: this.board } : undefined;
    const rush = this.mode === 'rush' ? { state: this.rushState()!, cleared: this.dailyCleared(), board: this.board } : undefined;
    const taupe = this.mode === 'taupe' && this.taupeEnd
      ? { ...this.taupeEnd, cleared: this.taupeEnd.why === 'missions' ? TAUPE_STAGES : this.mission - 1, stages: TAUPE_STAGES }
      : undefined;
    const atelier = this.mode === 'atelier' && this.atelier ? { name: this.atelier.name, won: this.atelierWon } : undefined;
    const siege = this.mode === 'siege' ? { held: this.siegeHeld, boss: this.siegeBoss } : undefined;
    return { siege, mode: this.mode, mission: teamPlay(this.mode) || this.mode === 'caisses' || this.mode === 'couronne' || this.mode === 'peinture' || this.mode === 'flipper' || this.mode === 'rallye' || this.mode === 'puzzle' || this.mode === 'baudruche' || this.mode === 'billard' || this.mode === 'curling' || this.mode === 'chaises' || this.mode === 'cachecache' ? this.round + 1 : this.mission, players, winner: pvp(this.mode) ? players[0]?.id : undefined, daily, rush, taupe, atelier, drapeau };
  }

  private tick() {
    const game = this.game;
    if (!game) return;
    const inputs = new Map<string, Input>();
    for (const p of this.players.values()) {
      let inp: Input;
      if (!p.ws) {
        p.queue = [];
        inputs.set(p.pid, { ...EMPTY_INPUT, a: p.last.a });
        continue;
      }
      if (p.queue.length > 6) {
        // too far behind: merge the backlog, keep one-shot actions
        const drop = p.queue.splice(0, p.queue.length - 2);
        const f = drop.some((d) => d.f), m = drop.some((d) => d.m);
        p.queue[0].f = (p.queue[0].f || f) ? 1 : 0;
        p.queue[0].m = (p.queue[0].m || m) ? 1 : 0;
        p.ack = drop[drop.length - 1].s;
      }
      if (p.queue.length) {
        inp = p.queue.shift()!;
        p.ack = inp.s;
        p.last = inp;
      } else {
        inp = { ...p.last, f: 0, m: 0 };
      }
      if (this.phase !== 'playing' || this.settle >= 0) inp = { ...inp, f: 0, m: 0 }; // cease-fire once the outcome is known
      inputs.set(p.pid, inp);
    }
    game.step(inputs);

    const T = game.netTanks(), B = game.netBullets(), M = game.netMines(), P = game.netBonuses(), F = game.netFlags(), I = game.netFrost(), L = game.netLobs(), H = game.netHunt(), N = game.netSnow(), C = game.netCrown(), O = game.netBall(), Q = game.netPetard(), Ch = game.netChairs(), Hc = game.netHide(), G = game.netPaint(game.tick % 30 === 0), R = game.netMills(), K = game.netBeacons(), Wp = game.netPlanks(), Z = game.netFlip(), U = game.netClouds(), V = game.netSacks(), S = game.netRescues(), D = game.netDecoys(), J = game.netRally(), E = game.events, Y = game.netTops(), X = game.netBalloons(), A = game.netBillard();
    game.events = [];
    for (const p of this.players.values()) {
      if (p.ws) this.send(p.ws, { t: 'snap', k: game.tick, a: p.ack, T, B, M, E, P, F, I, L, H, N, C, O, Y, D, Q, R, U, V, S, G, Z, K, W: Wp, J, X, A, Ch, Hc });
    }

    this.phaseTimer -= DT;
    if (this.phase === 'playing' && (this.mode === 'daily' || this.mode === 'rush')) this.runTicks++;
    if (this.phase === 'playing' && this.tally && this.settle < 0) {
      this.tally.ticks++;
      for (const e of E) if (e[0] === 'shot' && this.players.has(game.tankById(e[5] as number)?.pid ?? '')) this.tally.shots++;
    }
    switch (this.phase) {
      case 'intro':
        if (this.phaseTimer <= 0) { this.setPhase('playing', 0); this.broadcastPhase(); }
        break;
      case 'playing':
        this.checkEnd(game);
        break;
      case 'cleared':
        if (this.phaseTimer <= 0 && this.mode === 'taupe') {
          if (this.mission >= TAUPE_STAGES) this.finishTaupe('loyaux', 'missions');
          else this.startCouncil('cleared');
          break;
        }
        if (this.phaseTimer <= 0) {
          if (this.mode === 'daily' && this.mission >= DAILY_STAGES) { void this.finishDaily(); break; }
          if (this.mode === 'rush' && this.mission >= RUSH_STAGES) { void this.finishDaily(); break; }
          if (this.mode === 'atelier') { this.atelierWon = true; this.setPhase('gameover', 10); this.broadcastPhase(); break; }
          this.mission++;
          this.killedEnemies.clear();
          this.enemyHp.clear();
          if (this.mode === 'coop' && this.mission % 5 === 1) this.lives++;
          this.loadStage();
        }
        break;
      case 'failed':
        if (this.phaseTimer <= 0) {
          if (this.mode === 'taupe') {
            if (this.lives <= 0) this.finishTaupe('taupe', 'vies');
            else this.startCouncil('failed');
          } else if (this.lives <= 0 && (this.mode === 'daily' || this.mode === 'rush')) void this.finishDaily();
          else if (this.lives <= 0) { this.setPhase('gameover', this.mode === 'siege' ? 12 : 8); this.broadcastPhase(); }
          else this.loadStage();
        }
        break;
      case 'roundEnd':
        if (this.phaseTimer <= 0) {
          const best = Math.max(...[...this.players.values(), ...this.versusRivals()].map((p) => p.score));
          if (teamPlay(this.mode) ? Math.max(...this.teams) >= (this.mode === 'ballon' ? BALL_TARGET : CTF_TARGET) : best >= (this.mode === 'caisses' ? HUNT_TARGET : this.mode === 'couronne' ? CROWN_TARGET : this.mode === 'petard' ? PETARD_TARGET : this.mode === 'peinture' ? PAINT_TARGET : this.mode === 'flipper' ? FLIP_TARGET : this.mode === 'rallye' ? RALLY_TARGET : this.mode === 'puzzle' ? PUZZLE_TARGET : this.mode === 'baudruche' ? BALLOON_TARGET : this.mode === 'billard' ? BILLARD_TARGET : this.mode === 'curling' ? CURL_TARGET : this.mode === 'chaises' ? CHAIR_TARGET : this.mode === 'cachecache' ? HIDE_TARGET : VERSUS_TARGET)) { this.setPhase('gameover', 8); this.broadcastPhase(); }
          else { this.round++; this.loadStage(); }
        }
        break;
      case 'council':
        this.councilTick();
        break;
      case 'gameover':
        if (this.phaseTimer <= 0) this.endToLobby();
        break;
    }
  }

  // ---------------------------------------------------------------- mole mode: councils

  private startCouncil(why: 'cleared' | 'failed') {
    const voters = [...this.players.values()].filter((p) => p.inGame && p.ws).sort((a, b) => a.joined - b.joined).map((p) => p.pid);
    this.votes = {};
    this.council = { why, left: COUNCIL_SECONDS, voters, voted: [] };
    this.setPhase('council', COUNCIL_SECONDS);
    this.broadcastPhase();
  }

  private onVote(p: Player, who: string) {
    const c = this.council;
    if (this.phase !== 'council' || !c || c.done || !c.voters.includes(p.pid)) return;
    if (who !== '' && (who === p.pid || !c.voters.includes(who))) return;
    this.votes[p.pid] = who;
    c.voted = c.voters.filter((v) => v in this.votes);
    if (c.voted.length >= c.voters.filter((v) => this.players.get(v)?.ws).length) this.phaseTimer = Math.min(this.phaseTimer, 0.6);
    this.broadcastPhase();
  }

  private councilTick() {
    const c = this.council;
    if (!c) { this.loadStage(); return; }
    if (this.phaseTimer > 0) return;
    if (!c.done) {
      // reveal the ballots and the verdict
      c.done = true;
      c.votes = { ...this.votes };
      c.accused = councilVerdict(c.voters, this.votes);
      c.wasMole = c.accused !== undefined && c.accused === this.mole;
      if (c.accused && !c.wasMole) this.lives--; // a loyal player wrongly accused: the team pays for its suspicion
      this.phaseTimer = VERDICT_SECONDS;
      this.broadcastPhase();
      return;
    }
    if (c.wasMole) { this.finishTaupe('loyaux', 'demasquee'); return; }
    if (this.lives <= 0) { this.finishTaupe('taupe', 'vies'); return; }
    if (c.why === 'cleared') {
      this.mission++;
      this.killedEnemies.clear();
      this.enemyHp.clear();
    }
    this.loadStage();
  }

  private finishTaupe(winner: TaupeResult['winner'], why: TaupeResult['why']) {
    this.taupeEnd = { mole: this.mole, winner, why };
    this.council = undefined;
    this.setPhase('gameover', 14);
    this.broadcastPhase();
  }

  private checkEnd(game: Game) {
    if (this.mode === 'drapeau') { this.checkFlags(game); return; }
    if (this.mode === 'caisses') { this.checkHunt(game); return; }
    if (this.mode === 'couronne') { this.checkCrown(game); return; }
    if (this.mode === 'ballon') { this.checkBall(game); return; }
    if (this.mode === 'peinture') { this.checkPaint(game); return; }
    if (this.mode === 'flipper') { this.checkFlip(game); return; }
    if (this.mode === 'billard') { this.checkBillard(game); return; }
    if (this.mode === 'curling') { this.checkCurl(game); return; }
    if (this.mode === 'rallye') { this.checkRally(game); return; }
    if (this.mode === 'cachecache') { this.checkHide(game); return; }
    if (this.mode !== 'versus' && this.mode !== 'petard' && this.mode !== 'chaises' && this.mode !== 'puzzle' && this.mode !== 'baudruche') {
      const playersAlive = game.aliveCount(0);
      const enemiesAlive = game.aliveCount(99);
      const fort = this.mode === 'siege' ? game.tanks.find((t) => t.kind === 'fort') : undefined;
      if (fort && !fort.alive) {
        // « Le siège » (iteration 76): the fort has fallen, the game is over
        this.fortHp = 0;
        this.lives = 0;
        this.setPhase('failed', END_PAUSE);
        this.broadcastPhase();
      } else if (enemiesAlive === 0) {
        // wait for the last shells (nobody may fire any more), but never forever
        if (this.settle < 0) this.settle = 0;
        this.settle += DT;
        game.storm = false; // the sky calms down once the mission is won (strikes already announced still fall)
        if ((game.bullets.length === 0 && game.lobs.length === 0) || this.settle >= SETTLE_MAX) {
          if (this.mode === 'rush') this.splits.push(this.runTicks - this.splits.reduce((n, v) => n + v, 0)); // time spent on this boss, retries included
          if (fort) { // « Le siège »: one more wave held, and the fort mended a little for the next
            this.siegeHeld++;
            if (isSiegeBossWave(this.mission)) this.siegeBoss++;
            this.fortHp = Math.min(fort.maxHp, fort.hp + SIEGE_REPAIR);
            const works = settleWorks(game.turretsUp(), game.plankStock, game.planks.length); // « Les renforts » (iteration 78)
            this.siegeUp = works.up;
            this.siegePile = works.pile;
          }
          this.setPhase('cleared', this.clearedTraining());
          game.cheer(0); // the AI teammates celebrate (iteration 30)
          this.broadcastPhase();
        } else if (this.lastEnemyCount !== 0) this.broadcastPhase();
      } else if (playersAlive === 0 && !fort) { // (« Le siège »: the players come back, only the fort counts)
        for (const t of game.tanks) {
          const idx = this.enemyIndexByTank.get(t.id);
          if (idx !== undefined && t.alive && t.maxHp > 1) this.enemyHp.set(idx, t.hp);
        }
        this.lives--;
        this.setPhase('failed', END_PAUSE);
        this.broadcastPhase();
      } else if (this.lastEnemyCount !== -1 && this.lastEnemyCount !== enemiesAlive) {
        this.broadcastPhase();
      }
      this.lastEnemyCount = enemiesAlive;
    } else {
      const alive = game.tanks.filter((t) => t.alive);
      if (alive.length <= 1) {
        if (this.settle < 0) this.settle = 0;
        this.settle += DT;
        game.storm = false;
        game.bolts = []; // the last tank standing won't be struck after the fact
      }
      if (alive.length <= 1 && (game.bullets.length === 0 || this.settle >= SETTLE_MAX)) {
        const w = this.entrant(alive[0]?.pid);
        if (w) w.score++;
        if (game.petard) for (const [id, n] of game.petard.passes) { const pid = game.tankById(id)?.pid; if (pid) this.passes.set(pid, (this.passes.get(pid) ?? 0) + n); }
        if (game.chairs) for (const [id, n] of game.chairs.seats) { const pid = game.tankById(id)?.pid; if (pid) this.seats.set(pid, (this.seats.get(pid) ?? 0) + n); }
        if (alive[0]) game.cheer(alive[0].team); // a rival that wins the round gloats (iteration 30)
        this.setPhase('roundEnd', END_PAUSE);
        this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: w ? (this.mode === 'petard' ? `${w.name} est le dernier debout et gagne la manche !` : this.mode === 'chaises' ? `${w.name} garde la dernière chaise et gagne la manche !` : this.mode === 'puzzle' ? `${w.name} est le dernier sur le puzzle et gagne la manche !` : this.mode === 'baudruche' ? `${w.name} garde ses baudruches et gagne la manche !` : `${w.name} gagne la manche !`) : this.mode === 'puzzle' ? 'Tout le monde est tombé : égalité !' : 'Égalité !' });
      }
    }
  }
  private lastEnemyCount = -1;

  /** « Drapeaux »: a flag brought home takes the round at once (destroyed tanks come back, so only the clock can stop it otherwise). */
  private checkFlags(game: Game) {
    const win = game.ctfWinner;
    if (win) {
      const carrier = game.tanks.find((t) => t.id === game.flags?.find((f) => f.team !== win)?.carrier);
      if (carrier?.pid) this.caps.set(carrier.pid, (this.caps.get(carrier.pid) ?? 0) + 1);
      this.endFlagRound(game, win, carrier?.name ? `${carrier.name} rapporte le drapeau : les ${TEAM_NAMES[win - 1]} gagnent la manche !` : `Les ${TEAM_NAMES[win - 1]} gagnent la manche !`);
      return;
    }
    if (game.ctfTime >= CTF_ROUND) this.endFlagRound(game, 0, 'Temps écoulé : aucun drapeau rapporté, égalité !');
  }

  /** « Le ballon » (iteration 55): a goal takes the round at once; otherwise the clock calls a draw. */
  private checkBall(game: Game) {
    const b = game.ball;
    if (!b) return;
    if (b.scored) {
      const scorer = game.tankById(b.scorer);
      if (scorer?.pid) this.caps.set(scorer.pid, (this.caps.get(scorer.pid) ?? 0) + 1);
      const team = TEAM_NAMES[b.scored - 1];
      this.endFlagRound(game, b.scored, scorer?.name ? `${scorer.name} marque pour les ${team} !` : `Contre son camp : un point pour les ${team} !`);
      return;
    }
    if (b.time >= BALL_ROUND) this.endFlagRound(game, 0, 'Temps écoulé : pas de but, égalité !');
  }

  /** « La chasse aux caisses » (iteration 37): when the clock runs out, the tank with the most crates takes the round. */
  private checkHunt(game: Game) {
    const h = game.hunt;
    if (!h || h.time < HUNT_ROUND) return;
    for (const t of game.tanks) {
      const n = h.got.get(t.id) ?? 0;
      if (t.pid && n) this.crates.set(t.pid, (this.crates.get(t.pid) ?? 0) + n);
    }
    const lead = game.tanks.find((t) => t.id === huntLeader(h.got));
    const w = this.entrant(lead?.pid);
    if (w) w.score++;
    if (lead) game.cheer(lead.team);
    const n = lead ? h.got.get(lead.id) ?? 0 : 0;
    const top = Math.max(0, ...h.got.values());
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: w ? `${w.name} gagne la manche avec ${n} caisse${n > 1 ? 's' : ''} !` : top ? `Égalité à ${top} caisse${top > 1 ? 's' : ''} : personne ne marque.` : 'Aucune caisse ramassée : égalité !' });
  }

  /** « La couronne » (iteration 50): a reign of CROWN_HOLD seconds takes the round at once; otherwise the clock does. */
  private checkCrown(game: Game) {
    const c = game.crown;
    if (!c || (!c.winner && c.time < CROWN_ROUND)) return;
    for (const t of game.tanks) {
      const s = c.held.get(t.id) ?? 0;
      if (t.pid && s) this.reigns.set(t.pid, (this.reigns.get(t.pid) ?? 0) + s);
    }
    const lead = game.tanks.find((t) => t.id === (c.winner || crownLeader(c.held)));
    const w = this.entrant(lead?.pid);
    if (w) w.score++;
    if (lead) game.cheer(lead.team);
    const s = lead ? Math.floor(c.held.get(lead.id) ?? 0) : 0;
    const top = Math.floor(Math.max(0, ...c.held.values()));
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: c.winner && w ? `${w.name} règne ${CROWN_HOLD} secondes et gagne la manche !`
      : w ? `Temps écoulé : ${w.name} a porté la couronne le plus longtemps (${s} s) et gagne la manche !`
      : top ? 'Temps écoulé : égalité au sommet, personne ne marque.' : 'Personne n’a porté la couronne : égalité !' });
  }

  /** « La peinture » (iteration 67): when the clock runs out, the tank that covers the most of the floor takes the round. */
  private checkPaint(game: Game) {
    const p = game.paint;
    if (!p || p.time < PAINT_ROUND) return;
    const counts = paintCounts(p.grid);
    for (const t of game.tanks) {
      if (!t.pid) continue;
      const pct = paintPct(counts.get(t.id) ?? 0, p.open);
      if (pct > (this.painted.get(t.pid) ?? 0)) this.painted.set(t.pid, pct);
    }
    const lead = game.tanks.find((t) => t.id === paintLeader(counts));
    const w = this.entrant(lead?.pid);
    if (w) w.score++;
    if (lead) game.cheer(lead.team);
    game.bullets = []; // the last shells in flight splash no more: the canvas is the score
    const pct = lead ? paintPct(counts.get(lead.id) ?? 0, p.open) : 0;
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: w ? `Temps écoulé : ${w.name} couvre ${pct} % de la table et gagne la manche !`
      : counts.size ? 'Temps écoulé : égalité de peinture, personne ne marque.' : 'Pas une goutte de peinture : égalité !' });
  }

  /** « Le billard » (iteration 106): when the table is empty (or the clock runs out), the most points take the round. */
  private checkBillard(game: Game) {
    const s = game.billard;
    if (!s || (s.balls.length && s.time < BILLARD_ROUND)) return;
    for (const t of game.tanks) {
      if (!t.pid) continue;
      const n = s.pts.get(t.id) ?? 0;
      if (n) this.pots.set(t.pid, (this.pots.get(t.pid) ?? 0) + n);
    }
    const lead = game.tanks.find((t) => t.id === billardLeader(s.pts));
    const w = this.entrant(lead?.pid);
    if (w) w.score++;
    if (lead) game.cheer(lead.team);
    game.bullets = [];
    const n = lead ? s.pts.get(lead.id) ?? 0 : 0;
    const why = s.balls.length ? 'Temps écoulé' : 'Table vide';
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: w ? `${why} : ${w.name} empoche ${n} point${n > 1 ? 's' : ''} et gagne la manche !`
      : [...s.pts.values()].some((v) => v > 0) ? `${why} : égalité au tableau, personne ne marque.` : `${why} : pas une bille empochée, égalité !` });
  }

  /** « Le curling » (iteration 109): when the clock runs out, the stones in the house count; the most points take the round. */
  private checkCurl(game: Game) {
    const s = game.billard;
    if (!s || s.time < CURL_ROUND) return;
    for (const t of game.tanks) {
      if (!t.pid) continue;
      const n = s.pts.get(t.id) ?? 0;
      if (n) this.pots.set(t.pid, (this.pots.get(t.pid) ?? 0) + n);
    }
    const lead = game.tanks.find((t) => t.id === billardLeader(s.pts));
    const w = this.entrant(lead?.pid);
    if (w) w.score++;
    if (lead) game.cheer(lead.team);
    game.bullets = [];
    const n = lead ? s.pts.get(lead.id) ?? 0 : 0;
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: w ? `Fin de la manche : ${w.name} compte ${n} point${n > 1 ? 's' : ''} dans la maison et gagne la manche !`
      : [...s.pts.values()].some((v) => v > 0) ? 'Fin de la manche : égalité dans la maison, personne ne marque.' : 'Fin de la manche : pas une pierre dans la maison, égalité !' });
  }

  /** « Le cache-cache » (iteration 123): once every hider is found, or the clock has run out, the round's points are counted. */
  private checkHide(game: Game) {
    const s = game.hide;
    if (!s || !s.over) return;
    for (const t of game.tanks) {
      if (t.kind !== 'player' || !t.pid) continue;
      const pts = hidePoints(s, t.id);
      const e = this.entrant(t.pid);
      if (e && pts) e.score += pts;
      const n = s.finds.get(t.id) ?? 0;
      if (n) this.finds.set(t.pid, (this.finds.get(t.pid) ?? 0) + n);
    }
    game.bullets = [];
    const first = game.tankById(s.first);
    const found = [...s.finds.values()].reduce((a, b) => a + b, 0);
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: s.over === 1
      ? `Tout le monde est trouvé${first?.name ? ` : ${first.name} et ses chercheurs gagnent ${found} point${found > 1 ? 's' : ''} !` : ' !'}`
      : s.safe.length ? `Temps écoulé : ${s.safe.length > 1 ? `${s.safe.length} tanks restent cachés` : `${game.tankById(s.safe[0])?.name ?? 'Un tank'} reste caché`} et marque${s.safe.length > 1 ? 'nt' : ''} ${HIDE_SAFE} points !` : 'Temps écoulé !' });
  }

  /** « Le flipper » (iteration 72): when the clock runs out, the highest score takes the round. */
  private checkFlip(game: Game) {
    const f = game.flip;
    if (!f || f.time < FLIP_ROUND) return;
    for (const t of game.tanks) {
      if (!t.pid) continue;
      const n = f.pts.get(t.id) ?? 0;
      if (n > (this.flipped.get(t.pid) ?? 0)) this.flipped.set(t.pid, n);
    }
    const lead = game.tanks.find((t) => t.id === flipLeader(f.pts));
    const w = this.entrant(lead?.pid);
    if (w) w.score++;
    if (lead) game.cheer(lead.team);
    game.bullets = []; // « Tilt ! »: the last shells in flight score no more
    const n = lead ? f.pts.get(lead.id) ?? 0 : 0;
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: w ? `Temps écoulé : ${w.name} fait ${flipFmt(n)} points et gagne la manche !`
      : [...f.pts.values()].some((v) => v > 0) ? 'Temps écoulé : égalité au sommet, personne ne marque.' : 'Pas un point au compteur : égalité !' });
  }

  /** « Le rallye » (iteration 82): the first across its finish line takes the round at once; otherwise the clock does. */
  private checkRally(game: Game) {
    const r = game.race;
    if (!r || (!r.winner && r.time < RALLY_ROUND)) return;
    for (const t of game.tanks) if (t.pid) this.gated.set(t.pid, (this.gated.get(t.pid) ?? 0) + (r.done.get(t.id) ?? 0));
    const lead = game.tanks.find((t) => t.id === (r.winner || rallyLeader(r)));
    const w = this.entrant(lead?.pid);
    if (w) w.score++;
    if (lead) game.cheer(lead.team);
    const n = lead ? r.done.get(lead.id) ?? 0 : 0;
    const lap = Math.min(RALLY_LAPS, Math.floor(n / 4) + 1);
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text: r.winner && w ? `${w.name} franchit la ligne d’arrivée et gagne la course !`
      : w ? `Temps écoulé : ${w.name} mène la course (tour ${lap}, ${n} balise${n > 1 ? 's' : ''} sur ${RALLY_TOTAL}) et gagne la manche !`
      : 'Temps écoulé : personne n’a passé une seule balise, égalité !' });
  }

  private endFlagRound(game: Game, win: number, text: string) {
    this.roundWin = win;
    if (win) {
      this.teams[win - 1]++;
      for (const t of game.tanks) if (t.team === win && t.pid) { const e = this.entrant(t.pid); if (e) e.score++; }
      game.cheer(win);
    }
    this.setPhase('roundEnd', END_PAUSE);
    this.broadcast({ ...(this.phaseMsg() as Extract<ServerMsg, { t: 'phase' }>), text });
  }

  private endToLobby() {
    this.stopLoop();
    this.game = undefined;
    this.level = undefined;
    this.phase = 'lobby';
    for (const [id, p] of this.players) {
      p.inGame = false;
      if (!p.ws) this.players.delete(id);
    }
    this.trimRivals();
    this.broadcastPhase();
    this.broadcastLobby();
  }

  private startLoop() {
    this.stopLoop();
    let last = Date.now();
    let acc = 0;
    this.loop = setInterval(() => {
      const now = Date.now();
      acc += Math.min(250, now - last);
      last = now;
      const step = DT * 1000;
      while (acc >= step && this.game) {
        acc -= step;
        this.tick();
      }
    }, 1000 / 60);
  }

  private stopLoop() {
    if (this.loop) clearInterval(this.loop);
    this.loop = undefined;
  }

  // ---------------------------------------------------------------- messaging

  private lobbyPlayers(): PlayerInfo[] {
    const host = this.hostId();
    return [...this.players.values()]
      .sort((a, b) => a.joined - b.joined)
      .map((p): PlayerInfo => ({ id: p.pid, name: p.name, color: p.color, host: p.pid === host, connected: !!p.ws, score: p.score, weapon: p.weapon }))
      .concat(this.versusRivals().map((r) => ({ id: r.pid, name: r.name, color: r.color, host: false, connected: true, score: r.score, weapon: r.weapon, bot: r.level })));
  }

  private broadcastLobby() {
    const msg = { t: 'lobby' as const, players: this.lobbyPlayers(), mode: this.mode, phase: this.phase, from: this.from, atelier: this.atelier };
    // « Le Boomerang » (iteration 89): tabs older than it would choke on a cannon they do not know; a plain cannon for them
    // « L’Obusier » (iteration 95): the same for tabs older than it
    // « Le Tromblon » (iteration 103): and for tabs older than it
    // « Le Lance-bulles » (iteration 112): and for tabs older than it
    // « L’Avion en papier » (iteration 121): and for tabs older than it
    // « La Balle magique » (iteration 127): and for tabs older than it
    const newer = (w: Weapon | undefined, v: number) => (w === 'boomerang' && v < 89) || (w === 'obusier' && v < 95) || (w === 'tromblon' && v < 103) || (w === 'bulles' && v < 112) || (w === 'avion' && v < 121) || (w === 'balle' && v < 127);
    const forTab = (v: number) => (msg.players.some((p) => newer(p.weapon, v)) ? JSON.stringify({ ...msg, players: msg.players.map((p) => (newer(p.weapon, v) ? { ...p, weapon: 'canon' as Weapon } : p)) }) : undefined);
    const old89 = forTab(0), old95 = forTab(89), old103 = forTab(95), old112 = forTab(103), old121 = forTab(112), old127 = forTab(121);
    const s = JSON.stringify(msg);
    for (const p of this.players.values()) {
      if (!p.ws) continue;
      const v = p.v ?? 0;
      try { p.ws.send((v < 89 ? old89 : v < 95 ? old95 : v < 103 ? old103 : v < 112 ? old112 : v < 121 ? old121 : v < 127 ? old127 : undefined) ?? s); } catch {}
    }
  }

  private broadcast(msg: ServerMsg) {
    const s = JSON.stringify(msg);
    for (const p of this.players.values()) {
      if (!p.ws) continue;
      try { p.ws.send(s); } catch {}
    }
  }

  private send(ws: WebSocket, msg: ServerMsg) {
    try { ws.send(JSON.stringify(msg)); } catch {}
  }
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}
