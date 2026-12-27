// 각 성냥의 중심 좌표는 성냥 길이 단위, 각도는 화면의 오른쪽을 0°로 한 시계 방향입니다.
export type Match = { x: number; y: number; angle: number };

type MatchLayout = {
  initial: Match[];
  solutions: Match[][];
  moves: number;
  width: number;
  height: number;
  fixed?: Match[];
  slots?: Match[];
};

const stick = (x: number, y: number, angle = 0): Match => ({ x, y, angle });
const vertical = (x: number, y: number) => stick(x, y, 90);

// No.014. 가운데 위 정사각형과 아래 양쪽 정사각형을 잇는 가로 성냥.
const topSquare = [stick(0, -1), vertical(-0.5, -0.5), vertical(0.5, -0.5), stick(0, 0)];
const squareSide = (side: number) => [
  stick(side, 0), vertical(side * 1.5, 0.5), stick(side, 1), vertical(side * 0.5, 0.5),
];
const squareSolutions = [-1, 1].map((side) => [
  ...topSquare, ...squareSide(side), vertical(-side * 0.5, 0.5), stick(0, 1), stick(side, -1), vertical(side * 1.5, -0.5),
]);

// No.017. 나란한 두 삼각형의 밑변 사이에 세 번째 삼각형을 끼웁니다.
const h = Math.sqrt(3) / 2;
const triangle = (x: number, y: number) => [
  stick(x - 0.25, y - h / 2, -60), stick(x + 0.25, y - h / 2, 60), stick(x, y),
];
const triangleSolutions = [-1, 1].flatMap((side) => [-h / 2, h / 2].map((y) => [
  ...triangle(0, y), ...triangle(0, y + h), ...triangle(side * 0.75, y + h / 2),
]));

// No.031. 머리, 등뼈, 꼬리는 두고 몸통의 네 변으로 갈비뼈를 만듭니다.
const fish = [
  stick(-1 - h / 2, -0.25, -30), stick(-1 - h / 2, 0.25, 30), vertical(-1, 0),
  stick(-0.5, 0), stick(0.5, 0), stick(1 + h / 2, -0.25, -30), stick(1 + h / 2, 0.25, 30),
];

// No.040. 기존 등식의 점선 자리와 고정된 4, 등호를 유지합니다.
const digit = (x: number) => [
  stick(x, -1), vertical(x + 0.5, -0.5), vertical(x + 0.5, 0.5),
  stick(x, 1), vertical(x - 0.5, 0.5), vertical(x - 0.5, -0.5), stick(x, 0),
];
const first = digit(-3);
const result = digit(3);
const four = digit(0);
const plus = vertical(-1.5, 0);
const nine = result.filter((_, i) => i !== 4);

export const MATCH_LAYOUTS: Record<string, MatchLayout> = {
  'puzzle-014': {
    initial: [...topSquare, ...squareSide(-1), ...squareSide(1)],
    solutions: squareSolutions, moves: 3, width: 4.6, height: 3.2,
  },
  'puzzle-017': {
    initial: [-h / 2, h / 2, h * 1.5].flatMap((y) => triangle(0, y)),
    solutions: triangleSolutions, moves: 3, width: 3.6, height: 3.6,
  },
  'puzzle-031': {
    initial: [...fish, stick(-0.5, -0.5), stick(-0.5, 0.5), stick(h / 2, -0.25, 30), stick(h / 2, 0.25, -30)],
    solutions: [[...fish, ...[-0.75, -0.25, 0.25, 0.75].map((x) => vertical(x, 0))]],
    moves: 4, width: 4.6, height: 2.4,
  },
  'puzzle-040': {
    initial: [...first.filter((_, i) => i !== 1), ...nine],
    solutions: [[...first.filter((_, i) => i !== 1 && i !== 4), plus, ...nine]],
    slots: [...first, plus, ...result],
    fixed: [stick(-1.5, 0), four[1], four[2], four[5], four[6], stick(1.5, -0.2), stick(1.5, 0.2)],
    moves: 1, width: 7.6, height: 2.8,
  },
};

export function fitsMatch(actual: Match, target: Match): boolean {
  // 양 끝을 바꿔 놓아도 같은 선분입니다.
  const angle = Math.abs(actual.angle - target.angle) % 180;
  return Math.min(angle, 180 - angle) <= 8 && Math.hypot(actual.x - target.x, actual.y - target.y) <= 0.12 + 1e-9;
}

export function countMoved(layout: MatchLayout, matches: Match[]): number {
  return matches.filter((match, i) => !fitsMatch(match, layout.initial[i])).length;
}

export function verifyMatches(layout: MatchLayout, value: unknown): boolean {
  if (!layout || !Array.isArray(value) || value.length !== layout.initial.length) return false;
  if (!value.every((m) => m && [m.x, m.y, m.angle].every(Number.isFinite))) return false;
  if (countMoved(layout, value) !== layout.moves) return false;
  // 허용 범위가 겹치지 않으므로 각 목표 위치를 한 개씩만 채우면 됩니다.
  return layout.solutions.some((solution) =>
    solution.every((target) => value.some((match) => fitsMatch(match, target)))
  );
}
