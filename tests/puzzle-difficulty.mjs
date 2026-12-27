import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// 프로젝트 루트에서 node tests/puzzle-difficulty.mjs 실행
const { outputFiles } = await build({
  stdin: {
    contents: `
      export * from './src/data/puzzles';
      export * from './src/components/puzzle/verifyAnswers';
      export * from './src/components/puzzle/matchsticks';
      export * from './src/components/puzzle/SlidingMarbleBoard';
      export { SpotDiagram } from './src/components/puzzle/SpotDiagrams';
    `,
    resolveDir: process.cwd(),
  },
  write: false,
  bundle: true,
  platform: 'browser',
  format: 'esm',
  define: { 'process.env.NODE_ENV': '"production"' },
});
const game = await import('data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64'));
const { PUZZLES, verifySwitchAnswer, verifyTransferAnswer } = game;
const puzzle = (id) => PUZZLES['puzzle-' + id];
const check = (id, initial, solved) => {
  const p = puzzle(id);
  const verify = p.type === 'switch' ? verifySwitchAnswer : verifyTransferAnswer;
  assert.equal(p.hints.length, 3, id);
  assert.equal(verify(p, initial), false, id);
  assert.equal(verify(p, solved), true, id);
  console.log(id, 'PASS');
};

const path = '0,0 1,0 2,0 3,0 3,1 2,1 2,2 1,2 1,3 0,3 0,4 1,4 2,4 2,3 3,3 3,4'.split(' ');
check('009', [game.PATH_START], path);
assert(!verifySwitchAnswer(puzzle('009'), path.toSpliced(5, 1, '3,2')));
assert(!verifySwitchAnswer(puzzle('009'), path.toSpliced(4, 1, '2,1')));

check('011', [], ['L1','L3','L5']);
check('012', { j8: 8, j5: 0, j3: 0 }, { j8: 4, j5: 4, j3: 0 });
assert(!verifyTransferAnswer(puzzle('012'), { j8: 4, j5: 4, j3: 1 }));
const directions = ['\\','/','/','\\','/','/','\\'];
const mirrors = Object.fromEntries(directions.map((v,i) => ['M' + (i + 1), v]));
check('022', game.INITIAL_MIRRORS, mirrors);
const sudoku = {};
for (const [i, value] of [...'2314413232411423'].entries()) {
  sudoku[Math.floor(i/4) + ',' + i%4] = Number(value);
}
check('024', game.SUDOKU_GIVEN, sudoku);
check('027', [], ['dome','tree','pot','cup','ink','lens','seal']);
const initial = puzzle('029').initialValves;
const open = initial.slice();
for (const i of [0,2,3,6]) {
  for (let j = Math.max(0, i - 1); j <= Math.min(6, i + 1); j++) open[j] = !open[j];
}
check('029', initial, open);
assert(!verifySwitchAnswer(puzzle('029'), [true]));
check('032', ['C1','C2','C3','','E1','E2','E3'], ['E1','E2','E3','','C1','C2','C3']);

const svg = renderToStaticMarkup(createElement(game.SpotDiagram, { diagramKey: 'ladder' }));
const pipes = [...svg.matchAll(/<line x1="(\d+)" y1="(\d+)" x2="(\d+)" y2="\2"/g)]
  .map(([,left,y,right]) => ({ left: Number(left), right: Number(right), y: Number(y) }))
  .sort((a,b) => b.y - a.y);
assert.equal(pipes.length, 10);
const ladder = puzzle('035');
const destinations = ladder.spots.map(spot => {
  let x = spot.x * 4;
  for (const pipe of pipes) {
    if (x === pipe.left) x = pipe.right;
    else if (x === pipe.right) x = pipe.left;
  }
  return ladder.spots.findIndex(s => s.x * 4 === x) + 1;
});
assert.deepEqual(destinations, [5,2,4,3,1]);
assert.equal(ladder.spots[destinations.indexOf(3)].id, ladder.correctSpotId);
console.log('035', destinations);

