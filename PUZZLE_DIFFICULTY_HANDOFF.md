# 『사이언스 퍼즐 빌리지』 수수께끼 난이도 상향 작업 인계서

> 작성: 2026-12-27 09:55 (KST)
> 목적: 다른 LLM이 **수수께끼 난이도 상향 작업**의 설계 및 완료 기록.
> 프로젝트 전체 맥락(스토리·캐릭터·에셋·폴더 구조)은 기존 [`PROJECT_HANDOFF.md`](./PROJECT_HANDOFF.md)를 먼저 읽을 것. 이 문서는 그 이후의 작업만 다룬다.

---

## 0. 작업 완료 현황

| 단계 | 상태 |
|---|---|
| 1. 난이도 상향 퍼즐 수학 설계·증명 (solver 스크립트) | ✅ 완료 |
| 2. 검증 로직(`verifyAnswers.ts`) + 인터랙티브 보드 UI 수정 | ✅ 완료 |
| 3. `src/data/puzzles.ts` 문제 지문·힌트·해설·설정 갱신 | ✅ 13문항 완료 |
| 4. `npm run build` + 감사 스크립트 + 브라우저 QA | ✅ 완료. No.025 선택 이미지 누락 1건 |

- `npm run build` 통과. `node tests/puzzle-difficulty.mjs`로 13문항 정답 판정, 사다리 경로, 구슬 최소 이동 수(11·16·25수)를 재검증할 수 있습니다.
- Edge 1280×800 제작자 모드에서 13문항 모두 정답 제출 성공. 콘솔 오류와 화면 잘림 0건. No.035 사다리 버튼 정렬과 구슬 한 번 드래그 시 이동 횟수를 수정했습니다.
- 전체 감사에서 `puzzle-025-candles.jpg` 누락 1건 확인. 내장 양초 SVG 표시를 확인했습니다. 진행 검사에서 12개 장면과 `ending_clear` 도달을 확인했습니다.
- 아래 설계 및 작업 순서는 기존 인계 기록입니다.

---

## 1. 프로젝트 기본 정보

- **경로**: `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine`
- **스택**: React 18 + TypeScript + Vite. 단일 IIFE 번들(`dist/game.js`, `dist/game.css`) → 루트 `index.html`을 `file://`로 더블클릭 실행 가능 + GitHub Pages 호환. (`index.html`은 `app.html` 템플릿에서 빌드 시 생성)
- **빌드**: `npm run build` (= `tsc --noEmit && vite build`). 소스 수정 후 반드시 실행해야 루트 `index.html`/`dist`가 갱신됨.
- **OS/셸**: Windows PowerShell 5.1 → `&&`, `||` 금지. `;` 사용. 복잡한 로직은 `node -e` 대신 `.mjs` 스크립트 파일로 작성.
- **퍼즐 총 42문항** (레이튼풍 28 : 과학 14). 이 비율·문항 수 유지.
- **진행 플래그 절대 변경 금지**: `rewardFlag` (`solved_002, 004, 008, 009, 015, 019, 021, 023, 028, 030, 036, 038`, `ending_clear`) 및 `solvedDialogueId` 연결. 이 플래그들이 장면 잠금 해제(스토리 게이팅)에 쓰인다.

### 사용자 요청 원문 (현재 작업)
> "수수께끼 난이도가 너무 낮은 듯해. 수학 계산 문제 말고, 퍼즐이나 케이크 자르기 등의 수수께끼 난이도가 너무 낮아서 수수께끼 난이도 수준을 지금보다 더 높여줘."

→ **계산형(input) 문제는 건드리지 않고**, 조작형/공간/논리 퍼즐만 상향. 모든 퍼즐은 solver로 **해가 존재하고(필요시 유일하고) 최소 수가 증명된 것**만 사용.

### 사용자 응답 스타일 선호 (이 세션에서 지정)
- `caveman ultra`: 한국어 유지, 짧은 단편 문장, 인사/요약/맺음말 없음. 코드·경로·숫자는 그대로.
- `ponytail`: 최소 변경, 기존 패턴 재사용, 비자명 로직엔 assert 자체검증, 답변 끝에 "생략/미확인 항목·리스크" 1~2줄.

---

## 2. 퍼즐 모듈 구조 (리팩토링 완료 상태)

