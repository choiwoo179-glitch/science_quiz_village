# 사이언스 퍼즐 빌리지 (Science Puzzle Village) — 프로젝트 핸드오프 문서

> **문서 목적**: 다른 LLM 또는 개발 환경에서 현재까지 구축된 프로젝트 맥락, 파일 구조, 디자인·아트·오디오 규격, 데이터 스키마, 향후 확장 기획안을 빠짐없이 파악하고 즉시 작업을 이어가기 위한 종합 인수인계서입니다.

---

## 1. 프로젝트 개요 & 핵심 컨셉

- **게임 제목**: **사이언스 퍼즐 빌리지** (`Science Puzzle Village`)
- **장르 / 레퍼런스**: 『레이튼 교수 시리즈』 스타일의 클래식 유럽풍 포인트 앤 클릭 탐색 + 비주얼 노벨 대화 + 수수께끼(퍼즐) 풀이 어드벤처
- **주요 활용 환경**: **교실 전체 대형 화면(전자칠판·프로젝터)** 에서 학생들이 함께 읽고 풀 수 있는 높은 가독성 + **모바일/태블릿 세로 화면**에서도 자연스럽게 동작하는 반응형 UI
- **프로젝트 루트 경로**: `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine`
- **기술 스택**:
  - React 18.3 + TypeScript 5.7 + Vite 6
  - 아이콘: `lucide-react`
  - 스타일: 커스텀 CSS 디자인 시스템 (`src/styles/theme.css`) — 클래식 유럽풍 양피지·마호가니 우드·브라스/골드 테마
  - 오디오: HTML5 Audio (BGM 3곡 크로스페이드) + Web Audio API 합성 엔진 (대사 보이스·효과음 0ms 지연)
  - 이미지 처리(devDependency): `sharp` (크로마키 투명화 및 `600×600` WebP 변환 스크립트용)
- **실행 및 빌드 명령어**:
  - **로컬 호스트 없이 바로 실행**: 프로젝트 루트의 `index.html`을 브라우저로 직접 열기 (`file://` 프로토콜 및 GitHub Pages 루트 배포 모두 호환)
  - **소스 수정 후 재빌드 / 개발 서버**:
    ```bash
    cd C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine
    npm install
    npm run dev      # 로컬 개발 서버 (http://localhost:5173 -> 내부적으로 app.html 서빙)
    npm run build    # TypeScript 검사 + IIFE 번들(dist/game.js, dist/game.css) + 루트 index.html 자동 갱신
    ```

---

## 2. 전체 파일 구조 및 절대 경로 목록