for (const id of ['014', '017', '031', '040']) {
  const layout = game.MATCH_LAYOUTS['puzzle-' + id];
  const verify = (matches) => verifySwitchAnswer(puzzle(id), matches);
  for (const solution of layout.solutions) {
    // 원래 자리에 남길 성냥을 먼저 고르고, 나머지 성냥을 빈 곳에 옮깁니다.
    const remaining = solution.slice();
    const matches = layout.initial.map((initial) => {
      const index = remaining.findIndex((target) => game.fitsMatch(initial, target));
      return index < 0 ? null : remaining.splice(index, 1)[0];
    }).map((match) => match ?? remaining.shift());
    check(id, layout.initial, matches);
    const moved = matches.findIndex((match, i) => !game.fitsMatch(match, layout.initial[i]));
    const { x, angle } = matches[moved];
    const changed = (dx, degrees) => matches.with(moved, { ...matches[moved], x: x + dx, angle: angle + degrees });
    assert(verify(changed(0.12, 8)), id);
    assert(verify(changed(-0.12, -8)), id);
    assert(verify(changed(0, 180)), id);
    assert(!verify(changed(0.121, 0)), id);
    assert(!verify(changed(0, 8.01)), id);
    assert(!verify(changed(0, -8.01)), id);
    assert(!verify(matches.with(moved, matches[(moved + 1) % matches.length])), id);
    assert(!verify(matches.slice(1)), id);
  }
}

function solveBFS(cols, rows, pieces) {
  const targetIdx = pieces.findIndex((p) => p.target);
  assert.notEqual(targetIdx, -1);
  const startPos = pieces.map((p) => (p.dir === 'h' ? p.x : p.y));
  const encode = (pos) => pos.join(',');
  const visited = new Set([encode(startPos)]);
  const queue = [{ pos: startPos, path: [] }];
  for (let i = 0; i < queue.length; i++) {
    const { pos, path } = queue[i];
    const tp = pieces[targetIdx];
    if (pos[targetIdx] + tp.len === cols) {
      return { solvable: true, minMoves: path.length, solution: path };
    }
    const grid = Array.from({ length: rows }, () => Array(cols).fill(-1));
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      const base = pos[i];
      for (let k = 0; k < p.len; k++) {
        const cx = p.dir === 'h' ? base + k : p.x;
        const cy = p.dir === 'v' ? base + k : p.y;
        grid[cy][cx] = i;
      }
    }
    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      const base = pos[i];
      for (const delta of [-1, 1]) {
        let step = 1;
        while (true) {
          const nBase = base + delta * step;
          const checkCell = delta < 0 ? nBase : nBase + p.len - 1;
          if (p.dir === 'h') {
            if (checkCell < 0 || checkCell >= cols || grid[p.y][checkCell] !== -1) break;
          } else {
            if (checkCell < 0 || checkCell >= rows || grid[checkCell][p.x] !== -1) break;
          }
          const nextPos = [...pos];
          nextPos[i] = nBase;
          const key = encode(nextPos);
          if (!visited.has(key)) {
            visited.add(key);
            queue.push({ pos: nextPos, path: [...path, `${p.id}${delta > 0 ? '+' : '-'}${step}`] });
          }
          step++;
        }
      }
    }
  }
  return { solvable: false, minMoves: -1, solution: [] };
}

for (const id of ['007', '036', '042']) {
  const config = puzzle(id).slidingConfig;
  const start = game.createInitialSlidingPositions(config.pieces);
  const result = solveBFS(config.cols, config.rows, config.pieces);
  assert.equal(result.minMoves, config.minMoves, id);
  if (id === '042') assert.ok(result.minMoves >= 22 && result.minMoves <= 26, id);
  const solved = { ...start };
  for (const move of result.solution) {
    const [, piece, shift] = move.match(/([A-Z]+)([+-]\d+)/);
    solved[piece] += Number(shift);
  }
  check(id, start, solved);
  console.log(id, result.minMoves, result.solution.join(' '));
}