```
src/components/puzzle/
├─ PuzzleView.tsx            # 퍼즐 화면 셸. createInitialInteractiveVal()에서 보드 초기값 정의
├─ verifyAnswers.ts          # ★ 모든 정답 판정 + 퍼즐 상수(경로/거울/스도쿠/케이크/성냥) 단일 소스
├─ SwitchBoard.tsx           # switch 타입: valves, path, mirrors, sudoku, matchstick, cake_cut, hidden_*, deduction, switches
├─ TransferBoard.tsx         # transfer 타입: jugs, scale, beaker, carts, sliding, jar_lab
├─ SlidingMarbleBoard.tsx    # 구슬 꺼내기(러시아워) 보드. slidingConfig로 구동
├─ HiddenDetailBoard.tsx     # No.004 모순찾기, No.027 숨은 태양, No.039 추리 카드
├─ SpotDiagrams.tsx          # spot 타입 배경 SVG (No.035 사다리 포함)
├─ ScaleBoard.tsx, ArrangeBoard.tsx, MemoPad.tsx, PuzzleModals.tsx, richText.tsx, PuzzleIllustration.tsx
└─ science/ (DialBoard, ExperimentContraptions, CircuitBoardContraption)
src/data/puzzles.ts          # 42문항 데이터 (지문/힌트/해설/설정)
src/types/game.ts            # 타입 (SwitchPuzzle, TransferPuzzle, slidingConfig 등)
```

---

## 3. 난이도 상향 설계표 (✅ 모두 solver로 증명됨)

Solver 스크립트(대화 scratch 폴더):
- `C:\Users\최우진\.gemini\antigravity\brain\9b2cb698-7c36-4015-9fe5-23999c92be40\scratch\design-hard-puzzles.mjs` (011, 009, 022, 029, 024, 012, 032, 007, 036 증명. ⚠️ 마지막 042 랜덤 탐색 구간이 매우 느림 → 끝까지 안 돌려도 됨)
- `...\scratch\solve-rest.mjs` (042, 035, 040 증명. 수 초 내 종료)

