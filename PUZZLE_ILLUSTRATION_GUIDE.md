# 『사이언스 퍼즐 빌리지』 수수께끼 참고 일러스트 일괄 제작 가이드 (최신화)

수수께끼 42문항 가운데 4문항은 별도 참고 일러스트를 사용하고, 나머지 38문항은 내장 그림과 조작 보드를 사용합니다.

---

## 1. 저장 경로 및 규격 (이미 게임 코드 연결 완료)

- **저장 폴더 절대 경로**:  
  `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\assets\puzzles\`
- **게임 내부 상대 경로**: `./assets/puzzles/puzzle-XXX.jpg` (`src/data/puzzles.ts` 연결 완료)
  - 이미지 파일이 아직 없을 때는 깨진 아이콘 없이 내장 SVG/배너로 자동 폴백됩니다.
  - **파일을 지정된 이름 그대로 `assets/puzzles/` 폴더에 저장하기만 하면 별도 코드 수정이나 재빌드 없이 `index.html`에서 즉시 표시됩니다.**
- **이미지 규격**:
  - 포맷: **JPG** (`.jpg`), 비율 **16:9 가로형** (`1280×720` 권장)
  - 화풍: **유럽 동화풍 수채화·구아슈 + 따뜻한 세피아 잉크 선화 (레이튼 교수 스타일)**
  - **주의**: 그림 안에 **한글/영문 글자·숫자·말풍선 넣지 않기** (`no text, no letters, no numbers`)

---

## 2. 일괄 제작 대상 4문항 목록 및 그림 설명

### 1) No.003 — 황혼 시계탑의 울림
- **저장 파일**: `assets/puzzles/puzzle-003.jpg`
- **그림 설명**: 짙은 잿빛 안개와 따뜻한 가로등이 어우러진 황혼녘 유럽풍 돌 시계탑. 종루에서 커다란 청동 종이 울리며 금빛 음파 물결이 안개 속으로 퍼져 나가는 장면.
- **추천 영문 프롬프트**:
  > `Professor Layton style European storybook gouache illustration with warm sepia ink outlines, misty twilight cobblestone plaza with an antique stone clock tower, large brass bell ringing in the belfry with subtle golden sound wave ripples in the fog, warm gaslamp glow, cozy mystery atmosphere, 16:9 composition, no text, no letters, no numbers`

### 2) No.025 — 안개 숲 오두막의 꺼진 양초 *(반전 트릭으로 개편됨 — 기존 자전거 그림 대신 새 파일명!)*
- **저장 파일**: `assets/puzzles/puzzle-025-candles.jpg`
- **참고**: 기존 `puzzle-025.jpg`(자전거 추격 그림)와 충돌하지 않도록 새 파일명으로 연결해 두었습니다. 파일 생성 전에는 내장된 7자루 양초 SVG 그림이 자동 표시됩니다.
- **그림 설명**: 안개 낀 밤 숲속 오두막의 열린 나무 창틀 위에 나란히 세워진 하얀 양초 7자루. 창밖에서 안개 바람이 살며시 불어 들어와 3자루는 불이 꺼져 가느다란 회색 연기가 피어오르고, 나머지 4자루는 밝은 황금빛 불꽃으로 활활 타오르는 서정적 미스터리 삽화.
- **추천 영문 프롬프트**:
  > `Professor Layton style European storybook gouache illustration with sepia ink outlines, rustic wooden cabin window sill at foggy night with a cool misty breeze blowing in through the slightly open window, exactly seven tall cream wax candles lined up in a row, three candles extinguished with delicate curling wisps of smoke and four candles burning with warm golden flames, atmospheric mystery, 16:9 composition, no text, no letters, no numbers`

### 3) No.026 — 오두막 자물쇠의 3자리 암호
- **저장 파일**: `assets/puzzles/puzzle-026.jpg`
- **그림 설명**: 숲속 낡은 원목 오두막 나무 문에 걸려 있는 중후한 앤티크 황동 3단 다이얼 번호 자물쇠 클로즈업과, 옆에 작은 못으로 꽂힌 낡은 양피지 메모.
- **추천 영문 프롬프트**:
  > `Professor Layton style European storybook gouache illustration with fine sepia ink lines, close-up of an ornate antique brass 3-wheel combination padlock securing a weathered dark wooden cabin door, a torn parchment clue note tacked beside the iron latch, soft misty forest glow and lantern light, detailed metalwork, 16:9 composition, no text, no letters, no numbers`

### 4) No.041 — 보너스 ② 달리는 두 기차와 제비
- **저장 파일**: `assets/puzzles/puzzle-041.jpg`
- **그림 설명**: 맑은 하늘 아래 초록 들판을 가로지르는 직선 철로 양쪽 끝에서 증기 기관차 두 대가 서로 마주 보고 달려오고, 그 사이 푸른 하늘을 제비 한 마리가 날렵하게 왕복 비행하는 파노라마 일러스트.
- **추천 영문 프롬프트**:
  > `Professor Layton style European storybook watercolor and ink illustration, bright sunny countryside panorama with a straight railway track stretching across green meadows, two classic vintage steam locomotives puffing white steam approaching each other from left and right ends, a nimble dark-blue swallow soaring swiftly back and forth between the two trains with graceful wind trails, cheerful clear sky, 16:9 wide shot, no text, no letters, no numbers`

---

## 3. 자체 시각화·조작 장치가 내장된 나머지 38문항 (별도 제작 불필요)

- **신규 구슬 꺼내기(슬라이딩 탈출) 3문항**: `No.007`(5×5, 최소 11수), `No.036`(6×6, 최소 16수), `No.042`(6×6, 최소 25수)
- **신규 숨은그림·정밀 관찰 2문항**: `No.004`(광장 그림자 모순 찾기), `No.027`(일기장 숨은 태양 문양 7개 찾기) — 클릭 판정 정밀도를 위해 고밀도 인터랙티브 SVG 삽화 내장
- **신규 과학 체험·추리 보드 3문항**: `No.013`(꿀병 열팽창 실험대), `No.038`(연속 황동 풍압 다이얼), `No.039`(최종 3대 증거 결합판)
- **기존 인터랙티브 장치 보드 23문항**: `001, 005, 006, 009, 010, 011, 012, 015, 016, 018, 019, 020, 021, 022, 023, 024, 028, 029, 032, 033, 034, 035, 037`
- **정밀 기하·수치 SVG 유지 3문항**: `002`(접힌 승차권), `008`(타로 3×3 마방진), `030`(도르래)
- **성냥개비 4문항**: `014`(정사각형), `017`(정삼각형), `031`(물고기 뼈), `040`(등식)