### 2.1 루트 설정 및 문서
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\index.html` — **바로 실행 가능한 스탠드얼론 HTML** (`./dist/game.css`, `./dist/game.js` 로드; `file://` 직접 열기 및 GitHub Pages `/` 루트 배포용, `npm run build` 시 자동 갱신)
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\app.html` — Vite 개발 서버(`npm run dev`)용 소스 엔트리 HTML
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\dist\game.js` — 클래식 IIFE 번들 (모듈 CORS 차단 없이 `file://` 직접 실행 지원)
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\dist\game.css` — 통합 스타일시트 (`Mona10x12` WOFF2 폰트 2종 base64 인라인 포함, `file://` 폰트 CORS 차단 방지)
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\.gitignore` — `node_modules/` 제외 (`dist/` 및 루트 `index.html`은 GitHub Pages 즉시 배포를 위해 추적 유지)
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\.nojekyll` — GitHub Pages 정적 파일 서빙 보장
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\package.json` — 의존성(`react`, `react-dom`, `lucide-react`, dev: `vite`, `typescript`, `sharp`) 및 스크립트
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\tsconfig.json` — TypeScript strict 설정
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\vite.config.ts` — 상대 경로(`base: './'`), `publicDir: false`, IIFE 번들, 폰트 인라인, 루트 `index.html` 자동 생성 플러그인
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\README.md` — 기본 사용자/창작자 요약 가이드
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\PROJECT_HANDOFF.md` — 본 핸드오프 문서
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\STORY_DESIGN.md` — 확정된 스토리 마스터 기획안 (엘즈업 마을·업세트 서사·13명·12장소·50코인)
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\PUZZLE_BANK_DRAFT.md` — 확정된 중학생 수준 수수께끼 42종 완전 초안 (레이튼풍 28 + 과학 원리 14)
- `C:\Users\최우진\.gemini\antigravity\scratch\layton-puzzle-engine\BACKGROUND_ART_STATUS.md` — 배경 13종 제작 현황 (3종 완료 / 10종 프롬프트 대기)

### 2.2 소스 코드 (`src/`)
- **엔트리 & 전역 스타일**
  - `src\main.tsx` — React 마운트 및 `theme.css` 로드
  - `src\App.tsx` — 메인 화면 상태(`title` / `explore` / `puzzle`), 상황별 BGM 자동 전환, 수수께끼 발견 컷인, 트렁크·지도 모달, 글로벌 하단 `BGM / 효과음` 토글 바 (퍼즐 모드에서는 `해답 제출!` 버튼과 겹치지 않게 하단 중앙 정렬)
  - `src\styles\theme.css` — `@font-face` (`Mona10x12` 400/700), 양피지/브라스/마호가니 컬러 팔레트, **교실 대형 가독성 폰트 스케일(`clamp(16px, 1.25vw, 20px)`, `word-break: keep-all`)**, 16:9 탐색 스테이지, 반응형 듀얼 스크린 퍼즐 그리드(`orientation: landscape` 좌/우 분할, `orientation: portrait` 상/하 분할), 애니메이션 키프레임
- **타입 & 상태 관리**
  - `src\types\game.ts` — `Expression` (6종 + 하위호환 `thinking`), `VoiceProfile`, `Character`, `DialogueLine`, `DialogueScript`, `Hotspot`, `Scene`, `Puzzle` 7종(`ChoicePuzzle`, `InputPuzzle`, `SpotPuzzle`, `ArrangePuzzle`, `SwitchPuzzle`, `TransferPuzzle`, `DialPuzzle`), `PuzzleProgress`, `GameSaveState`
  - `src\hooks\useGameState.ts` — `localStorage` 자동 저장(`layton_puzzle_engine_save_v1`), 씬 방문/이동, 플래그, 힌트 코인 수집(초기 5개), 퍼즐 발견/오답/힌트 해금/해결 및 피카라트·저널 기록
- **오디오 엔진**
  - `src\audio\soundEngine.ts` — BGM 3트랙(`title`, `explore`, `puzzle`) 크로스페이드 + 브라우저 자동재생 정책 해제 + Web Audio API 신디사이저:
    - `playVoiceBlip(profile)`: 언더테일풍 반복 대사음 (`male_low`, `male_high`, `female`, `narrator`)
    - `playDiscover()`, `playCoinFound()`, `playPuzzleAppear()`: 발견 효과음 3종
    - `playCorrect()`, `playWrong()`: 정답 팡파레 / 오답 하강 버저
    - `playPuzzleTap(pitchStep)`, `playHintUnlock()`: 퍼즐 터치음 / 힌트 해금음
- **콘텐츠 데이터 (스토리·캐릭터·퍼즐 편집 핵심 4개 파일)**
  - `src\data\characters.ts` — 주인공(`detective`: **슈타인 경**, `voiceProfile: 'male_low'`), 조수(`assistant`: **클라라**, `voiceProfile: 'female'`), 샘플 NPC 2명(`clockmaker`: 바르나바스 `male_high`, `librarian`: 마담 엘레나 `female`)
  - `src\data\scenes.ts` — 샘플 탐색 장소 2곳(`clock-square` 시계탑 광장, `antique-study` 고서점의 앤티크 서재) 및 백분율(`x, y, width, height`) 핫스팟(조사/NPC/퍼즐/이동/숨겨진 힌트 코인 6개)
  - `src\data\dialogues.ts` — 도입 대화, NPC 대화, 퍼즐 직전 `triggerPuzzleId` 발동 및 퍼즐 해결 후 후속 대화 스크립트
  - `src\data\puzzles.ts` — 수수께끼 42문항(레이튼풍 28문항, 과학 14문항). 각 3단계 힌트 및 해설 포함. 난이도 상향 13문항은 [`PUZZLE_DIFFICULTY_HANDOFF.md`](./PUZZLE_DIFFICULTY_HANDOFF.md) 참고
- **UI 컴포넌트 (`src\components\`)**
  - `src\components\TitleScreen.tsx` — 투명 타이틀 배너(`/assets/title-banner.webp`) + 양피지 메뉴 카드(이어하기 / 처음부터 새로 시작 / 수수께끼 바로 체험) + 진행 현황
  - `src\components\ExplorationView.tsx` — 16:9 탐색 화면, 커스텀 돋보기 커서(핫스팟 감지 시 황금빛 강조), 숨겨진 힌트 코인 팝업, 조사 토스트, **제작자 모드(Author Mode)** (숨겨진 핫스팟 영역 시각화 + 배경 클릭 좌표 `%` 코드 원클릭 복사)
  - `src\components\DialogueOverlay.tsx` — 좌/우 캐릭터 스탠딩(대화 중 배경 탐색 배지 자동 숨김), 말하는 화자 강조, 타자기 출력 + 공백/기호 제외 2글자마다 `playVoiceBlip()` 재생, 건너뛰기 지원
  - `src\components\CharacterPortrait.tsx` — `character.expressions[expression]` 투명 WebP 이미지 출력 (미지정 시 클래식 SVG 플레이스홀더 자동 fallback)
  - `src\components\TrunkModal.tsx` — 여행자의 트렁크 모달 3개 탭: ① 수수께끼 사전(다시 풀기/체험), ② 스토리 기록(저널), ③ 창작자 가이드(데이터 파일 안내 + **효과음 & 대사 보이스 9종 미리 듣기 보드** + **주인공 6종 / 조수 6종 투명 WebP 표정 갤러리**)
  - `src\components\MapModal.tsx` — 썸네일 기반 장소 이동 지도 모달
  - `src\components\puzzle\PuzzleView.tsx` — **반응형 듀얼 스크린 퍼즐 UI** (가로: 좌/우 분할, 세로: 상/하 분할 + 우상단 `자동 / 좌우 / 상하` 미리보기 스위치), 7가지 퍼즐 조작 보드, 3단계 힌트 모달, 피카라트 차감 계산, 정답("수수께끼 해명!") / 오답("아쉽군요...") 컷인
  - `src\components\puzzle\MemoPad.tsx` — 조작 패널 위 반투명 트레이싱 페이퍼 캔버스 메모장 (Pointer Events 마우스/터치 지원, 4색 펜, 굵기 2종, 지우개, 전체 지우기, 퍼즐별 자동 유지)
  - `src\components\puzzle\PuzzleIllustration.tsx` — 커스텀 `illustrationImage` 지원 및 샘플 4종 SVG 다이어그램

### 2.3 정적 자산 (프로젝트 루트 기준 상대 경로 `./assets/`, `./audio/`, `./fonts/`)
- **전용 폰트 (`fonts\`)**
  - `fonts\Mona10x12.woff2` (Regular 400 — 빌드 시 `dist/game.css`에 인라인)
  - `fonts\Mona10x12-Bold.woff2` (Bold 700 — 빌드 시 `dist/game.css`에 인라인)
- **배경 음악 (`audio\`)**
  - `audio\bgm-explore.mp3` — 1번 곡: 탐색 화면용 (피치카토/마림바/서정적 바이올린)
  - `audio\bgm-puzzle.mp3` — 2번 곡: 수수께끼 풀이 화면용 (통통 튀는 아코디언/피치카토/재즈 왈츠)
  - `audio\bgm-title.mp3` — 3번 곡: 핵심 테마 / 타이틀 화면용 (드라마틱한 스트링/아코디언 탱고-왈츠)
- **타이틀 배너 & 엘즈업 마을 전체 배경 13종 완료 (`assets\`)** ✅
  - `assets\title-banner.webp` — `1164×568` 투명 배경 2단 로고
  - `assets\bg-station.jpg` — 1. 엘즈업 기차역 승강장
  - `assets\bg-square.jpg` — 2. 안개 낀 시계탑 광장
  - `assets\bg-study.jpg` — 3. 엘레나의 고서점 서재
  - `assets\bg-bridge.jpg` — 4. 말라버린 강변 다리
  - `assets\bg-bakery.jpg` — 5. 멈춰 선 물레방아 빵집
  - `assets\bg-alley.jpg` — 6. 그을음 낀 세탁소 골목 & 철물점
  - `assets\bg-pharmacy.jpg` — 7. 베아트리체의 약국 실험실
  - `assets\bg-forest.jpg` — 8. 잿빛 자작나무 숲길
  - `assets\bg-greenhouse.jpg` — 9. 시들어가는 유리온실
  - `assets\bg-cabin.jpg` — 10. 숲속 화학자의 오두막
  - `assets\bg-factory.jpg` — 11. 브라스 기어 공장 & 굴뚝
  - `assets\bg-dam.jpg` — 12. 봉인된 엘즈업 댐 수문
  - `assets\bg-dam-ending.jpg` — 12-B. 황금빛 햇살이 돌아온 엘즈업 댐 (해피엔딩 자동 전환)
- **전체 등장인물 13명 스프라이트 (`assets\characters\<id>\`, 모두 `600×600` 투명 배경 WebP · 총 54종 완료 ✅)**
  - `detective` (슈타인 경, 6종): `neutral`, `angry`, `solemn`, `happy`, `curious`, `surprised`
  - `assistant` (클라라, 6종): `neutral`, `angry`, `solemn`, `happy`, `curious`, `surprised`
  - `vincent` (촌장 빈센트, 6종): `neutral`, `angry`, `solemn`, `happy`, `curious`, `surprised`
  - `upset` (아서 업세트, 8종): `neutral`, `angry`, `solemn`, `happy`, `curious`, `surprised`, `masked`(정체 은닉 망토), `offering`(설계도/필터 전달)
  - `gregory` (그레고리 공장장, 4종): `neutral`, `angry`, `solemn`, `happy`
  - `rosalie` (로즈, 4종): `neutral`, `solemn`, `happy`, `curious`
  - `toby` (토비, 4종): `neutral`, `surprised`, `happy`, `curious`
  - `beatrice` (닥터 베아트리체, 4종): `neutral`, `curious`, `happy`, `surprised`
  - `martha` (마르타 부인, 4종): `neutral`, `angry`, `happy`, `surprised`
  - `barnabas` (바르나바스, 2종): `neutral`, `happy`
  - `otto` (오토 영감, 2종): `neutral`, `happy`
  - `elena` (마담 엘레나, 2종): `neutral`, `happy`
  - `pierre` (피에르, 2종): `neutral`, `happy`

### 2.4 이미지 후처리 보조 스크립트 (참고용)
- `C:\Users\최우진\.gemini\antigravity\brain\9b2cb698-7c36-4015-9fe5-23999c92be40\scratch\convert-sprites.mjs`
  - 크로마키 그린(`--key=green`, `#00FF00`) 또는 크로마키 마젠타(`--key=magenta`, `#FF00FF`) 배경을 외곽 BFS + 내부 고립 구멍 제거 + 4px 경계 안티앨리어싱/데스필 후 **정확히 `600×600` 투명 배경 WebP**로 변환하는 Node(`sharp`) 스크립트.
  - 사용 예시:
    ```bash
    node convert-sprites.mjs --key=magenta --outDir="...\public\assets\characters\npc_name" "neutral=input.jpg"
    ```