| No. | 모드 | 기존 | 상향 후 | 증명된 정답/최소 수 | UI 코드 |
|---|---|---|---|---|---|
| 011 | `cake_cut` | 직선 2번, 건포도 4개 | **후보선 6개 중 3개 선택, 건포도 7개를 7조각으로** (3직선 최대 7영역) | 유일해 `L1, L3, L5` (모든 건포도와 선 거리 ≥13px) | ✅ |
| 009 | `path` | 4×3, 돌 10개 | **5열×4행, 이끼 4개(`0,1` `0,2` `1,1` `3,2`), 돌 16개** 한붓그리기 | 유일 경로(11회 꺾임): `0,0→1,0→2,0→3,0→3,1→2,1→2,2→1,2→1,3→0,3→0,4→1,4→2,4→2,3→3,3→3,4` | ✅ |
| 022 | `mirrors` | 4×4, 거울 4 | **5×5, 거울 7개(M1~M7), 기둥 2개(`1,2` `3,4`)** | 128조합 중 유일해: `M1 \ , M2 / , M3 / , M4 \ , M5 / , M6 / , M7 \` (7개 모두 경유) | ✅ |
| 029 | `valves` | 5개 대칭 | **7개 비대칭 Lights-Out** (자신+양옆 토글) | 초기 `[닫,열,열,열,닫,닫,닫]` = `[false,true,true,true,false,false,false]`. 유일해: **1·3·4·7번** 1회씩 | ✅ (밸브 개수에 맞춰 SVG 폭 자동) |
| 024 | `sudoku` | 4×4 일반, 힌트 6칸 | **4×4 X-스도쿠** (행·열·2×2 + **양 대각선**도 1~4 중복 금지), **힌트 4칸** | 힌트 `{0,0:2, 1,2:3, 2,3:1, 3,1:4}` → 유일해 `[[2,3,1,4],[4,1,3,2],[3,2,4,1],[1,4,2,3]]` | ✅ (대각선 칸 ✦ 표시) |
| 012 | `jugs` | 5L/3L + 무한 수도(채우기/비우기) | **8L·5L·3L, 수도 없음(붓기만), (8,0,0)→(4,4,0)** | 최소 7수: `8→5, 5→3, 3→8, 5→3, 8→5, 5→3, 3→8` | ✅ (붓기 버튼 6개 + 이동 횟수) |
| 032 | `carts` | 2대 vs 2대, 5칸 | **3대 vs 3대, 7칸** (개구리 점프) | 최소 15수 (클릭 슬롯 인덱스 0-base: `2,4,5,3,1,0,2,4,6,5,3,1,2,4,3`) | ✅ (7칸 레일 + 이동 횟수) |
| 007 | `sliding` | 5×5, 6수 | **5×5, 최소 11수** | 아래 §5 배치 | ✅ |
| 036 | `sliding` | 5×5, 9수 | **6×6, 최소 16수** | 아래 §5 배치 | ✅ |
| 042 | `sliding` | 6×6, 15수 | **6×6, 최소 25수** (12블록) | 아래 §5 배치 | ✅ |
| 035 | `spot`(ladder) | 사다리 4개·파이프 5개, 정답 B | **사다리 5개(A~E)·파이프 10개** | ⚠️ **현재 SVG 기준 정답 = D** (§4 확인) | ✅ SVG 및 spots |
| 040 | `matchstick` | `6 + 4 = 4` (흔한 문제) | **`6 - 4 = 9`**, 첫 숫자·연산자·결과 숫자 모두 조작 가능 | 1개 이동 유일해: **`5 + 4 = 9`** (6의 왼쪽아래 세로 막대 → `-`의 세로 자리) | ✅ |
| 027 | `hidden_count` | 태양 5개, 눈에 잘 띔 | **태양 7개**, 배경색에 가깝게 위장·축소 | 추가: 토분 화분 옆면(`pot` 151,195), 잉크병 유리(`ink` 255,193) | ✅ |

---

## 4. ⚠️ No.035 사다리 — 반드시 확인할 함정

- solver(`solve-rest.mjs`)는 맨 위 파이프를 `{from:2,to:3,y:54}`로 계산 → `{A:5,B:4,C:3,D:2,E:1}` (정답 C).
- 그런데 **실제 `SpotDiagrams.tsx`에는 맨 위 파이프를 `{from:1,to:2,y:54}`로 넣었다** (C 출발이 직선처럼 보이는 단조로움을 피하려는 의도).
- 현재 SVG 기준 수동 추적 결과: **A→5번, B→2번, C→4번, D→★3번, E→1번 → 정답 D**.
- `puzzles.ts`에 `correctSpotId: 'D'`를 적용했습니다. `tests/puzzle-difficulty.mjs`에서 실제 SVG를 렌더링해 경로를 확인합니다.
- 현재 SVG 파이프(아래→위 순서 = 배열 순서):
  `01@194, 23@182, 12@164, 34@150, 01@134, 23@120, 12@102, 34@88, 01@70, 12@54`
- 사다리 x좌표: `[52,126,200,274,348]` / viewBox 400 → spot `x%` = **13, 31.5, 50, 68.5, 87**, `y: 88`.

---

## 5. 구슬 꺼내기 새 배치 (BFS 최소 수 증명됨) — `puzzles.ts`에 그대로 넣을 것

> 기존 퍼즐의 `color` 값은 원하는 대로 지정(없으면 `WOOD_PALETTE` 자동). id `ORB`가 target. `exitRow: 2`.

### No.007 — 5×5, `minMoves: 11`
```ts
pieces: [
  { id: 'ORB', x: 0, y: 2, len: 2, dir: 'h', target: true },
  { id: 'A', x: 1, y: 0, len: 2, dir: 'v' },
  { id: 'B', x: 2, y: 0, len: 2, dir: 'v' },
  { id: 'C', x: 4, y: 3, len: 2, dir: 'v' },
  { id: 'D', x: 1, y: 4, len: 2, dir: 'h' },
  { id: 'E', x: 0, y: 3, len: 2, dir: 'v' },
  { id: 'F', x: 2, y: 2, len: 2, dir: 'v' },
  { id: 'H', x: 4, y: 0, len: 2, dir: 'v' },
],
// 최적해: C-1, D+2, F+1, ORB+1, E-3, ORB-1, F-1, D-3, C+1, F+1, ORB+3
// (부호: h블록 +=오른쪽, v블록 +=아래, 숫자=칸 수)
```

### No.036 — **6×6**, `minMoves: 16` (cols/rows를 6으로 변경!)
```ts
pieces: [
  { id: 'ORB', x: 0, y: 2, len: 2, dir: 'h', target: true },
  { id: 'A', x: 4, y: 3, len: 2, dir: 'v' },
  { id: 'B', x: 3, y: 2, len: 2, dir: 'v' },
  { id: 'C', x: 1, y: 5, len: 2, dir: 'h' },
  { id: 'D', x: 5, y: 4, len: 2, dir: 'v' },
  { id: 'E', x: 0, y: 4, len: 2, dir: 'v' },
  { id: 'F', x: 3, y: 0, len: 2, dir: 'v' },
  { id: 'H', x: 4, y: 0, len: 2, dir: 'v' },
  { id: 'I', x: 2, y: 2, len: 2, dir: 'v' },
  { id: 'J', x: 0, y: 0, len: 3, dir: 'h' },
  { id: 'K', x: 1, y: 4, len: 2, dir: 'h' },
],
// 최적해: B+1, F+1, H+1, J+3, I-2, ORB+1, E-4, ORB-1, K-1, I+3, ORB+1, E+1, J-3, F-1, H-1, ORB+3
```

### No.042 — 6×6, `minMoves: 25`
```ts
pieces: [
  { id: 'ORB', x: 0, y: 2, len: 2, dir: 'h', target: true },
  { id: 'A', x: 4, y: 0, len: 3, dir: 'v' },
  { id: 'B', x: 0, y: 5, len: 2, dir: 'h' },
  { id: 'C', x: 3, y: 3, len: 2, dir: 'v' },
  { id: 'D', x: 1, y: 3, len: 2, dir: 'h' },
  { id: 'E', x: 2, y: 1, len: 2, dir: 'v' },
  { id: 'F', x: 3, y: 5, len: 2, dir: 'h' },
  { id: 'H', x: 2, y: 4, len: 2, dir: 'v' },
  { id: 'I', x: 5, y: 0, len: 2, dir: 'v' },
  { id: 'J', x: 3, y: 1, len: 2, dir: 'v' },
  { id: 'K', x: 5, y: 3, len: 2, dir: 'v' },
  { id: 'L', x: 1, y: 0, len: 2, dir: 'v' },
  { id: 'M', x: 2, y: 0, len: 2, dir: 'h' },
],
// 최적해: A+1, F+1, C+1, D+1, I+1, M+2, E-1, J-1, ORB+2, L+3, ORB-2, E+1, J+1, M-4, E-1, I-1, J-1, ORB+2, L-2, D-2, C-1, H-1, F-2, A+2, ORB+2
```
> No.042는 A·D·F의 배치를 바꿔 최소 25수가 필요합니다. 24수 이내의 모든 이동을 탐색해 출구 도달이 불가능함을 확인했습니다.

---

## 6. 이미 수정된 소스 파일 (2단계 상세)

### `src/components/puzzle/verifyAnswers.ts` (전면 재작성)
- `PATH_ROWS=4, PATH_COLS=5, PATH_BLOCKED, PATH_START='0,0', PATH_END='3,4', PATH_TOTAL_STONES=16`. path 검증은 길이·시작·끝뿐 아니라 **인접성·중복·이끼 칸** 전부 검사.
- `MIRROR_GRID_SIZE=5, MIRROR_COORDS(7개), MIRROR_OBSTACLES=Set(['1,2','3,4']), INITIAL_MIRRORS`(정답 아닌 초기 배치). 기존 `MIRROR_OBSTACLE`(단수) export는 **삭제됨**.
- `traceLightBeam` 5×5 대응(도착 `4,4`).
- `SUDOKU_GIVEN`(4칸), `SUDOKU_SOLUTION` export.
- `CAKE_LINES`(6개, id/label/좌표), `CAKE_RAISINS`(7개), `CAKE_SOLUTION=['L1','L3','L5']`.
- `MatchState`에 **`d3: boolean[]` 추가**. `INITIAL_MATCH_STATE` = 6, `-`, 9. 검증은 7-세그먼트 디코딩 후 `a ± 4 === c` 수식 판정(정답 하드코딩 아님).
- `jugs`: `j8===4 && j5===4`. `carts`: 7칸 `E,E,E,'',C,C,C`.

### `src/components/puzzle/PuzzleView.tsx`
- `createInitialInteractiveVal`: valves 기본값 7개, mirrors `{...INITIAL_MIRRORS}`, jugs `{j8:8,j5:0,j3:0}`, carts `['C1','C2','C3','','E1','E2','E3']`. `INITIAL_MIRRORS` import 추가.

### `src/components/puzzle/SwitchBoard.tsx`
- valves: 밸브 개수에 따라 viewBox 폭(7개 → 560)·간격·휠 반지름 자동 계산.
- path: 5×4 SVG(viewBox 460×282), 진행 숫자 표시, 16칸 기준 문구.
- mirrors: 5×5 그리드, 기둥 2개, 7거울.
- sudoku: 대각선 칸 ✦ 표시·배경 강조 + 하단 X-스도쿠 규칙 안내.
- matchstick: `makeDigitSegs(prefix, ox)`로 d1(x=12)·d3(x=334) 생성, 가운데 고정 4, 세그먼트 id `d10~d16`, `d30~d36`, `opVert`. 세그먼트 인덱스 순서 `[a(상), b(우상), c(우하), d(하), e(좌하), f(좌상), g(중)]`.
- cake_cut: 6개 선 + ①~⑥ 배지 + 3열 버튼, 3개까지 선택(초과 시 오래된 것 제거), 3개일 때 제출 가능.

### `src/components/puzzle/TransferBoard.tsx`
- 최상단에 `const [moves, setMoves] = useState(0)` 추가(이동 횟수 표시용; 초기화 시 `boardResetKey`로 리마운트되어 0으로 리셋).
- jugs: 8L/5L/3L 주전자 3개 + 붓기 버튼 6개(불가능하면 disabled), "최소 7수" 표시.
- carts: 7칸 레일(viewBox 580×166), "최소 15수" 표시, `data-slot-idx` 속성.

### `src/components/puzzle/HiddenDetailBoard.tsx`
- `HIDDEN_SUNS` 7개 (`dome, tree, pot, cup, ink, lens, seal`), 각 글리프 scale 축소·색 배경에 근접하게 위장. 카운터 `/ {HIDDEN_SUNS.length}`.

### `src/components/puzzle/SpotDiagrams.tsx`
- ladder: 5개 사다리·10개 파이프 (§4 참고).

---

## 7. 적용한 작업 순서

### 7-1. `src/data/puzzles.ts` 갱신 (13문항)
각 문항의 `prompt`, `instruction`, `hints`(3개, 마지막은 거의 정답), `solutionTitle`, `solutionExplanation`, 필요 시 `maxPicarats`(난이도 상향이므로 +5~+15 권장)를 새 설계에 맞게 다시 쓴다. **`rewardFlag`/`solvedDialogueId`/`id`/`number`/`category`/`locationName`은 그대로.**

| No. | 꼭 바꿀 필드 |
|---|---|
| 007 | `slidingConfig.minMoves: 11`, `pieces`(§5), 힌트/해설 |
| 009 | 지문 "가로 5칸 × 세로 4칸, 이끼 4곳, 16개 돌", 힌트(출발 오른쪽·아래쪽 이끼 때문에 왼쪽 열을 끝까지 내려가야 함 → 3,1에서 다시 올라감 → 오른쪽 위 구석 0,4 경유 → 2,3을 거쳐 3,3→도착), 해설 경로 |
| 011 | 지문 "건포도 7개, 직선 3번, 7조각에 1개씩", instruction "6개 후보선 중 3개", 힌트(3직선이 서로 모두 교차하고 교점이 케이크 안에 있어야 7조각 → 가운데 삼각형 조각 필요 → 정답 ①③⑤) |
| 012 | 제목 "8L·5L·3L로 물 나누기", 지문(8L 가득, 수도 없음, 버리기 금지, 8L과 5L에 4L씩), 힌트·해설(§3 7수) |
| 022 | 지문 "거울 7개, 기둥 2개, 5×5", 힌트(기둥 `3,4` 때문에 오른쪽 열로 곧장 못 내려감 → M5에서 왼쪽 → M6 아래 → M7 오른쪽), 해설 |
| 024 | 지문에 **양 대각선 규칙 추가**, 힌트 4칸 기준, 해설 해답 4행 |
| 027 | 제목/지문/힌트/해설 "5개"→"7개", 추가 위치(토분 화분 옆면, 잉크병 유리) 반영 |
| 029 | 제목 "7개 증기 밸브", `initialValves: [false,true,true,true,false,false,false]`, 지문 상태 문자열, 힌트(같은 밸브 2번=원상태, 왼쪽부터 순서대로 결정하는 '전파' 방식), 해설 "1·3·4·7번" |
| 032 | 지문 "7칸, 3대 vs 3대", 목표 `[빈][빈][빈][빈칸][석탄][석탄][석탄]`, 힌트(같은 종류 연속 금지, 1→2→3→3→3→2→1 이동 패턴), 해설 15수 |
| 035 | 제목 "5갈래 사다리", 지문 A~E, `spots` 5개(§4 x%), `correctSpotId`(현재 SVG면 **'D'**), 힌트(★3에서 거꾸로 추적), 해설 |
| 036 | `slidingConfig.cols: 6, rows: 6, minMoves: 16`, `pieces`(§5), 지문의 블록 개수/이름(`A~K`, 10개 블록), 힌트/해설 |
| 040 | 지문 `6 - 4 = 9`, "정답 1가지", 힌트(결과 9는 그대로 두는 게 핵심 / 6에서 하나 빼면 5 / 그 막대로 -를 +로), 해설 `5 + 4 = 9` |
| 042 | `minMoves: 25`, `pieces`(§5, 12블록), 지문 블록 개수, 힌트/해설 |

### 7-2. 빌드·검증
```powershell
cd C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine
npm run build
node C:\Users\최우진\.gemini\antigravity\brain\9b2cb698-7c36-4015-9fe5-23999c92be40\scratch\audit-full-game.mjs
node C:\Users\최우진\.gemini\antigravity\brain\9b2cb698-7c36-4015-9fe5-23999c92be40\scratch\verify-progression.mjs
```
- `audit-full-game.mjs`는 `puzzle-025-candles.jpg` 누락 경고만 정상(아직 이미지 미제작, SVG 폴백 있음).
- 감사 스크립트가 옛 상수(5개 태양, 4×4 거울 등)를 하드코딩하고 있으면 함께 갱신.
- **권장: 검증기 단위 테스트 `.mjs` 작성** — 각 증명된 정답이 `verifySwitchAnswer/verifyTransferAnswer`에서 `true`, 초기값은 `false`인지 assert. (TS라 `esbuild`/`tsx`로 import하거나 로직 복제)
- 브라우저 QA: `scratch\static-ghpages-test.mjs`를 데몬으로 띄우고, 게임에서 **제작자 모드 ON**(트렁크에서 미발견 퍼즐도 열림) 후 13문항을 실제로 풀어 확인. 1280×800에서 넘침/잘림/콘솔 에러 0 확인. 끝나면 서버 종료.

---

## 8. 초기 주의점 및 처리 결과

1. TypeScript 검사 및 빌드 통과.
2. 거울 분기에서 조건부 `useMemo`를 제거하고 `traceLightBeam`을 직접 호출합니다.
3. `TransferBoard`의 `useState`는 컴포넌트 최상단(조건 분기 전)에 있어 훅 규칙 OK.
4. 저장 데이터 호환: 이전 세이브에 옛 형식 값이 남아도 퍼즐 화면 진입 시 `createInitialInteractiveVal`로 새로 만들므로 문제없음(퍼즐 입력값은 저장 안 함). 단 이미 `solved`인 퍼즐은 그대로 해결 상태 유지.
5. No.039 케이크 카드, 관련 대사 및 탐색 라벨과 일러스트 안내 문구를 갱신했습니다.
6. No.027의 참고 일러스트는 일기장 배경 그림입니다. 태양 7개는 오른쪽 조작 보드 SVG에 있습니다.
7. No.042는 최소 25수로 목표 범위(22~26수)를 충족합니다.

---

## 9. 난이도 상향 전 완료 작업

- 모든 조작형 퍼즐을 SVG/CSS 장치로 시각화(저울·볼트, 밸브 휠, 레일 수레, 거울 광선 등), 9문항 객관식 → 구슬 꺼내기 3개·숨은그림 2개·반전 1개·실험형 3개로 교체, 42/42 E2E 브라우저 QA 통과.
- 스토리 진행 게이팅(`unlockFlag`/`lockMessage`, 장면 11개 + 클라이맥스 핫스팟 3개), 힌트 코인 호버 시각 피드백 제거(`.hotspot-silent-coin`), `verify-progression.mjs`로 소프트락 0 확인.
- 코드 리팩토링: `InteractiveBoards.tsx`/`ScienceContraptions.tsx` 모놀리스 분해 → §2 구조. 공용 CSS 클래스 `theme.css`로 추출.
