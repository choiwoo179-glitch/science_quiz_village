import { Puzzle } from '../types/game';

/**
 * 『사이언스 퍼즐 빌리지』 전체 42문항 수수께끼 데이터
 * - 레이튼풍 추리/논리/공간/수리: 28문항 (2/3)
 * - 중학교 과학 원리 포함 수수께끼: 14문항 (1/3)
 */
export const PUZZLES: Record<string, Puzzle> = {
  'puzzle-001': {
    id: 'puzzle-001',
    number: '001',
    chapterLabel: '프롤로그',
    category: 'layton',
    title: '엘즈업행 특급 4인 좌석',
    locationName: '엘즈업행 기차 안',
    type: 'arrange',
    maxPicarats: 25,
    picaratPenalty: 5,
    prompt:
      '엘즈업 마을로 향하는 기차의 한 줄 4개 좌석(왼쪽 1번 창가 ~ 오른쪽 4번 복도)에 슈타인 경, 클라라, 차장, 기자 네 사람이 앉으려 합니다.\n\n' +
      '1. 슈타인 경은 1번(창가)에 앉지 않으며, 클라라와 바로 옆자리에 앉습니다.\n' +
      '2. 차장은 맨 끝자리(1번 또는 4번)에 앉고, 기자보다 번호가 큰 자리에 앉습니다.\n' +
      '3. 기자는 클라라보다 작은 번호에 앉지만, 바로 옆자리는 아닙니다.\n\n' +
      '네 사람의 자리를 왼쪽 1번부터 4번까지 배치하세요.',
    instruction: '아래 인물 카드를 눌러 1번~4번 좌석에 순서대로 배치하세요.',
    items: [
      { id: 'stein', label: '슈타인 경', subtitle: '과학 탐정', color: '#8f5d24' },
      { id: 'clara', label: '클라라', subtitle: '탐정 조수', color: '#3b7367' },
      { id: 'conductor', label: '차장', subtitle: '열차 승무원', color: '#3f5475' },
      { id: 'reporter', label: '기자', subtitle: '여행객', color: '#7a4b7d' },
    ],
    correctOrder: ['reporter', 'stein', 'clara', 'conductor'],
    hints: [
      '조건 2를 먼저 보세요. 차장이 1번이면 기자가 그보다 작은 번호에 앉을 수 없습니다.',
      '따라서 차장은 반드시 4번입니다. 남은 1~3번 자리에 기자와 클라라가 바로 옆이 아니도록(거리 2 이상) 앉아야 합니다.',
      '1~3번 중 떨어져 앉으려면 기자가 1번, 클라라가 3번이어야 합니다. 남은 2번이 슈타인 경입니다!',
    ],
    solutionTitle: '기자 → 슈타인 경 → 클라라 → 차장!',
    solutionExplanation:
      '차장이 끝자리이면서 기자보다 번호가 크므로 4번이 확정됩니다. 남은 1~3번에서 기자가 클라라보다 왼쪽이면서 떨어져 있어야 하므로 기자(1번)·클라라(3번), 자연스럽게 슈타인 경이 2번이 됩니다.',
    solvedDialogueId: 'prologue_after_001',
    rewardFlag: 'solved_001',
  },

  'puzzle-002': {
    id: 'puzzle-002',
    number: '002',
    chapterLabel: '프롤로그',
    category: 'layton',
    title: '접힌 승차권의 펀치 구멍',
    locationName: '엘즈업 기차역 승강장',
    type: 'choice',
    maxPicarats: 30,
    picaratPenalty: 5,
    illustrationKey: 'ticket',
    prompt:
      '정사각형 모양의 엘즈업역 승차권을 먼저 왼쪽에서 오른쪽으로 반 접고, 다시 위에서 아래로 반 접어 작은 정사각형으로 만들었습니다.\n\n' +
      '역무원이 이 접힌 상태의 [왼쪽 위 모서리 안쪽]에 구멍 1개, [오른쪽 아래 모서리 안쪽]에 구멍 1개를 펀치로 뚫었습니다.\n\n' +
      '승차권을 다시 활짝 펼쳤을 때 나타나는 구멍 패턴은 어느 것일까요?',
    options: [
      { id: 'A', label: 'A. 중앙 4개 + 바깥 네 모서리 4개 (총 8개)', detail: '중앙에 2×2로 4개 모이고, 종이 네 귀퉁이에 각각 1개씩' },
      { id: 'B', label: 'B. 중앙 1개 + 바깥 네 모서리 4개 (총 5개)', detail: '가운데 큰 구멍 1개와 귀퉁이 4개' },
      { id: 'C', label: 'C. 가로 일렬 4개 + 세로 일렬 4개 (총 8개)', detail: '십자 모양으로 8개 배열' },
      { id: 'D', label: 'D. 왼쪽 위와 오른쪽 아래에만 2개씩 (총 4개)', detail: '대각선 두 모서리에만 구멍 위치' },
    ],
    correctOptionId: 'A',
    hints: [
      '종이를 두 번 반 접었으므로 총 4겹이 겹쳐 있습니다. 구멍 2개를 뚫었으니 펼치면 총 8개의 구멍이 생깁니다.',
      '왼쪽→오른쪽으로 접으면 왼쪽 변이 접힌 선, 위→아래로 접으면 위쪽 변이 접힌 선이 됩니다.',
      '두 접힌 선이 만나는 "왼쪽 위 모서리"는 펼쳤을 때 종이의 정중앙! 반대편 "오른쪽 아래"는 바깥 네 모서리가 됩니다.',
    ],
    solutionTitle: '정답은 A (중앙 4개 + 네 모서리 4개)입니다!',
    solutionExplanation:
      '두 접힌 선의 교점(왼쪽 위)은 펼쳤을 때 종이의 중심이므로 구멍 4개가 중앙에 2×2로 모여 나타나며, 대각선 반대편(오른쪽 아래)은 종이의 네 바깥 귀퉁이가 됩니다.',
    solvedDialogueId: 'vincent_after_002',
    rewardFlag: 'solved_002',
  },

  'puzzle-003': {
    id: 'puzzle-003',
    number: '003',
    chapterLabel: '제1장',
    category: 'layton',
    title: '황혼 시계탑의 울림',
    locationName: '안개 낀 시계탑 광장',
    type: 'input',
    maxPicarats: 30,
    picaratPenalty: 5,
    illustrationKey: 'clock',
    illustrationImage: './assets/puzzles/puzzle-003.jpg',
    prompt:
      '안개 낀 광장의 시계탑은 정각마다 그 시각의 숫자만큼 종을 울립니다.\n\n' +
      '시계탑이 6시를 알리기 위해 종을 6번 울리는 데 처음 울림부터 마지막 울림까지 정확히 10초가 걸렸습니다.\n\n' +
      '그렇다면 자정 12시를 알리기 위해 종을 12번 울릴 때, 처음 울림부터 마지막 울림까지는 몇 초가 걸릴까요?',
    inputMode: 'number',
    unit: '초',
    placeholder: '숫자 입력',
    acceptedAnswers: ['22'],
    hints: [
      '종이 6번 울릴 때 10초가 걸렸다고 해서 12번이 단순히 두 배인 20초는 아닙니다. 울림 사이의 "간격"을 세어 보세요.',
      '종을 6번 울리면 간격은 총 5번입니다. 5개의 간격이 10초이므로 간격 하나는 정확히 2초입니다.',
      '종을 12번 울릴 때 간격은 11번입니다. 11 × 2를 계산해 보세요!',
    ],
    solutionTitle: '정답은 22초입니다!',
    solutionExplanation:
      '울리는 횟수가 아니라 울림 사이의 간격에 걸리는 시간이 핵심입니다. 6번 울림의 간격은 5번(각 2초)이며, 12번 울림의 간격은 11번이므로 11 × 2 = 22초입니다.',
    solvedDialogueId: 'barnabas_after_003',
    rewardFlag: 'solved_003',
  },

  'puzzle-004': {
    id: 'puzzle-004',
    number: '004',
    chapterLabel: '제1장',
    category: 'layton',
    title: '광장 그림 속 숨은 모순 찾기',
    locationName: '안개 낀 시계탑 광장',
    type: 'switch',
    mode: 'hidden_odd',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '광장 게시판에 걸린 "햇살이 찬란하던 옛 엘즈업 시계탑 광장" 기념 그림에, 화가가 남긴 **기묘한 오류 1곳**이 숨어 있습니다!\n\n' +
      '오른쪽 그림을 구석구석 꼼꼼히 관찰한 뒤, **자연의 원리에 어긋나는 모순된 물체**를 그림에서 직접 찾아 클릭해 주세요.',
    instruction: '그림 속 A~E 물체 중 자연의 원리에 어긋나는 1곳을 찾아 클릭하세요.',
    hints: [
      '하늘의 **태양이 어느 쪽**에 떠 있는지부터 먼저 확인해 보세요! 태양은 그림의 왼쪽 위에 있습니다.',
      '빛은 직진하므로, 태양이 왼쪽에 있다면 모든 물체의 **그림자**는 반대쪽인 오른쪽으로 길게 드리워져야 합니다.',
      'A(시계탑), B(분수대), D(벤치), E(나무)의 그림자는 모두 오른쪽인데, **C(광장 가로등)** 만 그림자가 왼쪽(태양 쪽!)으로 뻗어 있습니다!',
    ],
    solutionTitle: '정답은 C. 광장 가로등의 거꾸로 된 그림자!',
    solutionExplanation:
      '태양이 왼쪽 하늘에 떠 있으므로 모든 물체의 그림자는 오른쪽으로 드리워져야 합니다. 오직 광장 가로등(C)만 그림자가 태양 방향인 왼쪽으로 향해 있어 그림 속 숨은 모순이었습니다!',
    solvedDialogueId: 'signpost_after_004',
    rewardFlag: 'solved_004',
  },

  'puzzle-005': {
    id: 'puzzle-005',
    number: '005',
    chapterLabel: '제1장',
    category: 'science',
    scienceTopic: '힘의 전달과 톱니바퀴',
    title: '시계탑 톱니바퀴의 맞물림',
    locationName: '안개 낀 시계탑 광장',
    type: 'dial',
    mode: 'gears',
    maxPicarats: 35,
    picaratPenalty: 5,
    illustrationKey: 'gears',
    prompt:
      '바르나바스의 수력 시계탑 내부에는 다섯 개의 톱니바퀴 A(24톱니) - B(12톱니) - C(18톱니) - D(9톱니) - E(16톱니)가 차례대로 맞물려 있습니다.\n\n' +
      '맨 앞의 A 바퀴를 [시계 방향]으로 정확히 2바퀴 돌렸을 때, 맨 끝의 E 바퀴는 어느 방향으로 몇 바퀴 돌게 될까요?',
    instruction: 'E 바퀴의 회전 방향과 회전 바퀴 수를 맞춰 주세요.',
    correctDirection: 'cw',
    correctTurns: 3,
    hints: [
      '맞물린 두 톱니바퀴는 항상 서로 반대 방향으로 돕니다. A(시계)→B(반시계)→C(시계)→D(반시계)→E(?)를 따라가 보세요.',
      '중간 바퀴(B, C, D)의 톱니 수에 헷갈리지 마세요! 한 줄로 맞물린 기어열은 모든 바퀴에서 지나가는 "총 톱니 수"가 똑같습니다.',
      'A가 2바퀴 돌면 24 × 2 = 48개의 톱니가 지나갑니다. E(16톱니)는 48 ÷ 16 바퀴 회전합니다!',
    ],
    solutionTitle: '시계 방향으로 3바퀴입니다!',
    solutionExplanation:
      '회전 방향은 맞물릴 때마다 반전되어 A→C→E 모두 시계 방향입니다. 또한 중간 톱니바퀴들은 이동한 총 톱니 수(24×2 = 48개)를 그대로 전달하므로 E는 48 ÷ 16 = 3바퀴 회전합니다.',
    rewardFlag: 'solved_005',
  },

  'puzzle-006': {
    id: 'puzzle-006',
    number: '006',
    chapterLabel: '제1장',
    category: 'layton',
    title: '고서점의 네 권의 연대기',
    locationName: '엘레나의 고서점 서재',
    type: 'arrange',
    maxPicarats: 40,
    picaratPenalty: 10,
    illustrationKey: 'books',
    prompt:
      '서재의 비밀 서랍을 열려면 네 권의 희귀 연대기(태양·달·별·안개)를 왼쪽 1번부터 4번까지 올바른 순서대로 꽂아야 합니다.\n\n' +
      '1. [태양]은 [달]보다 왼쪽에 있지만, 바로 옆에 붙어 있지는 않습니다.\n' +
      '2. [별]은 맨 왼쪽이나 맨 오른쪽 끝에 놓이지 않습니다.\n' +
      '3. [안개]는 [별]보다 오른쪽에, 그리고 [달]보다도 오른쪽에 놓입니다.',
    instruction: '책을 클릭해 1번~4번 서가에 순서대로 배치하세요.',
    items: [
      { id: 'sun', label: '태양의 서', subtitle: '황금 장정', color: '#c4862c' },
      { id: 'moon', label: '달의 서', subtitle: '은청 장정', color: '#4c6d8c' },
      { id: 'star', label: '별의 서', subtitle: '자주 장정', color: '#7a4b7d' },
      { id: 'mist', label: '안개의 서', subtitle: '청록 장정', color: '#4b7a6f' },
    ],
    correctOrder: ['sun', 'star', 'moon', 'mist'],
    hints: [
      '조건 3에서 [안개]는 [별]과 [달]보다 오른쪽에 있고, 조건 1에서 [태양]은 [달]보다 왼쪽입니다.',
      '따라서 [안개]가 네 권 중 맨 오른쪽(4번)입니다.',
      '남은 1~3번에서 [태양]과 [달]이 떨어져 있으려면 1번 태양, 2번 별, 3번 달 순서뿐입니다.',
    ],
    solutionTitle: '태양 → 별 → 달 → 안개 순서입니다!',
    solutionExplanation:
      '[안개]가 4번으로 확정되고, [태양]이 [달]의 왼쪽이면서 떨어져 있어야 하므로 1번 태양, 2번 별, 3번 달, 4번 안개가 유일한 해답입니다.',
    solvedDialogueId: 'elena_after_006',
    rewardFlag: 'solved_006',
  },

  'puzzle-007': {
    id: 'puzzle-007',
    number: '007',
    chapterLabel: '제1장',
    category: 'layton',
    title: '비밀 서랍의 황금 태양 구슬 (구슬 꺼내기 ①)',
    locationName: '엘레나의 고서점 서재',
    type: 'transfer',
    mode: 'sliding',
    maxPicarats: 50,
    picaratPenalty: 5,
    prompt:
      '엘레나의 서재에서 옛 분지 지도가 든 나무 상자를 발견했습니다. **황금 태양 구슬**을 오른쪽 출구로 꺼내면 서랍이 열립니다.\n\n' +
      '가로 블록(↔)은 좌우로, 세로 블록(↕)은 위아래로만 움직입니다. 블록을 한 번에 여러 칸 밀어도 1수입니다. **11수**에 도전해 보세요!',
    instruction: '블록을 드래그하거나 선택한 뒤 빈칸을 눌러 구슬을 오른쪽 출구로 옮기세요.',
    slidingConfig: {
      cols: 5,
      rows: 5,
      exitRow: 2,
      orbLabel: '황금 태양 구슬',
      minMoves: 11,
      pieces: [
        { id: 'ORB', x: 0, y: 2, len: 2, dir: 'h', target: true },
        { id: 'A', x: 1, y: 0, len: 2, dir: 'v', color: '#6b4c35' },
        { id: 'B', x: 2, y: 0, len: 2, dir: 'v', color: '#4d6e5e' },
        { id: 'C', x: 4, y: 3, len: 2, dir: 'v', color: '#4b627a' },
        { id: 'D', x: 1, y: 4, len: 2, dir: 'h', color: '#854c46' },
        { id: 'E', x: 0, y: 3, len: 2, dir: 'v', color: '#755678' },
        { id: 'F', x: 2, y: 2, len: 2, dir: 'v', color: '#856b38' },
        { id: 'H', x: 4, y: 0, len: 2, dir: 'v' },
      ],
    },
    hints: [
      '출구를 막은 F를 아래로 내릴 자리가 없습니다. 먼저 맨 아래 가로 블록 D를 오른쪽으로 옮길 길을 열어 보세요.',
      'C를 위로 1칸, D를 오른쪽으로 2칸, F를 아래로 1칸 옮기세요. 이제 구슬을 오른쪽으로 1칸 밀면 E가 위로 올라갈 수 있습니다.',
      'E를 맨 위로 올리고 구슬을 왼쪽 끝으로 돌려놓으세요. F를 위로 1칸, D를 왼쪽 끝으로, C와 F를 각각 아래로 1칸 옮기면 구슬이 빠져나갑니다.',
    ],
    solutionTitle: '찰칵! 황금 태양 구슬이 빠져나오며 비밀 서랍이 열렸습니다!',
    solutionExplanation:
      '최소 11수입니다. 구슬을 잠시 오른쪽으로 밀어 E를 올린 뒤 되돌리면 D가 왼쪽 끝까지 갈 수 있습니다. C와 F를 내리고 구슬을 오른쪽으로 3칸 밀면 서랍이 열립니다.',
    rewardFlag: 'solved_007',
  },

  'puzzle-008': {
    id: 'puzzle-008',
    number: '008',
    chapterLabel: '제1장',
    category: 'layton',
    title: '「XIX. 태양」 타로카드 마방진',
    locationName: '엘레나의 고서점 서재',
    type: 'input',
    maxPicarats: 40,
    picaratPenalty: 10,
    illustrationKey: 'tarot',
    prompt:
      '댐 주변에 흩어져 있던 「XIX. 태양」 타로카드 뒷면에는 3×3 황금 마방진이 그려져 있었습니다.\n\n' +
      '가로, 세로, 대각선의 세 숫자 합이 모두 똑같도록 채워져 있는데, 일부 숫자가 물에 젖어 지워졌습니다.\n\n' +
      '• 1행: [ ? ]  [   ]  [ 8 ]\n' +
      '• 2행: [ 5 ]  [   ]  [ 9 ]\n' +
      '• 3행: [ 6 ]  [ 11 ] [ 4 ]\n\n' +
      '맨 왼쪽 위 [ ? ] 칸에 들어갈 숫자는 무엇일까요?',
    inputMode: 'number',
    placeholder: '숫자 입력',
    acceptedAnswers: ['10'],
    hints: [
      '숫자가 모두 적혀 있는 3행을 먼저 더해 보세요. 모든 줄의 목표 합을 알 수 있습니다.',
      '3행의 합은 6 + 11 + 4 = 21입니다! 이제 세로 1열을 확인해 보세요.',
      '세로 1열 `? + 5 + 6 = 21`을 풀면 답이 바로 나오고, 2행 가운데(7)를 구해 대각선 `? + 7 + 4 = 21`로도 검산됩니다!',
    ],
    solutionTitle: '정답은 10입니다!',
    solutionExplanation:
      '3행의 합이 6+11+4 = 21이므로 모든 줄의 합은 21입니다. 세로 1열에서 21 - 5 - 6 = 10이 도출됩니다.',
    solvedDialogueId: 'elena_after_008',
    rewardFlag: 'solved_008',
  },

  'puzzle-009': {
    id: 'puzzle-009',
    number: '009',
    chapterLabel: '제1장',
    category: 'layton',
    title: '말라버린 강바닥 징검다리',
    locationName: '말라버린 강변 다리',
    type: 'switch',
    mode: 'path',
    maxPicarats: 50,
    picaratPenalty: 5,
    prompt:
      '말라버린 강바닥에 **가로 5칸, 세로 4칸**의 징검다리가 있습니다. 이끼 낀 4곳은 미끄러워 밟을 수 없습니다.\n\n' +
      '왼쪽 위에서 출발해 오른쪽 아래까지 **돌 16개를 각각 한 번씩** 밟아 주세요. 상하좌우로 맞닿은 돌로만 이동할 수 있습니다.',
    instruction: '돌을 순서대로 누르세요. 지나온 돌을 누르면 그 자리까지 되돌아갑니다.',
    hints: [
      '출발점 오른쪽 두 칸과 2행 2열이 이끼로 막혀 있습니다. 왼쪽 끝을 따라 맨 아래까지 내려가세요.',
      '4행 2열에서 위로 꺾으세요. 오른쪽 위 구석은 왼쪽에서 들어가 아래로 빠져나와야 합니다.',
      '왼쪽 아래 구석부터 `→ ↑ → ↑ → ↑ →` 순서로 오른쪽 위에 도착하세요. 마지막은 `↓ ↓ ← ↓ →`입니다.',
    ],
    solutionTitle: '징검다리 16개를 한 번씩 밟았습니다!',
    solutionExplanation:
      '왼쪽 위에서 출발해 아래 순서로 건너는 길이 유일합니다. 오른쪽 위 구석을 지나 3행 4열에서 아래로 꺾으면 마지막 돌에 닿습니다.\n\n`↓ ↓ ↓ → ↑ → ↑ → ↑ → ↓ ↓ ← ↓ →`',
    solvedDialogueId: 'toby_after_009',
    rewardFlag: 'solved_009',
  },

  'puzzle-010': {
    id: 'puzzle-010',
    number: '010',
    chapterLabel: '제1장',
    category: 'science',
    scienceTopic: '액체의 압력(수압)',
    title: '엘즈업 댐의 수압 설계도',
    locationName: '봉인된 엘즈업 댐 수문',
    type: 'spot',
    diagramKey: 'dam_pressure',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '댐 관리실 벽에 붙어 있는 4개의 저수조 단면도입니다. 물이 꼭대기까지 가득 찼을 때 **바닥 수문이 받는 수압(단위 면적당 물의 압력)이 가장 큰 저수조**는 어느 것일까요?\n\n' +
      '• A: 폭 20 m (매우 넓음) · 깊이 4 m\n' +
      '• B: 폭 12 m (넓음) · 깊이 6 m\n' +
      '• C: 폭 3 m (매우 좁음) · 깊이 8 m\n' +
      '• D: 계단형 폭 15 m · 깊이 5 m',
    boardTitle: '저수조 단면도 — 바닥 수압이 가장 큰 수조를 클릭하세요',
    spots: [
      { id: 'A', label: 'A 수조 (깊이 4m)', x: 24, y: 34, radius: 10 },
      { id: 'B', label: 'B 수조 (깊이 6m)', x: 66, y: 34, radius: 10 },
      { id: 'C', label: 'C 수조 (깊이 8m)', x: 24, y: 76, radius: 10 },
      { id: 'D', label: 'D 수조 (깊이 5m)', x: 70, y: 76, radius: 10 },
    ],
    correctSpotId: 'C',
    hints: [
      '저수조에 들어 있는 물의 전체 부피(양)가 많다고 해서 바닥의 "수압"이 무조건 큰 것은 아닙니다.',
      '액체 내부의 수압은 그릇의 모양이나 폭과 무관하게 오직 "수면으로부터의 수직 깊이"에 비례합니다!',
      '폭은 가장 좁지만 수심이 8 m로 가장 깊은 저수조를 선택하세요.',
    ],
    solutionTitle: '정답은 C 수조(깊이 8 m)입니다!',
    solutionExplanation:
      '수압은 액체의 밀도와 수직 깊이(h)에만 비례하며 물의 전체 폭이나 양과는 무관합니다. 따라서 깊이가 8 m로 가장 깊은 C 수조 바닥의 수압이 가장 큽니다.',
    solvedDialogueId: 'dam_after_010',
    rewardFlag: 'solved_010',
  },

  'puzzle-011': {
    id: 'puzzle-011',
    number: '011',
    chapterLabel: '제2장',
    category: 'layton',
    title: '물레방아 빵집의 건포도 케이크',
    locationName: '멈춰 선 물레방아 빵집',
    type: 'switch',
    mode: 'cake_cut',
    maxPicarats: 45,
    picaratPenalty: 5,
    prompt:
      '피에르가 만든 케이크에 건포도 7개가 박혀 있습니다. 손님 일곱 명에게 한 조각씩 나눠 주려 합니다.\n\n' +
      '**직선으로 딱 3번** 잘라 7조각을 만들고, 각 조각에 건포도가 하나씩 들어가게 하세요. 건포도를 가르면 안 됩니다.',
    instruction: '후보선 6개 중 자를 선 3개를 선택하세요.',
    hints: [
      '첫 칼질로 2조각이 생깁니다. 두 번째 칼질로 2조각, 세 번째 칼질로 3조각을 더 만들려면 어디서 선들이 만나야 할까요?',
      '세 선이 케이크 안에서 서로 다른 세 점에서 만나야 합니다. 가운데 건포도 하나를 감싸는 삼각형을 찾아보세요.',
      '③과 ⑤로 양쪽을 나눈 뒤 ①로 삼각형의 밑변을 만드세요.',
    ],
    solutionTitle: '①, ③, ⑤로 자르면 7조각이 됩니다!',
    solutionExplanation:
      '③과 ⑤가 케이크 위쪽에서 만나 4조각이 생깁니다. ①이 두 선을 각각 한 번씩 가로질러 3조각이 더 생깁니다. 가운데 삼각형과 바깥쪽 여섯 조각에 건포도가 하나씩 들어갑니다.',
    rewardFlag: 'solved_011',
  },

  'puzzle-012': {
    id: 'puzzle-012',
    number: '012',
    chapterLabel: '제2장',
    category: 'layton',
    title: '8L·5L·3L로 물 나누기',
    locationName: '멈춰 선 물레방아 빵집',
    type: 'transfer',
    mode: 'jugs',
    maxPicarats: 45,
    picaratPenalty: 5,
    prompt:
      '피에르가 8L 주전자에 물을 가득 담아 왔습니다. 눈금 없는 5L와 3L 우유통은 비어 있습니다. 수도는 끊겼고 물을 버릴 수도 없습니다.\n\n' +
      '한 번 부으면 **붓는 통이 비거나 받는 통이 가득 찰 때까지** 멈출 수 없습니다. 8L 주전자와 5L 우유통에 **4L씩** 나눠 주세요.',
    instruction: '어느 통에서 어느 통으로 부을지 선택하세요.',
    hints: [
      '먼저 8L에서 5L로, 다시 5L에서 3L로 부으세요. 5L 통에 2L가 남습니다.',
      '3L 통을 8L 주전자에 비우고, 5L 통에 남은 2L를 3L 통으로 옮기세요. 이제 3L 통에는 1L만 더 들어갑니다.',
      '8L에서 5L로 가득 채우고 5L에서 3L로 1L를 부으세요. 마지막으로 3L 통의 물을 모두 8L 주전자에 돌려주세요.',
    ],
    solutionTitle: '물 한 방울 버리지 않고 4L씩 나눴습니다!',
    solutionExplanation:
      '최소 7번입니다. 숫자는 통의 용량을 나타냅니다.\n`8→5, 5→3, 3→8, 5→3, 8→5, 5→3, 3→8`\n여섯 번째에 5L 통에 4L가 남습니다. 마지막에 주전자의 1L에 3L를 더하면 두 통에 4L씩 남습니다.',
    rewardFlag: 'solved_012',
  },

  'puzzle-013': {
    id: 'puzzle-013',
    number: '013',
    chapterLabel: '제2장',
    category: 'science',
    scienceTopic: '열과 우리 생활 (고체의 열팽창)',
    title: '열리지 않는 황금 꿀병 뚜껑 실험대',
    locationName: '멈춰 선 물레방아 빵집',
    type: 'transfer',
    mode: 'jar_lab',
    maxPicarats: 35,
    picaratPenalty: 5,
    illustrationImage: './assets/puzzles/puzzle-013.jpg',
    prompt:
      '피에르의 유리 꿀병에 씌워진 **황동 금속 뚜껑**이 꽉 끼어 아무리 힘을 줘도 열리지 않습니다.\n\n' +
      '병을 깨뜨리지 않고 뚜껑을 여는 올바른 **온도 도구(뜨거운 물 / 얼음물)**와 **적용 부위(황동 뚜껑 / 유리병 몸통)**를 골라 직접 실험해 뚜껑을 열어 주세요!',
    instruction: '도구와 적용 부위를 선택해 [열팽창 실험하기]로 꿀병 뚜껑을 여세요.',
    hints: [
      '대부분의 고체는 온도가 올라가면 부피가 늘어납니다(열팽창).',
      '같은 온도로 데웠을 때 유리보다 **금속(황동)**이 훨씬 더 크게 팽창합니다!',
      '`🔥 뜨거운 물`을 `황동 뚜껑` 부위에만 적용해 실험하면 뚜껑이 넓어지며 퐁! 하고 열립니다.',
    ],
    solutionTitle: '성공! 뜨거운 물로 황동 뚜껑을 열팽창시켜 열었습니다!',
    solutionExplanation:
      '금속(황동)은 유리보다 열팽창 정도가 훨씬 크므로, 황동 뚜껑 부분을 뜨거운 물로 데우면 뚜껑이 유리 입구보다 더 많이 팽창해 틈이 생기며 쉽게 열립니다. (보상으로 내열 밀폐 개스킷을 얻었습니다!)',
    solvedDialogueId: 'pierre_after_013',
    rewardFlag: 'solved_013',
  },

  'puzzle-014': {
    id: 'puzzle-014',
    number: '014',
    chapterLabel: '제2장',
    category: 'layton',
    title: '세탁소의 성냥개비 정사각형',
    locationName: '그을음 낀 세탁소 골목',
    type: 'switch',
    mode: 'matchstick',
    maxPicarats: 40,
    picaratPenalty: 10,
    prompt:
      '마르타 부인이 성냥개비 12개로 작은 정사각형 세 개를 만들었습니다. **성냥개비 3개만 옮겨 정사각형 5개**를 만들어 주세요.\n\n' +
      '작은 정사각형을 둘러싼 큰 정사각형도 세어 보세요. 성냥개비는 모두 사용합니다.',
    instruction: '몸통을 끌어 옮기고 양끝을 끌어 회전하세요.',
    hints: [
      '한 변에 성냥 하나를 쓰는 작은 정사각형 네 개를 한곳에 모아 보세요.',
      '위쪽 정사각형과 아래쪽 정사각형 하나를 남기세요. 그 사이에는 이미 세 변이 있습니다.',
      '오른쪽 아래를 남긴다면 왼쪽 끝의 세로 성냥과 위아래 가로 성냥을 옮기세요. 아래 가운데에 밑변을 하나 놓고 오른쪽 위에 나머지 두 변을 채우세요.',
    ],
    solutionTitle: '작은 정사각형 4개와 큰 정사각형 1개!',
    solutionExplanation:
      '아래 한쪽 정사각형에서 바깥쪽 세 변을 떼어 냅니다. 가운데 아래에 가로 성냥 하나를 놓고, 반대쪽 위에 가로와 세로 성냥을 하나씩 놓으면 2×2 모양이 됩니다. 바깥 테두리까지 세면 모두 5개입니다.',
    rewardFlag: 'solved_014',
  },

  'puzzle-015': {
    id: 'puzzle-015',
    number: '015',
    chapterLabel: '제2장',
    category: 'science',
    scienceTopic: '산·염기 지시약과 중화 반응',
    title: '붉어진 손수건과 양배추 지시약',
    locationName: '그을음 낀 세탁소 골목',
    type: 'transfer',
    mode: 'beaker',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '공장 매연이 섞인 빗물을 맞자, **자주색 양배추 천연 염료**로 물들인 마르타 부인의 손수건이 **붉은색**으로 변해 버렸습니다.\n\n' +
      '• 양배추 지시약 색 변화표:\n' +
      '  식초(산성) → 붉은색 / 증류수·소금물(중성) → 보라색 / 베이킹소다수(염기성) → 청록색\n\n' +
      '산성 빗물로 붉어진 손수건을 중화시켜 원래의 **중성(보라색)** 으로 되돌리려면 어떤 용액을 대야에 조금 넣어야 할까요?',
    instruction: '적절한 용액을 클릭해 대야의 색 변화를 확인한 뒤 제출하세요.',
    beakerOptions: [
      { id: 'vinegar', label: '식초 (산성)', color: '#d9934c', resultColor: '#b52b2b', note: '산성이 더 강해져 진한 붉은색이 되었습니다!' },
      { id: 'water', label: '증류수 (중성)', color: '#8ac2de', resultColor: '#c95d5d', note: '조금 묽어졌지만 여전히 붉은 산성 상태입니다.' },
      { id: 'salt', label: '소금물 (중성)', color: '#9eb8c7', resultColor: '#c95d5d', note: '중성이라 산성을 중화시키지 못했습니다.' },
      { id: 'soda', label: '베이킹소다수 (약염기성)', color: '#4d9c8e', resultColor: '#6d4c8c', note: '중화 반응으로 원래의 고운 보라색으로 돌아왔습니다!' },
    ],
    correctBeakerId: 'soda',
    hints: [
      '양배추 지시약이 식초처럼 붉은색이 되었다는 것은 공장 매연이 섞인 빗물이 "산성"이라는 뜻입니다.',
      '산성을 중화해 원래의 중성(보라색)으로 되돌리려면 반대 성질인 "염기성" 용액이 필요합니다.',
      '약염기성인 베이킹소다수를 조금 넣어 중화 반응을 일으켜 보세요!',
    ],
    solutionTitle: '정답은 베이킹소다수(약염기성)입니다!',
    solutionExplanation:
      '공장 매연 속 황산화물이 빗물에 녹아 산성비가 되어 염료가 붉어졌습니다. 약염기성인 베이킹소다수를 넣으면 산과 염기가 만나는 중화 반응으로 보라색을 되찾습니다. (보상으로 다층 면 거름망을 얻었습니다!)',
    solvedDialogueId: 'martha_after_015',
    rewardFlag: 'solved_015',
  },

  'puzzle-016': {
    id: 'puzzle-016',
    number: '016',
    chapterLabel: '제2장',
    category: 'layton',
    title: '오토 영감의 8개 황동 볼트',
    locationName: '그을음 낀 세탁소 골목',
    type: 'transfer',
    mode: 'scale',
    maxPicarats: 45,
    picaratPenalty: 10,
    prompt:
      '오토 영감의 철물점 상자 안에 겉모습이 똑같은 **8개의 황동 볼트(#1~#8)** 가 들어 있습니다. 이 중 **단 1개만 속이 비어 살짝 가볍습니다.**\n\n' +
      '양팔저울을 **최대 2번만** 사용하여 가벼운 불량 볼트를 찾아 지목해 주세요!',
    instruction: '볼트를 눌러 좌/우 접시에 올리고 [저울 재기](2회 제한)로 가벼운 볼트를 찾아내세요.',
    hints: [
      '처음에 4개 vs 4개로 나누면 1번 만에 4개가 남아, 남은 1회 측정으로 확정할 수 없습니다!',
      '저울에 올리지 않고 밖에 남겨두는 묶음까지 포함해 **3그룹(3개 · 3개 · 2개)** 으로 나누세요.',
      '1차로 `1,2,3 vs 4,5,6`을 재세요! 기울면 가벼운 쪽 3개 중 `1개 vs 1개`를 재면 2회 만에 100% 찾아냅니다!',
    ],
    solutionTitle: '가벼운 불량 볼트는 5번이었습니다!',
    solutionExplanation:
      '양팔저울은 매번 좌·우·평형의 3가지 결과를 알려주므로 3·3·2로 분할하면 2회 측정($3^2=9$개까지 식별 가능)만으로 불량 볼트(#5)를 반드시 특정할 수 있습니다.',
    solvedDialogueId: 'otto_after_016',
    rewardFlag: 'solved_016',
  },

  'puzzle-017': {
    id: 'puzzle-017',
    number: '017',
    chapterLabel: '제2장',
    category: 'layton',
    title: '약국의 성냥개비 정삼각형',
    locationName: '베아트리체의 약국 실험실',
    type: 'switch',
    mode: 'matchstick',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '베아트리체가 성냥개비 9개로 정삼각형 세 개를 세로로 늘어놓았습니다. **성냥개비 3개만 옮겨 정삼각형 4개**를 만들어 주세요.\n\n' +
      '성냥개비 하나가 정삼각형 한 변의 길이입니다. 세 삼각형 사이의 빈 공간도 살펴보세요.',
    instruction: '몸통을 끌어 옮기고 양끝을 끌어 회전하세요.',
    hints: [
      '정삼각형 하나를 통째로 옮겨도 됩니다. 빈 공간에 거꾸로 선 삼각형을 만들 수 있을까요?',
      '위쪽 두 삼각형을 그대로 두세요. 위 삼각형의 밑변 절반과 가운데 삼각형의 빗변 절반이 빈 공간의 두 변을 이룹니다.',
      '맨 아래 삼각형을 오른쪽으로 옮기세요. 꼭짓점이 맨 위 삼각형 밑변의 오른쪽 끝에 닿고, 왼쪽 아래 모서리가 가운데 삼각형의 오른쪽 빗변 한가운데에 닿게 놓으세요.',
    ],
    solutionTitle: '가운데에 네 번째 정삼각형이 생겼습니다!',
    solutionExplanation:
      '위아래로 맞닿은 두 삼각형 옆에 세 번째를 끼웁니다. 세 삼각형의 변 사이에 거꾸로 선 작은 삼각형이 나타납니다. 세 개의 원래 삼각형과 가운데 삼각형을 합해 4개입니다.',
    rewardFlag: 'solved_017',
  },

  'puzzle-018': {
    id: 'puzzle-018',
    number: '018',
    chapterLabel: '제2장',
    category: 'science',
    scienceTopic: '물질의 특성 (밀도와 부력)',
    title: '3층 액체와 호박 수지의 밀도',
    locationName: '베아트리체의 약국 실험실',
    type: 'spot',
    diagramKey: 'density_cylinder',
    maxPicarats: 40,
    picaratPenalty: 10,
    prompt:
      '눈금실린더에 서로 섞이지 않는 세 액체 식용유(밀도 0.9 g/cm³), 물(1.0 g/cm³), 진한 소금물(1.2 g/cm³)이 3층을 이루고 있습니다.\n\n' +
      '댐에서 채취한 호박색 봉인 물질 조각의 질량은 **22 g**, 부피는 **20 cm³** 였습니다.\n\n' +
      '이 조각을 실린더에 조심스레 넣으면 어느 위치에 멈출까요?',
    boardTitle: '3층 눈금실린더 — 호박 수지가 멈출 위치를 클릭하세요',
    spots: [
      { id: 'top', label: '① 식용유 위', x: 76, y: 20, radius: 10 },
      { id: 'oil_water', label: '② 식용유·물 경계', x: 76, y: 42, radius: 10 },
      { id: 'water_salt', label: '③ 물·소금물 경계', x: 76, y: 65, radius: 10 },
      { id: 'bottom', label: '④ 실린더 바닥', x: 76, y: 88, radius: 10 },
    ],
    correctSpotId: 'water_salt',
    hints: [
      '물체가 액체에서 뜨고 가라앉는 것은 `밀도 = 질량 ÷ 부피`로 결정됩니다.',
      '호박 수지의 밀도를 계산해 보세요: `22 g ÷ 20 cm³ = 1.1 g/cm³`입니다!',
      '밀도가 1.1인 물체는 물(1.0)보다 무거워 가라앉고, 진한 소금물(1.2)보다는 가벼워 그 위에 뜹니다.',
    ],
    solutionTitle: '③ 물과 진한 소금물의 경계에 뜹니다!',
    solutionExplanation:
      '시료의 밀도는 22 ÷ 20 = 1.1 g/cm³입니다. 물(1.0)보다 밀도가 크고 진한 소금물(1.2)보다 밀도가 작으므로 두 액체의 경계면에 떠 있게 됩니다.',
    rewardFlag: 'solved_018',
  },

  'puzzle-019': {
    id: 'puzzle-019',
    number: '019',
    chapterLabel: '제2장',
    category: 'science',
    scienceTopic: '과학적 탐구(변인 통제)와 빛 에너지',
    title: '호박색 시료의 광분해 실험',
    locationName: '베아트리체의 약국 실험실',
    type: 'switch',
    mode: 'switches',
    maxPicarats: 40,
    picaratPenalty: 10,
    prompt:
      '댐의 호박색 봉인 시료를 녹이는 진짜 원인을 찾기 위해 4개의 시험관에서 변인 통제 실험을 진행했습니다.\n\n' +
      '• 시험관 1: 열(O) · 바람(O) · 자외선(X) → 변화 없음\n' +
      '• 시험관 2: 열(X) · 바람(O) · 자외선(O) → 녹아내림!\n' +
      '• 시험관 3: 열(O) · 바람(X) · 자외선(O) → 녹아내림!\n' +
      '• 시험관 4: 열(O) · 바람(X) · 자외선(X) → 변화 없음\n\n' +
      '실험대 스위치 중 시료를 녹이는 데 **반드시 필요한 단 하나의 장치**만 ON으로 켜세요!',
    instruction: '변인 통제 결과를 바탕으로 꼭 필요한 장치만 ON으로 설정하세요.',
    switches: [
      { id: 'heat', label: '열판 (가열)', subtitle: '80°C로 데우기' },
      { id: 'wind', label: '송풍기 (바람)', subtitle: '강한 바람 불기' },
      { id: 'uv', label: '자외선 집광 램프', subtitle: '강한 태양광(자외선) 비추기' },
      { id: 'ice', label: '얼음 냉각기', subtitle: '0°C로 차갑게 식히기' },
    ],
    correctOnIds: ['uv'],
    hints: [
      '시료가 녹은 시험관 2·3과 안 녹은 시험관 1·4의 차이를 비교해 보세요.',
      '시험관 3과 4는 열(O), 바람(X) 조건이 완전히 같은데 오직 한 가지 요인만 다릅니다!',
      '열과 바람이 없어도 켜져 있기만 하면 시료를 녹이는 유일한 요인은 바로 `자외선 집광 램프`입니다.',
    ],
    solutionTitle: '결정적 발견! 오직 강한 태양빛(자외선)이 시료를 녹입니다!',
    solutionExplanation:
      '변인 통제 비교를 통해 열이나 바람이 아닌 자외선(태양빛)이 봉인 물질의 분자 결합을 끊는 광분해 반응을 일으킴을 증명했습니다. 스모그로 햇빛이 가려져 댐이 녹지 않고 있던 것입니다!',
    solvedDialogueId: 'beatrice_after_019',
    rewardFlag: 'solved_019',
  },

  'puzzle-020': {
    id: 'puzzle-020',
    number: '020',
    chapterLabel: '제3장',
    category: 'layton',
    title: '안개 숲의 동서남북 오솔길',
    locationName: '잿빛 자작나무 숲길',
    type: 'spot',
    diagramKey: 'forest_grid',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '짙은 스모그 속 5×5 숲길 격자의 [2열 5행] 출발 칸에서 **북쪽(위)** 을 바라보고 서 있습니다.\n\n' +
      '안내판에 적힌 순서대로 걸어가면 유리온실이 나타납니다.\n' +
      '"앞으로 2칸 → 오른쪽으로 돌아 2칸 → 왼쪽으로 돌아 1칸 → 오른쪽으로 돌아 1칸"\n\n' +
      '도착하게 되는 칸을 지도에서 클릭하세요!',
    boardTitle: '5×5 자작나무 숲길 — 도착 지점을 클릭하세요',
    spots: [
      { id: 'c2r2', label: '2열 2행', x: 38, y: 34, radius: 8 },
      { id: 'c4r2', label: '4열 2행', x: 62, y: 34, radius: 8 },
      { id: 'c5r2', label: '5열 2행', x: 74, y: 34, radius: 8 },
      { id: 'c5r3', label: '5열 3행', x: 74, y: 50, radius: 8 },
      { id: 'c3r1', label: '3열 1행', x: 50, y: 17, radius: 8 },
    ],
    correctSpotId: 'c5r2',
    hints: [
      '오른쪽·왼쪽 회전은 지도 기준이 아니라 "지금 내가 바라보는 방향" 기준입니다!',
      '2열 5행에서 북쪽으로 2칸 가면 `2열 3행`, 거기서 오른쪽(동쪽)으로 2칸 가면 `4열 3행`입니다.',
      '동쪽을 본 상태에서 왼쪽은 다시 북쪽입니다! 1칸 올라가 `4열 2행`, 다시 오른쪽(동쪽) 1칸이면 `5열 2행`입니다!',
    ],
    solutionTitle: '유리온실 입구는 5열 2행입니다!',
    solutionExplanation:
      '(2,5)→(2,3)→(4,3)→(4,2)→(5,2) 순으로 이동하여 5열 2행에 도착합니다.',
    rewardFlag: 'solved_020',
  },

  'puzzle-021': {
    id: 'puzzle-021',
    number: '021',
    chapterLabel: '제3장',
    category: 'science',
    scienceTopic: '대기 대류와 분지 기온 역전(스모그)',
    title: '사라지지 않는 잿빛 안개의 비밀',
    locationName: '잿빛 자작나무 숲길',
    type: 'arrange',
    maxPicarats: 40,
    picaratPenalty: 10,
    prompt:
      '보통 굴뚝 연기는 따뜻한 공기를 타고 위로 올라가(대류) 흩어집니다. 그런데 엘즈업 분지에서는 매연이 빠져나가지 못하고 갇혀 있습니다.\n\n' +
      '**기온 역전**으로 스모그가 갇힌 엘즈업 분지의 대기 구조를 **지표면(1번, 맨 아래)에서 높은 하늘(4번, 맨 위)** 순서대로 배치하세요!',
    instruction: '1번(가장 아래 지표면)부터 4번(가장 높은 하늘)까지 공기층을 쌓아 보세요.',
    items: [
      { id: 'cold_ground', label: '차가운 지표 공기', subtitle: '무거워 바닥에 가라앉음', color: '#4c6d8c' },
      { id: 'smog_layer', label: '갇힌 매연(스모그) 층', subtitle: '상승하다 막혀 퍼짐', color: '#5c5854' },
      { id: 'warm_lid', label: '따뜻한 공기 뚜껑', subtitle: '기온 역전층(대류 차단)', color: '#c47b35' },
      { id: 'upper_sky', label: '맑고 차가운 높은 하늘', subtitle: '구름 위 상공', color: '#3b82a6' },
    ],
    correctOrder: ['cold_ground', 'smog_layer', 'warm_lid', 'upper_sky'],
    hints: [
      '차가운 공기는 밀도가 커서 바닥(1번)에 가라앉고, 따뜻한 공기는 가볍습니다.',
      '지표면의 찬 공기 위를 **따뜻한 공기층**이 뚜껑처럼 덮어버리면(기온 역전) 대류가 멈춰 버립니다.',
      '1번 차가운 지표 공기 → 2번 올라가다 막힌 스모그 층 → 3번 따뜻한 공기 뚜껑 → 4번 맑은 높은 하늘 순서입니다!',
    ],
    solutionTitle: '분지 지형의 기온 역전이 스모그를 가두었습니다!',
    solutionExplanation:
      '아래가 차갑고 위가 따뜻한 기온 역전 상태에서는 공기의 상하 대류가 멈춰, 공장 매연이 따뜻한 공기 뚜껑 아래에 갇혀 햇빛을 가리는 짙은 스모그가 됩니다.',
    solvedDialogueId: 'forest_after_021',
    rewardFlag: 'solved_021',
  },

  'puzzle-022': {
    id: 'puzzle-022',
    number: '022',
    chapterLabel: '제3장',
    category: 'science',
    scienceTopic: '빛의 직진과 반사 법칙',
    title: '유리온실의 햇빛 거울 릴레이',
    locationName: '시들어가는 유리온실',
    type: 'switch',
    mode: 'mirrors',
    maxPicarats: 55,
    picaratPenalty: 10,
    prompt:
      '온실 왼쪽 위 천장에서 햇빛이 수직으로 내려옵니다. **5×5 온실 속 거울 7개**를 돌려 돌기둥 2개를 피해 오른쪽 아래 묘목에 햇빛을 비춰 주세요.\n\n' +
      '거울을 누르면 기울기가 `/`와 `\\` 사이에서 바뀝니다. 빛은 거울에 닿을 때마다 90° 꺾입니다.',
    instruction: 'M1~M7을 눌러 햇빛을 오른쪽 아래 화분까지 보내세요.',
    hints: [
      '빛이 아래로 진행할 때 `\\`에 닿으면 오른쪽으로, `/`에 닿으면 왼쪽으로 꺾입니다. M1에서 오른쪽으로 보내세요.',
      'M2에서 위로, M3에서 오른쪽으로, M4에서 아래로 보냅니다. 오른쪽 열에는 기둥이 있으니 M5에서 왼쪽으로 돌아가세요.',
      'M1부터 차례로 `\\ / / \\ / / \\`로 맞추세요. M5에서 왼쪽, M6에서 아래, M7에서 오른쪽으로 꺾입니다.',
    ],
    solutionTitle: '거울 7개를 거쳐 묘목에 햇빛이 닿았습니다!',
    solutionExplanation:
      '입사각과 반사각이 같으므로 45° 거울에서 빛의 방향이 90° 바뀝니다. M1부터 M7까지 `\\ / / \\ / / \\`로 놓으면 빛이 `→ ↑ → ↓ ← ↓ →` 순서로 꺾여 두 기둥을 피합니다.',
    rewardFlag: 'solved_022',
  },

  'puzzle-023': {
    id: 'puzzle-023',
    number: '023',
    chapterLabel: '제3장',
    category: 'science',
    scienceTopic: '식물과 에너지 (광합성 조건)',
    title: '시든 자작나무의 광합성 조건',
    locationName: '시들어가는 유리온실',
    type: 'switch',
    mode: 'switches',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '빛을 되찾은 황금 자작나무 묘목이 스스로 양분(녹말)을 만들어 건강하게 자라려면 **광합성**이 필요합니다.\n\n' +
      '온실 제어판의 6개 스위치 중, 식물이 광합성을 하기 위해 **반드시 켜야 하는 3가지 재료·조건**만 ON으로 설정하세요!',
    instruction: '광합성에 꼭 필요한 3개 스위치만 ON으로 켜세요.',
    switches: [
      { id: 'light', label: '햇빛 채광창', subtitle: '빛 에너지 공급' },
      { id: 'water', label: '물 공급관', subtitle: '뿌리로 수분 흡수' },
      { id: 'co2', label: '이산화탄소 유입', subtitle: '잎의 기공으로 흡수' },
      { id: 'o2', label: '산소 강제 주입', subtitle: 'O₂ 기체 추가' },
      { id: 'n2', label: '질소 가스', subtitle: 'N₂ 기체 추가' },
      { id: 'curtain', label: '암막 커튼', subtitle: '빛 차단하기' },
    ],
    correctOnIds: ['light', 'water', 'co2'],
    hints: [
      '식물은 광합성을 할 때 우리가 숨 쉴 때 내뱉는 기체를 흡수하고, 우리가 마시는 기체를 만들어 냅니다.',
      '"산소"는 광합성의 재료가 아니라 광합성 결과로 만들어지는 생성물입니다!',
      '빛 에너지(`햇빛 채광창`), `물 공급관`, `이산화탄소 유입` 딱 3가지만 켜세요!',
    ],
    solutionTitle: '빛 · 물 · 이산화탄소로 광합성이 시작되었습니다!',
    solutionExplanation:
      '광합성은 빛 에너지를 이용해 [물 + 이산화탄소 → 포도당(녹말) + 산소]를 만드는 과정입니다. 스모그로 빛이 끊기자 마을의 숲 전체가 광합성을 못 해 시들었던 것입니다.',
    solvedDialogueId: 'rosalie_after_023',
    rewardFlag: 'solved_023',
  },

  'puzzle-024': {
    id: 'puzzle-024',
    number: '024',
    chapterLabel: '제3장',
    category: 'layton',
    title: '네 빛깔 화단 꾸미기',
    locationName: '시들어가는 유리온실',
    type: 'switch',
    mode: 'sudoku',
    maxPicarats: 50,
    picaratPenalty: 10,
    prompt:
      '로즈의 4×4 화단에 네 가지 꽃을 심어 주세요. 노랑은 1, 파랑은 2, 빨강은 3, 흰색은 4입니다. 꽃이 이미 심긴 네 칸은 바꿀 수 없습니다.\n\n' +
      '**각 가로줄, 세로줄, 2×2 구역, 두 대각선**에 네 색이 한 번씩 나타나야 합니다. ✦ 표시를 따라 대각선도 확인하세요.',
    instruction: '빈칸을 눌러 꽃을 심고, 다시 눌러 색을 바꾸세요.',
    hints: [
      '오른쪽 위 칸을 보세요. 같은 행에 2, 같은 열에 1, 왼쪽 아래로 이어지는 대각선에 3이 있습니다. 남은 색은 무엇일까요?',
      '오른쪽 위에 4를 심으면 1행 3열은 1입니다. 같은 열에 3이 이미 있으니까요. 1행의 남은 칸은 3입니다.',
      '1행은 `2 3 1 4`입니다. 4열과 2행을 함께 보면 2행 4열은 2입니다. 왼쪽 위 구역을 마저 채우고 두 대각선을 따라가 보세요.',
    ],
    solutionTitle: '두 대각선까지 네 빛깔이 모두 모였습니다!',
    solutionExplanation:
      '위에서부터 한 줄씩 이렇게 심으면 됩니다.\n`2 3 1 4`\n`4 1 3 2`\n`3 2 4 1`\n`1 4 2 3`\n두 대각선도 각각 2·1·4·3과 4·3·2·1로 네 색이 한 번씩 나타납니다.',
    rewardFlag: 'solved_024',
  },

  'puzzle-025': {
    id: 'puzzle-025',
    number: '025',
    chapterLabel: '제3장',
    category: 'layton',
    title: '안개 숲 오두막의 꺼진 양초',
    locationName: '잿빛 자작나무 숲길',
    type: 'input',
    maxPicarats: 40,
    picaratPenalty: 10,
    illustrationKey: 'candles',
    illustrationImage: './assets/puzzles/puzzle-025-candles.jpg',
    prompt:
      '토비가 밤중에 숲길 쉼터 창가를 보니, 창틀에 **불이 켜진 양초 7자루**가 나란히 놓여 있었습니다.\n\n' +
      '잠시 뒤 거센 안개 바람이 불어와 그중 **3자루의 불이 꺼졌고**, 나머지 양초들은 창문을 닫아 준 다음 날 아침까지 밤새 활활 타올랐습니다.\n\n' +
      '다음 날 아침, 창틀에 **남아 있는 양초**는 모두 몇 자루일까요?',
    inputMode: 'number',
    unit: '자루',
    placeholder: '숫자 입력',
    acceptedAnswers: ['3'],
    hints: [
      '단순한 뺄셈(`7 - 3 = 4`)을 묻는 문제가 아닙니다! 밤새 시간이 흐른 뒤 "각 양초에 어떤 일이 벌어졌는지" 상상해 보세요.',
      '불이 계속 켜져 있던 4자루의 양초는 밤새도록 타올랐으니 다음 날 아침엔 어떻게 되었을까요?',
      '켜져 있던 4자루는 밤새 다 타서 녹아 없어졌습니다! 끝까지 모양이 남아 있는 양초는 **바람에 꺼진 3자루**뿐입니다!',
    ],
    solutionTitle: '반전 정답! 남아 있는 양초는 3자루입니다!',
    solutionExplanation:
      '불이 켜져 있던 4자루는 밤새 끝까지 타서 녹아 사라졌고, 바람에 불이 꺼졌던 3자루만 다음 날 아침까지 창틀에 고스란히 남아 있습니다.',
    rewardFlag: 'solved_025',
  },

  'puzzle-026': {
    id: 'puzzle-026',
    number: '026',
    chapterLabel: '제3장',
    category: 'layton',
    title: '오두막 자물쇠의 3자리 암호',
    locationName: '숲속 화학자의 오두막',
    type: 'input',
    maxPicarats: 45,
    picaratPenalty: 10,
    illustrationImage: './assets/puzzles/puzzle-026.jpg',
    prompt:
      '오두막 문에는 서로 다른 숫자 3개로 된 번호 자물쇠가 걸려 있습니다. 옆 메모지의 힌트로 3자리 암호를 맞혀 주세요!\n\n' +
      '• 4 8 2 : 숫자 1개 맞음, 자리도 맞음\n' +
      '• 4 1 6 : 숫자 1개 맞음, 자리는 틀림\n' +
      '• 2 0 4 : 숫자 2개 맞음, 자리 모두 틀림\n' +
      '• 7 3 8 : 맞는 숫자가 하나도 없음\n' +
      '• 8 7 0 : 숫자 1개 맞음, 자리는 틀림',
    inputMode: 'number',
    placeholder: '3자리 숫자',
    acceptedAnswers: ['062'],
    hints: [
      '`7 3 8`에서 7, 3, 8은 제외됩니다. 이를 `8 7 0`에 적용하면 0이 반드시 포함되며 3번째 자리는 아닙니다.',
      '`2 0 4`에서 0의 자리가 틀리므로 **0은 맨 앞(1번째 자리)** 입니다! 따라서 `4 8 2`에서 4는 1번째가 될 수 없어 제외되고, **2가 3번째 자리**입니다(`0 _ 2`).',
      '`4 1 6`에서 4가 제외되고, 1은 가운데 자리인데 "자리가 틀림"이므로 정답 숫자가 될 수 없습니다. 가운데 숫자는 **6**입니다!',
    ],
    solutionTitle: '자물쇠 암호는 062입니다!',
    solutionExplanation:
      '7·3·8 제외 → 0이 1번째 자리 확정 → 4 제외 및 2가 3번째 자리 확정 → 6이 2번째 자리로 확정되어 유일한 암호 062가 열립니다.',
    rewardFlag: 'solved_026',
  },

  'puzzle-027': {
    id: 'puzzle-027',
    number: '027',
    chapterLabel: '제3장',
    category: 'layton',
    title: '일기장 삽화 속 숨은 태양 문양 7개',
    locationName: '숲속 화학자의 오두막',
    type: 'switch',
    mode: 'hidden_count',
    maxPicarats: 45,
    picaratPenalty: 5,
    illustrationImage: './assets/puzzles/puzzle-027.jpg',
    prompt:
      '업세트의 일기장에는 손녀 미아와 함께한 온실과 차탁자가 그려져 있습니다. 여백에 작은 글씨가 보입니다.\n\n' +
      '“그림에 숨긴 **일곱 개의 태양**을 모두 찾는 이에게 내 마지막 진심을 남기노라.”\n\n' +
      '오른쪽 일기장 그림에서 태양 문양 7곳을 찾아 눌러 주세요.',
    instruction: '일기장에 숨은 태양 문양 7개를 찾으세요.',
    hints: [
      '왼쪽 페이지에 3개, 오른쪽 페이지에 3개, 가운데 책갈피에 1개가 있습니다. 작은 원 둘레에 짧은 빛살이 뻗어 있습니다.',
      '왼쪽의 온실 지붕 꼭대기, 자작나무 잎 사이, 토분 화분 옆면을 살펴보세요.',
      '오른쪽의 찻잔 무늬, 잉크병 유리, 돋보기 렌즈 안을 살펴보세요. 마지막 하나는 책갈피 아래 붉은 밀랍 봉인에 있습니다.',
    ],
    solutionTitle: '태양 문양 7개를 모두 찾았습니다!',
    solutionExplanation:
      '온실 지붕, 자작나무 잎, 화분, 찻잔, 잉크병, 돋보기, 밀랍 봉인에 태양이 하나씩 숨어 있었습니다. 업세트가 손녀 미아와 함께 다시 보고 싶었던 햇살입니다.',
    solvedDialogueId: 'cabin_after_027',
    rewardFlag: 'solved_027',
  },

  'puzzle-028': {
    id: 'puzzle-028',
    number: '028',
    chapterLabel: '제3장',
    category: 'layton',
    title: '찢어진 공기 정화 설계도 복원',
    locationName: '숲속 화학자의 오두막',
    type: 'arrange',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '비밀서랍에서 4조각으로 찢어진 업세트의 공기 정화 장치 설계도를 찾았습니다!\n\n' +
      '왼쪽 [입구]에서 시작해 오른쪽 [출구]까지 배관의 높이(상·중·하)가 끊기지 않고 하나로 이어지도록 4조각을 순서대로 맞춰 주세요.',
    instruction: '조각의 왼쪽·오른쪽 연결 높이가 이어지도록 1번~4번에 배치하세요.',
    items: [
      { id: 'ga', label: '조각 가', subtitle: '왼쪽(상) → 오른쪽(중)', color: '#7a581f' },
      { id: 'na', label: '조각 나', subtitle: '왼쪽(하) → 오른쪽(출구)', color: '#2d6a5c' },
      { id: 'da', label: '조각 다', subtitle: '왼쪽(입구) → 오른쪽(상)', color: '#8f2c27' },
      { id: 'ra', label: '조각 라', subtitle: '왼쪽(중) → 오른쪽(하)', color: '#4c6d8c' },
    ],
    correctOrder: ['da', 'ga', 'ra', 'na'],
    hints: [
      '맨 왼쪽 1번은 [입구]가 있는 조각, 맨 오른쪽 4번은 [출구]가 있는 조각입니다.',
      '조각 다(입구→상) 다음에는 왼쪽이 (상)으로 시작하는 조각 가(상→중)가 와야 합니다.',
      '다(입구→상) → 가(상→중) → 라(중→하) → 나(하→출구) 순서로 완벽히 이어집니다!',
    ],
    solutionTitle: '다 → 가 → 라 → 나! 설계도가 복원되었습니다!',
    solutionExplanation:
      '배관 높이를 입구→상→중→하→출구로 이어 붙이면 업세트가 과거 공장 회의에 제출했던 다단 공기 정화 장치 설계도가 완성됩니다.',
    solvedDialogueId: 'cabin_after_028',
    rewardFlag: 'solved_028',
  },

  'puzzle-029': {
    id: 'puzzle-029',
    number: '029',
    chapterLabel: '제4장',
    category: 'layton',
    title: '공장 정문의 7개 증기 밸브',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'switch',
    mode: 'valves',
    initialValves: [false, true, true, true, false, false, false],
    maxPicarats: 55,
    picaratPenalty: 10,
    prompt:
      '공장 정문을 열려면 증기 밸브 7개를 모두 열어야 합니다. 밸브 하나를 돌리면 **그 밸브와 양옆 밸브**가 함께 열리거나 닫힙니다. 양 끝에서는 이웃이 하나뿐입니다.\n\n' +
      '왼쪽 1번부터 현재 상태는 다음과 같습니다.\n`닫힘 · 열림 · 열림 · 열림 · 닫힘 · 닫힘 · 닫힘`',
    instruction: '밸브를 눌러 7개 모두 열어 주세요.',
    hints: [
      '같은 밸브를 두 번 돌리면 원래대로 돌아옵니다. 각 밸브를 한 번 돌릴지 그대로 둘지만 정하세요.',
      '1번을 돌린 뒤 2번은 그대로 두세요. 이제 왼쪽부터 한 칸씩 확인해 닫힌 밸브가 보이면 그 오른쪽 밸브를 돌리세요.',
      '1번을 돌리면 2번이 닫힙니다. 3번을 돌려 2번을 열고, 4번을 돌리면 6번과 7번만 닫혀 있습니다. 마지막에 7번을 돌리세요.',
    ],
    solutionTitle: '네 번 만에 증기 밸브 7개가 모두 열렸습니다!',
    solutionExplanation:
      '1·3·4·7번을 한 번씩 돌립니다. 1번과 3번으로 왼쪽 두 밸브를 열고 4번으로 3~5번을 엽니다. 끝의 7번을 돌리면 6번과 7번도 열립니다.',
    rewardFlag: 'solved_029',
  },

  'puzzle-030': {
    id: 'puzzle-030',
    number: '030',
    chapterLabel: '제4장',
    category: 'science',
    scienceTopic: '운동과 에너지 (도르래와 일의 원리)',
    title: '정화 본체를 올리는 도르래의 힘',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'input',
    maxPicarats: 40,
    picaratPenalty: 10,
    illustrationKey: 'pulley',
    prompt:
      '무게가 **600 N** 인 대형 공기 정화 장치 본체를 공장 굴뚝 위로 끌어올리려 합니다.\n\n' +
      '천장에 **고정 도르래 1개**, 본체에 **움직 도르래 1개**를 그림처럼 연결했을 때(도르래의 무게와 마찰 무시), 줄을 아래로 당기는 데 필요한 힘은 몇 **N** 일까요?',
    inputMode: 'number',
    unit: 'N',
    placeholder: '숫자 입력',
    acceptedAnswers: ['300'],
    hints: [
      '고정 도르래와 움직 도르래의 역할을 구분해 보세요.',
      '고정 도르래는 힘의 크기를 줄여주지 않고 "힘의 방향"만 편하게 바꿔 줍니다.',
      '움직 도르래 1개는 두 줄이 물체의 무게(600 N)를 반씩 나누어 받치므로 필요한 힘이 정확히 절반이 됩니다!',
    ],
    solutionTitle: '정답은 300 N입니다!',
    solutionExplanation:
      '움직 도르래가 무게를 두 줄로 분산해 필요한 힘이 절반(600 ÷ 2 = 300 N)이 되고, 고정 도르래는 아래로 편하게 당길 수 있게 방향만 바꿉니다.',
    solvedDialogueId: 'gregory_after_030',
    rewardFlag: 'solved_030',
  },

  'puzzle-031': {
    id: 'puzzle-031',
    number: '031',
    chapterLabel: '제4장',
    category: 'layton',
    title: '공장 사무실의 성냥개비 물고기',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'switch',
    mode: 'matchstick',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '그레고리가 성냥개비 11개로 물고기를 만들었습니다. **성냥개비 4개만 옮겨 물고기 뼈**를 만들어 주세요.\n\n' +
      '머리와 꼬리를 남기고 몸통 가운데의 등뼈에 갈비뼈 네 개를 나란히 붙여 주세요.',
    instruction: '몸통을 끌어 옮기고 양끝을 끌어 회전하세요.',
    hints: [
      '머리와 꼬리, 가운데 가로로 이어진 성냥 두 개는 그대로 두세요.',
      '몸통 위아래의 가로 성냥 두 개와 꼬리 쪽으로 기울어진 성냥 두 개를 세로로 돌려 보세요.',
      '등뼈를 이루는 가로 성냥 한 개마다 세로 성냥 두 개를 놓으세요. 네 개 모두 가운데가 등뼈에 닿고 위아래 길이가 같게 놓으세요.',
    ],
    solutionTitle: '물고기 뼈가 완성되었습니다!',
    solutionExplanation:
      '몸통의 바깥쪽 성냥 네 개를 세로로 세워 등뼈 위에 같은 간격으로 놓습니다. 머리와 꼬리 사이에 갈비뼈 네 개가 드러납니다.',
    rewardFlag: 'solved_031',
  },

  'puzzle-032': {
    id: 'puzzle-032',
    number: '032',
    chapterLabel: '제4장',
    category: 'layton',
    title: '보일러실 수레 맞바꾸기',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'transfer',
    mode: 'carts',
    maxPicarats: 55,
    picaratPenalty: 10,
    prompt:
      '7칸 선로에서 석탄 수레 3대(→)와 빈 수레 3대(←)가 마주 보고 있습니다. 석탄 수레는 오른쪽으로, 빈 수레는 왼쪽으로만 갑니다.\n\n' +
      '앞이 비면 한 칸 전진할 수 있습니다. 다른 종류의 수레 한 대가 바로 앞에 있으면 그 수레를 뛰어넘어 빈칸으로 갈 수 있습니다.\n\n' +
      '두 무리의 자리를 맞바꿔 주세요.\n`[빈][빈][빈][빈칸][석탄][석탄][석탄]`',
    instruction: '움직일 수레를 눌러 두 무리의 자리를 바꾸세요.',
    hints: [
      '서로 다른 수레가 번갈아 놓이면 다음 수레가 뛰어넘기 쉽습니다. 가운데부터 교대로 섞어 보세요.',
      '왼쪽부터 1~7번 칸입니다. 3번 석탄 수레가 전진하고, 5번 빈 수레가 뛰어넘은 뒤 6번 빈 수레가 전진합니다.',
      '석탄 수레부터 시작해 움직일 무리를 번갈아 바꾸세요. 한 무리씩 움직이는 횟수는 `1 → 2 → 3 → 3 → 3 → 2 → 1`입니다. 처음 여섯 번은 `3, 5, 6, 4, 2, 1`번 칸입니다.',
    ],
    solutionTitle: '두 무리의 자리를 맞바꿨습니다!',
    solutionExplanation:
      '최소 15수입니다. 왼쪽부터 번호를 매겨 아래 칸에 있는 수레를 차례로 누르면 됩니다.\n`3 → 5 → 6 → 4 → 2 → 1 → 3 → 5 → 7 → 6 → 4 → 2 → 3 → 5 → 4`',
    rewardFlag: 'solved_032',
  },

  'puzzle-033': {
    id: 'puzzle-033',
    number: '033',
    chapterLabel: '제4장',
    category: 'science',
    scienceTopic: '힘의 평형 (지레의 원리)',
    title: '오토 영감의 황동 팬과 지레',
    locationName: '그을음 낀 세탁소 골목',
    type: 'spot',
    diagramKey: 'lever',
    maxPicarats: 40,
    picaratPenalty: 10,
    prompt:
      '무게가 **450 N** 인 거대한 황동 흡입 팬을 옮겨야 합니다! 길이 **4 m** 의 지레 막대 왼쪽 끝(0 m)에 팬을 올려놓고, 오른쪽 끝(4 m)에서 클라라가 **150 N** 의 힘으로 아래로 누르려 합니다.\n\n' +
      '클라라의 힘으로 팬을 들어 올리려면 받침점을 왼쪽 끝에서 몇 m 눈금에 놓아야 할까요?',
    boardTitle: '4m 지레 막대 — 받침점을 놓을 눈금을 클릭하세요',
    spots: [
      { id: '1m', label: 'A: 1 m 지점', x: 30, y: 74, radius: 10 },
      { id: '2m', label: 'B: 2 m 지점', x: 50, y: 74, radius: 10 },
      { id: '3m', label: 'C: 3 m 지점', x: 70, y: 74, radius: 10 },
    ],
    correctSpotId: '1m',
    hints: [
      '지레의 평형 조건은 `(물체 무게 × 물체~받침점 거리) = (누르는 힘 × 힘~받침점 거리)`입니다.',
      '물체(450 N)가 클라라의 힘(150 N)의 3배이므로, 클라라 쪽 막대 길이가 물체 쪽의 3배가 되어야 합니다!',
      '전체 길이 4 m를 1 : 3으로 나누는 눈금은 왼쪽 끝에서 `1 m` 지점입니다.',
    ],
    solutionTitle: '정답은 A: 1 m 지점입니다!',
    solutionExplanation:
      '받침점을 1 m 눈금에 두면 물체 거리 1 m, 힘 거리 3 m가 되어 450 × 1 = 150 × 3으로 평형을 이루며 무거운 황동 팬을 거뜬히 들어 올릴 수 있습니다. (황동 흡입 팬 획득!)',
    solvedDialogueId: 'otto_after_033',
    rewardFlag: 'solved_033',
  },

  'puzzle-034': {
    id: 'puzzle-034',
    number: '034',
    chapterLabel: '제4장',
    category: 'science',
    scienceTopic: '혼합물의 분리 (거름과 흡착)',
    title: '4단 공기 정화 필터 적층',
    locationName: '베아트리체의 약국 실험실',
    type: 'arrange',
    maxPicarats: 35,
    picaratPenalty: 5,
    prompt:
      '마을 주민들이 모아준 재료로 4단 공기 정화 필터를 조립합니다.\n\n' +
      '공장 매연이 **1단(입구) → 4단(출구)** 순서로 통과할 때, 필터가 금방 막히지 않고 큰 재부터 눈에 보이지 않는 유해 기체까지 차례대로 깨끗이 걸러지도록 4개 층을 배치하세요!',
    instruction: '매연이 처음 들어오는 1단부터 맑은 공기가 나오는 4단까지 배치하세요.',
    items: [
      { id: 'mesh_brass', label: '굵은 황동 철망', subtitle: '큰 불티·굵은 재 차단', color: '#8f5d24' },
      { id: 'cloth_filter', label: '다층 면 거름망', subtitle: '미세 그을음 먼지 여과', color: '#4c7699' },
      { id: 'carbon', label: '활성탄(숯) 층', subtitle: '유해 기체·악취 흡착', color: '#3b3735' },
      { id: 'catalyst', label: '광촉매 정화망', subtitle: '최종 잔여 입자 분해', color: '#2d6a5c' },
    ],
    correctOrder: ['mesh_brass', 'cloth_filter', 'carbon', 'catalyst'],
    hints: [
      '입자가 큰 불티나 굵은 재를 먼저 걸러주지 않으면 촘촘한 필터가 금방 막혀 버립니다.',
      '입자 크기 순서대로 `굵은 철망 → 면 거름망`을 먼저 통과시키세요.',
      '고체 먼지를 거른 뒤 미세 구멍이 가득한 `활성탄(숯)`으로 유해 기체를 흡착하고, 마지막 `광촉매 정화망`으로 마무리합니다!',
    ],
    solutionTitle: '완벽한 4단 공기 정화 필터가 조립되었습니다!',
    solutionExplanation:
      '거름과 흡착을 이용한 혼합물 분리에서는 큰 입자부터 단계적으로 거른 뒤, 마지막에 기체 분자를 흡착·분해해야 막힘 없이 높은 효율을 냅니다. (활성탄 카트리지 완성!)',
    solvedDialogueId: 'beatrice_after_034',
    rewardFlag: 'solved_034',
  },

  'puzzle-035': {
    id: 'puzzle-035',
    number: '035',
    chapterLabel: '제4장',
    category: 'layton',
    title: '굴뚝 외벽의 5갈래 사다리',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'spot',
    diagramKey: 'ladder',
    maxPicarats: 45,
    picaratPenalty: 5,
    prompt:
      '공장 굴뚝 꼭대기 **★3번 정화구**에 필터 부품을 가져가야 합니다.\n\n' +
      '아래 A~E 사다리 중 하나에서 출발합니다. 올라가다가 가로 파이프를 만나면 반드시 옆 사다리로 건너가 계속 올라갑니다.\n\n' +
      '어느 사다리에서 출발해야 할까요?',
    boardTitle: '굴뚝 사다리 — ★3번에 도달하는 출발 사다리를 클릭하세요',
    spots: [
      { id: 'A', label: 'A 사다리', x: 13, y: 88, radius: 9 },
      { id: 'B', label: 'B 사다리', x: 31.5, y: 88, radius: 9 },
      { id: 'C', label: 'C 사다리', x: 50, y: 88, radius: 9 },
      { id: 'D', label: 'D 사다리', x: 68.5, y: 88, radius: 9 },
      { id: 'E', label: 'E 사다리', x: 87, y: 88, radius: 9 },
    ],
    correctSpotId: 'D',
    hints: [
      '★3번에서 아래로 거꾸로 따라가세요. 파이프를 만날 때마다 반대편 사다리로 건너가면 출발점에 닿습니다.',
      '★3번 아래의 C열에서 출발하면 처음 두 파이프를 따라 B열, A열로 이동합니다.',
      'A열에서 계속 내려오면 `B → C → B → A → B → C`를 거쳐 마지막 파이프로 D에 도착합니다.',
    ],
    solutionTitle: 'D 사다리에서 출발하면 ★3번에 도착합니다!',
    solutionExplanation:
      '★3번에서 거꾸로 내려오면 `C → B → A → B → C → B → A → B → C → D` 순서입니다. 따라서 D에서 올라가야 합니다.',
    rewardFlag: 'solved_035',
  },

  'puzzle-036': {
    id: 'puzzle-036',
    number: '036',
    chapterLabel: '제4장',
    category: 'layton',
    title: '업세트의 태엽 금고: 광촉매 구슬 탈출 (구슬 꺼내기 ②)',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'transfer',
    mode: 'sliding',
    maxPicarats: 60,
    picaratPenalty: 10,
    prompt:
      '업세트가 **광촉매 코어 구슬**을 잠가 둔 6×6 태엽 금고를 내밀었습니다. 금속 막대 10개를 밀어 오른쪽 출구를 열어 주세요.\n\n' +
      '가로 막대는 좌우로, 세로 막대는 위아래로만 움직입니다. 한 번에 여러 칸 밀어도 1수입니다.',
    instruction: '금속 막대를 밀어 광촉매 구슬을 오른쪽 출구로 꺼내세요.',
    slidingConfig: {
      cols: 6,
      rows: 6,
      exitRow: 2,
      orbLabel: '광촉매 코어 구슬',
      minMoves: 16,
      pieces: [
        { id: 'ORB', x: 0, y: 2, len: 2, dir: 'h', target: true },
        { id: 'A', x: 4, y: 3, len: 2, dir: 'v', color: '#4d6e5e' },
        { id: 'B', x: 3, y: 2, len: 2, dir: 'v', color: '#6b4c35' },
        { id: 'C', x: 1, y: 5, len: 2, dir: 'h', color: '#4b627a' },
        { id: 'D', x: 5, y: 4, len: 2, dir: 'v', color: '#854c46' },
        { id: 'E', x: 0, y: 4, len: 2, dir: 'v', color: '#755678' },
        { id: 'F', x: 3, y: 0, len: 2, dir: 'v', color: '#856b38' },
        { id: 'H', x: 4, y: 0, len: 2, dir: 'v' },
        { id: 'I', x: 2, y: 2, len: 2, dir: 'v' },
        { id: 'J', x: 0, y: 0, len: 3, dir: 'h' },
        { id: 'K', x: 1, y: 4, len: 2, dir: 'h', color: '#3f6e78' },
      ],
    },
    hints: [
      '구슬 바로 앞의 I가 위로 빠져나가려면 맨 윗줄의 긴 막대 J를 오른쪽으로 밀어야 합니다. J를 가로막는 두 막대부터 살펴보세요.',
      'B, F, H를 차례로 아래로 1칸씩 내리세요. J를 오른쪽 끝으로 밀고 I를 맨 위로 올립니다. 구슬을 오른쪽으로 1칸 밀면 E가 맨 위까지 올라갑니다.',
      '구슬을 왼쪽 끝으로 돌리고 K를 왼쪽으로 1칸, I를 아래로 3칸 옮기세요. 구슬을 다시 오른쪽으로 1칸 민 뒤 E를 1칸 내리고 J를 왼쪽 끝으로 돌리세요. F와 H를 올리면 출구가 열립니다.',
    ],
    solutionTitle: '태엽 금고가 열렸습니다! 업세트가 광촉매 필터를 건넵니다!',
    solutionExplanation:
      '최소 16수입니다. J를 오른쪽으로 밀어 I를 올리고, 구슬을 잠깐 비켜 E를 올리면 K가 왼쪽으로 갈 수 있습니다. I를 아래로 내린 뒤 J를 왼쪽으로 되돌려 F와 H를 올리면 구슬이 빠져나갑니다.',
    solvedDialogueId: 'upset_after_036',
    rewardFlag: 'solved_036',
  },

  'puzzle-037': {
    id: 'puzzle-037',
    number: '037',
    chapterLabel: '제5장',
    category: 'science',
    scienceTopic: '전기와 자기 (직렬·병렬 회로와 합선 방지)',
    title: '꺼지지 않는 정화 팬의 전기 회로',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'switch',
    mode: 'switches',
    maxPicarats: 45,
    picaratPenalty: 10,
    prompt:
      '대형 공기 정화 장치의 배선판입니다. 두 흡입 팬(팬 A, 팬 B) 중 **한쪽 팬이 고장 나더라도 나머지 팬이 멈추지 않고 계속 돌아가도록(병렬 회로)**, 그리고 저항 없는 빈 전선으로 전류가 쏠리는 **합선(단락)** 이 일어나지 않도록 스위치 S1~S4를 설정하세요!',
    instruction: '안전한 병렬 회로를 완성할 스위치만 ON으로 켜세요.',
    switches: [
      { id: 'S1', label: 'S1 · 팬 A 분기선', subtitle: '팬 A에 전원 연결' },
      { id: 'S2', label: 'S2 · 팬 B 분기선', subtitle: '팬 B에 전원 연결' },
      { id: 'S3', label: 'S3 · 직결 우회선', subtitle: '팬을 거치지 않고 (+)와 (-) 직결' },
      { id: 'S4', label: 'S4 · 메인 전원 스위치', subtitle: '전체 회로에 전압 공급' },
    ],
    correctOnIds: ['S1', 'S2', 'S4'],
    hints: [
      '먼저 전체 회로에 전류가 흐르도록 메인 전원(S4)을 켜야 합니다.',
      '팬 A와 팬 B가 독립적으로 작동하는 병렬 회로를 만들려면 S1과 S2를 모두 연결해야 합니다.',
      'S3를 켜면 저항이 거의 없는 빈 전선으로 전류가 모두 빠져나가 합선(단락)이 발생합니다! S3는 반드시 OFF로 두세요.',
    ],
    solutionTitle: 'S1, S2, S4 ON! 안전한 병렬 회로가 가동됩니다!',
    solutionExplanation:
      '병렬 회로에서는 각 분기에 동일한 전압이 걸려 한쪽 팬이 끊겨도 다른 팬이 계속 작동합니다. 또한 직결 우회선(S3)을 차단해 합선 사고를 방지했습니다.',
    solvedDialogueId: 'climax_after_037',
    rewardFlag: 'solved_037',
  },

  'puzzle-038': {
    id: 'puzzle-038',
    number: '038',
    chapterLabel: '제5장',
    category: 'science',
    scienceTopic: '기권과 날씨 (기압 차와 바람의 이동)',
    title: '스모그를 뚫는 정화 풍압 다이얼',
    locationName: '브라스 기어 공장 & 굴뚝',
    type: 'dial',
    mode: 'pressure',
    maxPicarats: 45,
    picaratPenalty: 10,
    prompt:
      '이제 정화 장치를 최종 가동합니다! 현재 공장 보일러실 내부 기압은 **1015 hPa**, 굴뚝 바깥 상공의 기압은 **1010 hPa** 입니다.\n\n' +
      '황동 압력 조절 다이얼을 직접 돌려 매연이 **[보일러실 → 정화실 → 바깥 하늘]** 방향으로 역류 없이 빠져나가는 알맞은 정화실 기압을 맞춰 주세요!',
    instruction: '슬라이더나 −1/+1 버튼으로 정화실 기압(1000~1020 hPa)을 직접 조절하세요.',
    pressureRange: { min: 1000, max: 1020, initial: 1018, validMin: 1011, validMax: 1014 },
    correctPressure: 1013,
    hints: [
      '공기(바람)는 항상 기압이 높은 곳(고기압)에서 낮은 곳(저기압)으로 흐릅니다!',
      '정화실이 1015 hPa 이상이면 보일러실 쪽으로 역류·정지하고, 1010 hPa 이하이면 바깥 공기가 굴뚝으로 거꾸로 빨려 들어옵니다.',
      '`보일러실(1015) > 정화실(?) > 바깥 상공(1010)`이 되도록 **1011 ~ 1014 hPa** 사이(예: 1013 hPa)로 조절하세요!',
    ],
    solutionTitle: '정화 풍압 설정 완료! 검은 매연이 맑은 수증기로 바뀝니다!',
    solutionExplanation:
      '공기는 고기압에서 저기압으로 이동하므로 정화실 기압을 1011~1014 hPa 사이로 맞추면 `1015 → 정화실 → 1010` 순으로 매연이 역류 없이 완벽히 정화 배출됩니다!',
    solvedDialogueId: 'climax_after_038',
    rewardFlag: 'solved_038',
  },

  'puzzle-039': {
    id: 'puzzle-039',
    number: '039',
    chapterLabel: '제5장',
    category: 'layton',
    title: "최종 추리: '황금빛 숲'의 3대 결정적 증거",
    locationName: '봉인된 엘즈업 댐 수문',
    type: 'switch',
    mode: 'deduction',
    maxPicarats: 50,
    picaratPenalty: 10,
    illustrationImage: './assets/puzzles/puzzle-039.jpg',
    prompt:
      '드디어 스모그가 걷히며 햇빛이 쏟아지기 시작했습니다! 이제 빈센트 촌장과 마을 사람들 앞에서 쪽지 **"강을 되찾기 위해서는 숲을 황금빛으로 물들여야 한다."** 의 완전한 진실을 증명할 차례입니다.\n\n' +
      '아래 6개의 조사 기록 중, 이 사건의 원인과 해법을 완벽히 증명하는 **결정적 증거 3장**을 골라 진실 결합판에 올려 주세요!',
    instruction: '사건의 진실을 증명하는 핵심 증거 카드 3장을 선택해 결합하세요.',
    deductionCards: [
      { id: 'tarot_sun', icon: '☀️', title: '「XIX. 태양」 타로카드', subtitle: '댐 현장의 태양 상징과 "황금빛 숲" 쪽지' },
      { id: 'uv_resin', icon: '🔬', title: '호박 수지 광분해 보고서', subtitle: '열·바람이 아닌 자외선(태양빛)에 녹는 봉인' },
      { id: 'smog_inversion', icon: '🌫️', title: '분지 기온 역전 & 스모그도', subtitle: '공장 매연 스모그가 햇빛을 차단한 원인' },
      { id: 'bakery_cake', icon: '🍰', title: '빵집 건포도 케이크 도안', subtitle: '피에르 빵집의 세 번의 칼질 기록' },
      { id: 'otto_bolt', icon: '🔩', title: '오토 영감의 볼트 #5', subtitle: '철물점 양팔저울로 찾은 불량 볼트' },
      { id: 'study_books', icon: '📚', title: '고서점 연대기 서가 순서', subtitle: '태양·별·달·안개 4권의 책장 배열' },
    ],
    correctOnIds: ['tarot_sun', 'uv_resin', 'smog_inversion'],
    hints: [
      '마을 주민들의 소소한 일상 도움(케이크·볼트·책 순서)이 아니라, **"왜 댐이 막혔고 무엇이 봉인을 녹이는지"** 에 직접 연결된 3장의 과학·사건 단서를 고르세요.',
      '① 댐에 남겨진 태양의 암시, ② 약국에서 밝혀낸 봉인 용해 원리, ③ 마을 하늘에서 햇빛이 사라진 이유 — 이 세 조각이 하나로 맞물립니다!',
      '`「XIX. 태양」 타로카드`, `호박 수지 광분해 보고서`, `분지 기온 역전 & 스모그도` 3장을 결합하세요!',
    ],
    solutionTitle: '모든 수수께끼가 해명되었습니다! 황금빛 햇살이 댐의 봉인을 녹입니다!',
    solutionExplanation:
      '스모그(기온 역전)를 정화해 햇빛(XIX. 태양)을 되찾으면, 자외선 광분해 성질을 가진 호박 수지 봉인이 자연스레 녹아 엘즈업 강이 다시 흐르도록 업세트가 남긴 마지막 시험이었습니다!',
    solvedDialogueId: 'ending_dam_finale',
    rewardFlag: 'ending_clear',
  },

  'puzzle-040': {
    id: 'puzzle-040',
    number: '040',
    chapterLabel: '보너스',
    category: 'layton',
    title: '보너스 ① 성냥개비 등식 1개 옮기기',
    locationName: '오토 영감의 수수께끼 보관소',
    type: 'switch',
    mode: 'matchstick',
    maxPicarats: 50,
    picaratPenalty: 5,
    prompt:
      '오토 영감의 첫 번째 보너스 도전장입니다. 성냥개비로 만든 식 **`6 - 4 = 9`**에서 성냥개비 **딱 1개**를 옮겨 올바른 식을 만드세요.\n\n' +
      '첫 숫자와 결과 숫자, 연산 기호를 바꿀 수 있습니다. 가운데 4와 등호는 고정입니다. 정답은 하나입니다.',
    instruction: '성냥개비를 끌거나, 성냥개비를 선택한 뒤 빈 점선 자리를 누르세요.',
    hints: [
      '결과인 9를 그대로 두고 4를 더해 9가 되는 숫자를 생각해 보세요.',
      '6에서 왼쪽 아래 세로 성냥개비를 빼면 5가 됩니다.',
      '6에서 뺀 성냥개비를 빼기 기호의 세로 자리에 놓아 더하기 기호를 만드세요.',
    ],
    solutionTitle: '5 + 4 = 9 완성!',
    solutionExplanation:
      '6의 왼쪽 아래 세로 성냥개비를 빼면 5가 됩니다. 그 성냥개비를 빼기 기호 가운데에 세로로 놓으면 더하기 기호가 되어 `5 + 4 = 9`가 완성됩니다.',
    rewardFlag: 'solved_040',
  },

  'puzzle-041': {
    id: 'puzzle-041',
    number: '041',
    chapterLabel: '보너스',
    category: 'layton',
    title: '보너스 ② 달리는 두 기차와 제비',
    locationName: '맑아진 엘즈업 기차역',
    type: 'input',
    maxPicarats: 50,
    picaratPenalty: 10,
    illustrationImage: './assets/puzzles/puzzle-041.jpg',
    prompt:
      '엘즈업역과 이웃 역 사이의 직선 선로는 **120 km** 입니다. 두 기차가 양쪽 역에서 동시에 마주 보고 각각 **시속 30 km** 로 출발했습니다.\n\n' +
      '출발과 동시에 기차 A 앞머리에서 제비 한 마리가 **시속 80 km** 로 기차 B를 향해 날아가고, B에 닿자마자 즉시 되돌아 A를 향해 날아가기를 두 기차가 만날 때까지 쉬지 않고 반복했습니다.\n\n' +
      '제비가 날아다닌 **총 거리**는 몇 km일까요?',
    inputMode: 'number',
    unit: 'km',
    placeholder: '숫자 입력',
    acceptedAnswers: ['160'],
    hints: [
      '제비가 몇 번 왕복했는지 일일이 구간 거리를 더하려고 하면 끝없이 복잡해집니다!',
      '발상을 전환해 "두 기차가 만날 때까지 걸린 총 시간"만 먼저 구해 보세요.',
      '두 기차가 서로 시속 30 km씩 다가오므로 1시간에 60 km씩 가까워집니다. 120 km를 만나는 데 2시간! 제비는 2시간 내내 시속 80 km로 날았습니다.',
    ],
    solutionTitle: '정답은 160 km입니다!',
    solutionExplanation:
      '두 기차가 만나는 시간은 120 ÷ (30 + 30) = 2시간입니다. 제비는 그 2시간 동안 쉬지 않고 시속 80 km로 날았으므로 총 이동 거리는 80 × 2 = 160 km입니다.',
    rewardFlag: 'solved_041',
  },

  'puzzle-042': {
    id: 'puzzle-042',
    number: '042',
    chapterLabel: '보너스',
    category: 'layton',
    title: '보너스 ③ 마스터 황동 구슬 탈출 (구슬 꺼내기 ③)',
    locationName: '햇살 가득한 고서점 서재',
    type: 'transfer',
    mode: 'sliding',
    maxPicarats: 70,
    picaratPenalty: 10,
    prompt:
      '엘레나의 고서점에 대대로 전해 온 **6×6 황동 퍼즐 상자**입니다. 블록 12개를 움직여 전설의 황동 구슬을 오른쪽 출구로 꺼내세요.\n\n' +
      '블록은 표시된 방향으로만 움직입니다. 여러 칸을 한 번에 밀면 1수입니다.',
    instruction: '황동 블록을 밀어 구슬을 오른쪽 출구로 꺼내세요.',
    slidingConfig: {
      cols: 6,
      rows: 6,
      exitRow: 2,
      orbLabel: '전설의 황동 구슬',
      minMoves: 25,
      pieces: [
        { id: 'ORB', x: 0, y: 2, len: 2, dir: 'h', target: true },
        { id: 'A', x: 4, y: 0, len: 3, dir: 'v', color: '#4d6e5e' },
        { id: 'B', x: 0, y: 5, len: 2, dir: 'h', color: '#6b4c35' },
        { id: 'C', x: 3, y: 3, len: 2, dir: 'v', color: '#4b627a' },
        { id: 'D', x: 1, y: 3, len: 2, dir: 'h', color: '#854c46' },
        { id: 'E', x: 2, y: 1, len: 2, dir: 'v', color: '#755678' },
        { id: 'F', x: 3, y: 5, len: 2, dir: 'h', color: '#856b38' },
        { id: 'H', x: 2, y: 4, len: 2, dir: 'v', color: '#7a4f38' },
        { id: 'I', x: 5, y: 0, len: 2, dir: 'v', color: '#566942' },
        { id: 'J', x: 3, y: 1, len: 2, dir: 'v', color: '#5c527a' },
        { id: 'K', x: 5, y: 3, len: 2, dir: 'v', color: '#3f6e78' },
        { id: 'L', x: 1, y: 0, len: 2, dir: 'v' },
        { id: 'M', x: 2, y: 0, len: 2, dir: 'h' },
      ],
    },
    hints: [
      '세 칸짜리 A가 출구를 막고 있습니다. A를 맨 아래까지 내리려면 F를 왼쪽으로 밀어야 합니다. 먼저 A를 한 칸만 내려 맨 윗줄에 공간을 만드세요.',
      'A를 한 칸 내리고 F를 오른쪽 끝으로 밀면 C가 한 칸 내려갑니다. D를 오른쪽으로 한 칸, I를 아래로 한 칸 옮기세요. M을 오른쪽 끝으로 밀고 E와 J를 한 칸씩 올리세요.',
      '구슬을 오른쪽으로 두 칸 밀고 L을 세 칸 내린 뒤 구슬을 왼쪽 끝으로 돌려놓으세요. E와 J를 한 칸씩 내리고 M을 왼쪽 끝으로 밀면 E, I, J를 다시 올릴 수 있습니다. 구슬을 오른쪽으로 두 칸 밀고 L을 두 칸 올리세요. D를 왼쪽 끝으로 옮기고 C와 H를 한 칸씩 올리면 F가 왼쪽으로 빠집니다.',
    ],
    solutionTitle: '전설의 마스터 황동 구슬 탈출 성공! 모든 수수께끼를 정복하셨습니다!',
    solutionExplanation:
      '최소 25수입니다. A를 한 칸 내려 윗줄을 비우고, 구슬을 잠시 후퇴시켜 M을 왼쪽으로 옮깁니다. 마지막에 F를 치우면 A가 끝까지 내려갑니다.\n' +
      '화살표 뒤 숫자는 이동할 칸 수입니다.\n' +
      '`A↓1 F→1 C↓1 D→1 I↓1 M→2 E↑1 J↑1`\n' +
      '`구슬→2 L↓3 구슬←2 E↓1 J↓1 M←4 E↑1 I↑1 J↑1`\n' +
      '`구슬→2 L↑2 D←2 C↑1 H↑1 F←2 A↓2 구슬→2`',
    rewardFlag: 'solved_042',
  },
};

export const PUZZLE_LIST = Object.values(PUZZLES);