- `C:\Users\최우진\.gemini\antigravity\brain\9b2cb698-7c36-4015-9fe5-23999c92be40\scratch\convert-sheet.mjs`
  - 2×2 표정 스프라이트 시트를 4등분 크롭 후 `convertSprite()`로 일괄 변환하는 스크립트.

---

## 3. 캐릭터 & 아트 일관성 가이드 (추가 NPC 제작 시 준수)

1. **공통 화풍**: 부드러운 매트 질감의 **3D 클레이/비닐 토이 SD(2.2~2.5등신 chibi)** 캐릭터, 둥글고 따뜻한 표정, 스튜디오 소프트 조명, 바닥 그림자 없음.
2. **확정된 주역 2인 디자인**:
   - **슈타인 경 (`detective`)**: 아인슈타인풍 흐트러진 은백색 곱슬머리, 하얀 콧수염, 이마 주름, 다크 차콜 정장+흰 셔츠+검정 넥타이+검정 구두, 머리 위에 **작은 갈색 체크 탐정모자(사냥모자)** 착용. (`voiceProfile: 'male_low'`)
   - **클라라 (`assistant`)**: 중~고등학생 나이 여학생, 따뜻한 밤색 단발머리(보브컷), **커다랗고 동그란 안경**, 흰색 셔츠+초록 리본, **그린톤 트위드 재킷·플리츠 스커트·그린톤 뉴스보이 모자**, 흰 양말, 갈색 구두. (`voiceProfile: 'female'`)
