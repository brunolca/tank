// « Le Photographe » (iteration 120): a toy tank in cream and black, an old wooden box camera with red leather bellows
// for a turret and a silver flash dish on a stick above it. It is a poor shot, but it loves a picture: when a foe stands
// in a clear line within PHOTO_SIGHT, it stops, raises its camera (« Souriez ! », PHOTO_WARN seconds, its cone shows on
// the floor) and takes the picture. « Clic-clac ! »: the flash dazzles every tank of the other side standing in the cone
// with nothing in between (walls, cork, a lamp... any solid thing casts a shadow), for PHOTO_DAZE seconds: no driving,
// no shooting, the stars of a dazed tank. Its friends then have an easy shot. Get out of the cone, or behind a wall,
// before the flash; or shoot it while it poses (it holds still, the camera up: the shot never comes).
// At night the flash also gives away for a moment everyone it dazzles. The client frames each picture in a polaroid.
import type { TankKind } from './constants';

export const PHOTOGRAPHER: TankKind = 'photographer';
/** Its map letter (handmade missions, the workshop). */
export const PHOTO_CHAR = '(';
/** Seconds before its first picture (± a little), then between two pictures. */
export const PHOTO_FIRST = 2;
export const PHOTO_EVERY = 6.5;
/** It raises its camera on a foe it can see in a clear line within so many tiles. */
export const PHOTO_SIGHT = 8.5;
/** Seconds it poses before the flash (it holds still: the moment to dodge, or to shoot it). It follows its foe for the first part of it. */
export const PHOTO_WARN = 1.1;
export const PHOTO_TRACK = 0.55;
/** The flash: how far it reaches (tiles) and the half-width of its cone (radians). */
export const PHOTO_REACH = 9.5;
export const PHOTO_HALF = 0.45;
/** Seconds a dazzled tank sees stars, then seconds before a flash can dazzle it again. */
export const PHOTO_DAZE = 1.3;
export const PHOTO_SAFE = 2.2;
/** Seconds it winds the film after the flash (it holds still, no shot). */
export const PHOTO_WIND = 0.35;
/** At night, seconds a dazzled tank stays given away. */
export const PHOTO_REVEAL = 1.6;
/** What a 'photo' event tells: it raises its camera (angle: toward its foe), the flash (n: tanks dazzled), it was shot while posing. */
export const PHOTO_POSE = 0;
export const PHOTO_FLASH = 1;
export const PHOTO_CUT = 2;
/** Colours: its cream hull, the black of the camera, the red leather of the bellows, the brass, the silver dish. */
export const PHOTO_CREAM = 0xeadfc4;
export const PHOTO_BLACK = 0x1d1b1f;
export const PHOTO_BELLOWS = 0xa8322c;
export const PHOTO_BRASS = 0xd6a540;
export const PHOTO_SILVER = 0xd9dde3;

/** Its timer to the next picture, the pose (seconds left, the foe it frames, the angle of its cone), the film winding. */
export interface PhotoState {
  t: number;
  warn: number;
  foe: number;
  ang: number;
  wind: number;
}

export function newPhoto(): PhotoState {
  return { t: PHOTO_FIRST + Math.random() * 0.6, warn: 0, foe: 0, ang: 0, wind: 0 };
}

/** Is the point (px, py) in the cone of a flash fired from (x, y) toward ang (distance and angle only, no walls)? */
export function inFlash(x: number, y: number, ang: number, px: number, py: number, r = 0): boolean {
  const dx = px - x, dy = py - y, d = Math.hypot(dx, dy);
  if (d > PHOTO_REACH + r) return false;
  if (d < 0.6) return true;
  let a = Math.atan2(dy, dx) - ang;
  a = Math.atan2(Math.sin(a), Math.cos(a));
  return Math.abs(a) <= PHOTO_HALF + Math.asin(Math.min(1, r / d));
}
