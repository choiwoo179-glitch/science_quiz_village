import { DialPuzzle, SwitchPuzzle, TransferPuzzle } from '../../types/game';
import { MATCH_LAYOUTS, verifyMatches } from './matchsticks';
import { HIDDEN_SUNS } from './HiddenDetailBoard';
import { isSlidingSolved } from './SlidingMarbleBoard';

export const PATH_ROWS = 4;
export const PATH_COLS = 5;
export const PATH_BLOCKED = new Set(['0,1', '0,2', '1,1', '3,2']);
export const PATH_START = '0,0';
export const PATH_END = '3,4';
export const PATH_TOTAL_STONES = PATH_ROWS * PATH_COLS - PATH_BLOCKED.size; // 16

export const MIRROR_GRID_SIZE = 5;
export const MIRROR_COORDS: Record<string, string> = {
  '3,0': 'M1',
  '3,1': 'M2',
  '0,1': 'M3',
  '0,4': 'M4',
  '2,4': 'M5',
  '2,2': 'M6',
  '4,2': 'M7',
};
export const MIRROR_OBSTACLES = new Set(['1,2', '3,4']);
export const INITIAL_MIRRORS: Record<string, '/' | '\\'> = {
  M1: '/',
  M2: '\\',
  M3: '\\',
  M4: '/',
  M5: '\\',
  M6: '\\',
  M7: '/',
};

// 4x4 X-Sudoku (rows, cols, 2x2 boxes, AND both main diagonals contain 1..4) — unique with 4 givens
export const SUDOKU_GIVEN: Record<string, number> = {
  '0,0': 2,
  '1,2': 3,
  '2,3': 1,
  '3,1': 4,
};
export const SUDOKU_SOLUTION = [
  [2, 3, 1, 4],
  [4, 1, 3, 2],
  [3, 2, 4, 1],
  [1, 4, 2, 3],
];

// No.011: 3 straight cuts from 6 candidate lines separating 7 raisins (unique triple: L1, L3, L5)
export const CAKE_LINES = [
  { id: 'L1', label: '① 하단 사선', x1: 24, y1: 153, x2: 236, y2: 113 },
  { id: 'L2', label: '② 중앙 하향선', x1: 24, y1: 86, x2: 236, y2: 144 },
  { id: 'L3', label: '③ 우하 대각선', x1: 92, y1: 18, x2: 227, y2: 184 },
  { id: 'L4', label: '④ 세로 중앙선', x1: 130, y1: 18, x2: 130, y2: 184 },
  { id: 'L5', label: '⑤ 좌하 대각선', x1: 149, y1: 18, x2: 59, y2: 184 },
  { id: 'L6', label: '⑥ 상단 가로선', x1: 24, y1: 68, x2: 236, y2: 68 },
];
export const CAKE_RAISINS = [
  { x: 122, y: 34 },
  { x: 58, y: 84 },
  { x: 196, y: 72 },
  { x: 128, y: 110 },
  { x: 42, y: 168 },
  { x: 128, y: 164 },
  { x: 214, y: 144 },
];
export const CAKE_SOLUTION = ['L1', 'L3', 'L5'];

export function traceLightBeam(mirrors: Record<string, '/' | '\\'>): {
  segments: { x1: number; y1: number; x2: number; y2: number }[];
  reachedPot: boolean;
} {
  let r = 0,
    c = 0;
  let dr = 1,
    dc = 0;
  const maxIdx = MIRROR_GRID_SIZE - 1;
  const segments: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const visited = new Set<string>();

  segments.push({ x1: 0.5, y1: 0, x2: 0.5, y2: 0.5 });

  for (let step = 0; step < 50; step++) {
    const key = `${r},${c}`;
    const stateKey = `${key},${dr},${dc}`;
    if (visited.has(stateKey)) break;
    visited.add(stateKey);

    if (r === maxIdx && c === maxIdx) {
      return { segments, reachedPot: true };
    }

    if (MIRROR_COORDS[key]) {
      const m = mirrors[MIRROR_COORDS[key]] ?? '/';
      if (m === '\\') {
        const nextDr = dc;
        const nextDc = dr;
        dr = nextDr;
        dc = nextDc;
      } else {
        const nextDr = -dc;
        const nextDc = -dr;
        dr = nextDr;
        dc = nextDc;
      }
    }

    const nr = r + dr;
    const nc = c + dc;
    if (nr < 0 || nr > maxIdx || nc < 0 || nc > maxIdx || MIRROR_OBSTACLES.has(`${nr},${nc}`)) {
      segments.push({ x1: c + 0.5, y1: r + 0.5, x2: c + 0.5 + dc * 0.5, y2: r + 0.5 + dr * 0.5 });
      break;
    }
    segments.push({ x1: c + 0.5, y1: r + 0.5, x2: nc + 0.5, y2: nr + 0.5 });
    r = nr;
    c = nc;
  }
  return { segments, reachedPot: false };
}