3. **표정 6종 표준 키 (`Expression`)**:
   - `neutral` (평온한 대화 중) / `angry` (불편·분노) / `solemn` (숙연·차분) / `happy` (웃음·기쁨) / `curious` (의문·호기심) / `surprised` (놀람)
4. **투명 WebP 제작 규칙**:
   - 최종 규격: **`600×600` px, 투명 배경 `.webp`** (`quality: 92, alphaQuality: 100`)
   - 크로마키 배경 선택 팁:
     - 의상에 초록색이 **없을 때** → `#00FF00` 크로마키 그린 (`--key=green`)
     - 의상에 초록색이 **있을 때** → `#FF00FF` 크로마키 마젠타 (`--key=magenta`)
   - NPC 표정 제작 효율: 핵심 스토리 NPC(3명)는 3~4표정, 일반 마을 주민(8명)은 1~2표정(기본 + 기쁨/놀람)으로 제작하면 효율적.

---

## 4. UI/UX & 교실 가독성 설계 규칙

- **전용 폰트**: `Mona10x12` (Regular/Bold)를 게임 전체에 통일 적용 (`index.html`에 외부 폰트 미로드).
- **교실 대형 화면 최적화**:
  - `html, body` 기준 크기 `clamp(16px, 1.25vw, 20px)` + `word-break: keep-all` (한글 어절 끊김 방지).
  - 대화 본문 `clamp(1.22rem, 2.05vw, 1.72rem)`, 퍼즐 문제 본문 `clamp(1.18rem, 1.65vw, 1.46rem)`.
  - 대화 오버레이 활성화 시 배경의 탐색 핫스팟 배지들은 숨겨 스탠딩 캐릭터와 대사에 집중.
