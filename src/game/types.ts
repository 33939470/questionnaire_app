export type MechState = 'idle' | 'walk' | 'attack' | 'defend' | 'hit';
export type ScreenState = 'menu' | 'battle' | 'result';
export type Facing = 'left' | 'right';

export interface Mech {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  hp: number;
  maxHp: number;
  facing: Facing;
  state: MechState;
  stateTimer: number;
  velocityX: number;
  velocityY: number;
  isPlayer: boolean;
  color: string;
  accentColor: string;
  name: string;
  attackCooldown: number;
  flashTimer: number;
  shieldHealth: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface DamageText {
  x: number;
  y: number;
  text: string;
  life: number;
  maxLife: number;
  color: string;
}

export interface GameState {
  screen: ScreenState;
  player: Mech;
  enemy: Mech;
  particles: Particle[];
  damageTexts: DamageText[];
  cameraShake: number;
  winner: string | null;
  frameCount: number;
  stars: { x: number; y: number; speed: number; size: number }[];
  groundY: number;
}

export interface Keys {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  attack: boolean;
  defend: boolean;
}