export function verifySwitchAnswer(puzzle: SwitchPuzzle, value: unknown): boolean {
  if (puzzle.mode === 'switches') {
    const arr = Array.isArray(value) ? (value as string[]) : [];
    const expected = puzzle.correctOnIds ?? [];
    return arr.length === expected.length && expected.every((id) => arr.includes(id));
  }
  if (puzzle.mode === 'valves') {
    const arr = Array.isArray(value) ? (value as boolean[]) : [];
    const count = puzzle.initialValves?.length ?? 7;
    return arr.length === count && arr.every((open) => open === true);
  }
  if (puzzle.mode === 'path') {
    const path = Array.isArray(value) ? (value as string[]) : [];
    if (path.length !== PATH_TOTAL_STONES) return false;
    if (path[0] !== PATH_START || path[path.length - 1] !== PATH_END) return false;
    const seen = new Set<string>();
    for (let i = 0; i < path.length; i++) {
      const cur = path[i];
      if (typeof cur !== 'string' || PATH_BLOCKED.has(cur) || seen.has(cur)) return false;
      const [r, c] = cur.split(',').map(Number);
      if (r < 0 || r >= PATH_ROWS || c < 0 || c >= PATH_COLS || cur !== `${r},${c}`) return false;
      seen.add(cur);
      if (i > 0) {
        const [pr, pc] = path[i - 1].split(',').map(Number);
        if (Math.abs(r - pr) + Math.abs(c - pc) !== 1) return false;
      }
    }
    return true;
  }
  if (puzzle.mode === 'mirrors') {
    const mirrors =
      value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Record<string, '/' | '\\'>)
        : {};
    return traceLightBeam(mirrors).reachedPot;
  }
  if (puzzle.mode === 'sudoku') {
    const b =
      value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Record<string, number>)
        : {};
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (b[`${r},${c}`] !== SUDOKU_SOLUTION[r][c]) return false;
      }
    }
    return true;
  }
  if (puzzle.mode === 'matchstick') {
    return verifyMatches(MATCH_LAYOUTS[puzzle.id], value);
  }
  if (puzzle.mode === 'cake_cut') {
    const arr = Array.isArray(value) ? (value as string[]) : [];
    return arr.length === CAKE_SOLUTION.length && CAKE_SOLUTION.every((id) => arr.includes(id));
  }
  if (puzzle.mode === 'hidden_odd') {
    return value === 'lamp';
  }
  if (puzzle.mode === 'hidden_count') {
    const arr = Array.isArray(value) ? (value as string[]) : [];
    return arr.length === HIDDEN_SUNS.length && HIDDEN_SUNS.every((s) => arr.includes(s.id));
  }
  if (puzzle.mode === 'deduction') {
    const arr = Array.isArray(value) ? (value as string[]) : [];
    const expected = puzzle.correctOnIds ?? [];
    return arr.length === expected.length && expected.every((id) => arr.includes(id));
  }
  return false;
}

export function verifyTransferAnswer(puzzle: TransferPuzzle, value: unknown): boolean {
  if (puzzle.mode === 'jugs') {
    const st = value as { j8?: number; j5?: number; j3?: number } | undefined;
    return st?.j8 === 4 && st.j5 === 4 && st.j3 === 0;
  }
  if (puzzle.mode === 'scale') {
    return value === 5;
  }
  if (puzzle.mode === 'beaker') {
    return value === puzzle.correctBeakerId;
  }
  if (puzzle.mode === 'carts') {
    const s = Array.isArray(value) ? (value as string[]) : [];
    return (
      s.length === 7 &&
      s[0].startsWith('E') &&
      s[1].startsWith('E') &&
      s[2].startsWith('E') &&
      s[3] === '' &&
      s[4].startsWith('C') &&
      s[5].startsWith('C') &&
      s[6].startsWith('C')
    );
  }
  if (puzzle.mode === 'sliding' && puzzle.slidingConfig) {
    const pos =
      value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Record<string, number>)
        : {};
    return isSlidingSolved(puzzle.slidingConfig, pos);
  }
  if (puzzle.mode === 'jar_lab') {
    const st = value as { tool?: string; part?: string; tested?: boolean } | undefined;
    return Boolean(st?.tested && st.tool === 'hot' && st.part === 'lid');
  }
  return false;
}

export function verifyDialAnswer(puzzle: DialPuzzle, value: unknown): boolean {
  if (puzzle.mode === 'gears') {
    const st = value as { dir?: string; turns?: number } | undefined;
    return st?.dir === puzzle.correctDirection && st?.turns === puzzle.correctTurns;
  }
  if (puzzle.mode === 'pressure') {
    if (puzzle.pressureRange && typeof value === 'number') {
      return value >= puzzle.pressureRange.validMin && value <= puzzle.pressureRange.validMax;
    }
    return value === puzzle.correctPressure;
  }
  return false;
}