- **퍼즐 화면 반응형 듀얼 스크린**:
  - 가로 화면(`landscape`): 좌(일러스트·문제·힌트) / 우(조작 보드·메모장·제출) 2분할.
  - 세로 화면(`portrait` / 모바일): 상(일러스트·문제·힌트) / 하(조작 보드·메모장·제출) 2분할.
  - 우상단 토글(`자동` / `좌우` / `상하`)로 데스크톱에서도 모바일 배치 미리보기 가능.

---

## 5. 게임 볼륨 기획 기준 (『레이튼 교수와 이상한 마을』 대비 30~40%)

사용자가 설정한 최종 목표 규모는 『레이튼 교수와 이상한 마을』(본편 135퍼즐, NPC 약 36~38명, 장소 35~40곳)의 **30~40% 수준**입니다.

| 항목 | 목표 규모 (30~40%) | 추천 구체안 |
| --- | --- | --- |
| **총 수수께끼 수** | **42 ~ 54개** | **45개** (스토리 필수 16 + 탐색/NPC 선택 24 + 엔딩 보너스 5) |
| **등장 NPC 수** *(주역 2명 제외)* | **12 ~ 15명** | **13명** (핵심 스토리 3명 + 특수 기능 2명 + 마을 주민 8명) |
| **탐색 장소 (16:9 배경)** | **12 ~ 15곳** | **12곳** (3~4개 구역 × 구역당 3~4씬) |
| **챕터 구성** | **프롤로그 + 4~5장 + 에필로그** | 챕터당 퍼즐 7~9개, 새 장소 2~3곳 해금 |
| **숨겨진 힌트 코인** | **45 ~ 60개** | 배경 씬 1곳당 3~4개 배치 + 시작 코인 5개 |

- **과학 마을 테마 NPC 직업 예시**: 시계공(시간/톱니), 천문학자(별자리/각도), 식물학자(온실/패턴), 화학자(용액/저울), 발명가(기어/회로), 고서점 사서(암호/배열), 빵집 주인(분할/비율), 우체부(최단경로/지도) + 놓친 퍼즐 회수 NPC + 힌트/도감 안내 NPC.

---

## 6. 현재 완료 현황 및 다음 작업 추천 체크리스트

### 완료된 항목 ✅
- [x] React + TypeScript + Vite 프로젝트 및 양피지·앤티크 UI 프레임워크 구축
- [x] `Mona10x12` 폰트 적용 및 교실 대형 화면 가독성 확대 + `word-break: keep-all`
- [x] 16:9 탐색 스테이지(돋보기 커서, 힌트 코인, 제작자 모드 좌표 피커) & 대화 오버레이
- [x] 반응형 듀얼 스크린 퍼즐 UI(7종 퍼즐 유형 + 오버레이 캔버스 메모장 + 3단계 힌트 + 피카라트 + 컷인)
- [x] 트렁크(수수께끼 사전 / 스토리 기록 / 창작자 가이드 / 사운드 보드 / 12종 표정 갤러리) & 지도 모달
- [x] 주인공 **슈타인 경** 6종 & 조수 **클라라** 6종 `600×600` 투명 WebP 제작 및 연동
- [x] 투명 배경 **"사이언스 퍼즐 빌리지"** 2단 타이틀 배너 적용
- [x] 상황별 BGM 3곡(`bgm-title`, `bgm-explore`, `bgm-puzzle`) 자동 크로스페이드 & Web Audio 대사 보이스(남성 저음/고음/여성)·효과음 엔진

### 다음 이어갈 작업 후보 🔜
- [ ] **스토리 & 챕터 트리 설계**: 프롤로그 + 4~5장 전체 시놉시스, NPC 13명 명단, 12개 장소 연결 지도 확정
- [ ] **추가 NPC 및 배경 일러스트 제작**: 3D 클레이 SD 스타일 NPC 스프라이트(`600×600` 투명 WebP) 및 16:9 유럽 과학 마을 배경 추가
- [ ] **과학/논리 퍼즐 45종 제작 및 특수 기믹 컴포넌트 확장**: 필요 시 `PuzzleType`에 저울 추 맞추기(`scale`), 전구/회로 연결(`circuit`), 성냥개비/블록 슬라이딩(`slide`) 등 과학 특화 인터랙션 유형 추가
- [ ] **진행 상태 관리 고도화**: 챕터 전환 연출 카드("제2장 · ..."), 놓친 퍼즐 회수소(수수께끼 할멈 기능), 세이브 슬롯(교실 반별 저장/불러오기) 추가
