export type Expression =
  | 'neutral'    // 평온한 대화 중
  | 'angry'      // 불편(분노)
  | 'solemn'     // 숙연, 차분
  | 'happy'      // 웃음, 기쁨
  | 'curious'    // 의문, 호기심
  | 'surprised'  // 놀람
  | 'masked'     // 정체 은닉 망토 (업세트 전용)
  | 'offering'   // 설계도/필터 전달 (업세트 전용)
  | 'thinking';  // 하위호환(curious와 동일 취급)

export type VoiceProfile = 'male_low' | 'male_high' | 'female' | 'narrator';

export interface Character {
  id: string;
  name: string;
  title: string;
  accentColor: string;
  voiceProfile: VoiceProfile;
  silhouettePreset: 'gentleman' | 'apprentice' | 'clockmaker' | 'scholar';
  expressions?: Partial<Record<Expression, string>>;
}

export interface DialogueLine {
  speakerId: string | null;
  speakerNameOverride?: string;
  expression?: Expression;
  position?: 'left' | 'right' | 'center';
  text: string;
  triggerPuzzleId?: string;
  moveToSceneId?: string;
  setFlag?: string;
}

export interface DialogueScript {
  id: string;
  lines: DialogueLine[];
}

export type HotspotKind = 'inspect' | 'npc' | 'move' | 'puzzle' | 'hint_coin';

export interface Hotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: HotspotKind;
  inspectText?: string;
  dialogueId?: string;
  solvedDialogueId?: string;
  targetSceneId?: string;
  puzzleId?: string;
  npcCharacterId?: string;
  npcExpression?: Expression;
  requiredFlag?: string;
  hiddenWhenFlag?: string;
  /** 미달성 시 숨기지 않고 잠금 상태로 표시하며 클릭 시 lockMessage 안내 */
  unlockFlag?: string;
  lockMessage?: string;
  showBadge?: boolean;
}

export interface Scene {
  id: string;
  zone: 'A' | 'B' | 'C' | 'D';
  zoneTitle: string;
  chapter: string;
  name: string;
  subtitle: string;
  backgroundImage: string;
  /** 엔딩(스모그 소멸) 플래그 달성 시 교체할 배경 이미지 */
  endingBackgroundImage?: string;
  fallbackGradient: string;
  /** 장소 개방에 필요한 스토리 플래그 및 미개방 시 안내 문구 */
  unlockFlag?: string;
  lockMessage?: string;
  hotspots: Hotspot[];
  introDialogueId?: string;
}

export type PuzzleCategory = 'layton' | 'science';

export type PuzzleType =
  | 'choice'
  | 'input'
  | 'spot'
  | 'arrange'
  | 'switch'
  | 'transfer'
  | 'dial';

export interface PuzzleBase {
  id: string;
  number: string;
  chapterLabel: string;
  category: PuzzleCategory;
  scienceTopic?: string;
  title: string;
  locationName: string;
  maxPicarats: number;
  picaratPenalty: number;
  prompt: string;
  illustrationImage?: string;
  illustrationKey?: string;
  hints: [string, string, string];
  solutionTitle: string;
  solutionExplanation: string;
  solvedDialogueId?: string;
  rewardFlag?: string;
}

export interface ChoicePuzzle extends PuzzleBase {
  type: 'choice';
  options: {
    id: string;
    label: string;
    detail?: string;
  }[];
  correctOptionId: string;
}

export interface InputPuzzle extends PuzzleBase {
  type: 'input';
  inputMode: 'number' | 'text';
  unit?: string;
  placeholder?: string;
  acceptedAnswers: string[];
}

export interface SpotPuzzle extends PuzzleBase {
  type: 'spot';
  boardTitle: string;
  diagramKey: 'map' | 'dam_pressure' | 'density_cylinder' | 'forest_grid' | 'lever' | 'ladder';
  spots: {
    id: string;
    label: string;
    x: number;
    y: number;
    radius: number;
  }[];
  correctSpotId: string;
}

export interface ArrangePuzzle extends PuzzleBase {
  type: 'arrange';
  instruction: string;
  items: {
    id: string;
    label: string;
    subtitle?: string;
    color: string;
  }[];
  correctOrder: string[];
}

export type SwitchMode =
  | 'switches'
  | 'valves'
  | 'path'
  | 'mirrors'
  | 'sudoku'
  | 'matchstick'
  | 'cake_cut'
  | 'hidden_odd'
  | 'hidden_count'
  | 'deduction';

export interface SwitchPuzzle extends PuzzleBase {
  type: 'switch';
  mode: SwitchMode;
  instruction: string;
  /** mode === 'switches' 일 때 스위치 목록과 정답 ON ID들 */
  switches?: { id: string; label: string; subtitle?: string }[];
  correctOnIds?: string[];
  /** mode === 'valves' 일 때 초기 상태 (true=열림, false=닫힘) */
  initialValves?: boolean[];
  /** mode === 'deduction' 일 때 증거 카드 목록 */
  deductionCards?: { id: string; icon: string; title: string; subtitle: string }[];
}

export type TransferMode = 'jugs' | 'scale' | 'beaker' | 'carts' | 'sliding' | 'jar_lab';

export interface SlidingPieceDef {
  id: string;
  x: number;
  y: number;
  len: number;
  dir: 'h' | 'v';
  target?: boolean;
  color?: string;
}

export interface TransferPuzzle extends PuzzleBase {
  type: 'transfer';
  mode: TransferMode;
  instruction: string;
  /** mode === 'beaker' 일 때 용액 목록과 정답 ID */
  beakerOptions?: { id: string; label: string; color: string; resultColor: string; note: string }[];
  correctBeakerId?: string;
  /** mode === 'sliding' 일 때 구슬 꺼내기 슬라이딩 블록 배치 */
  slidingConfig?: {
    cols: number;
    rows: number;
    exitRow: number;
    orbLabel: string;
    minMoves: number;
    pieces: SlidingPieceDef[];
  };
}

export interface DialPuzzle extends PuzzleBase {
  type: 'dial';
  mode: 'gears' | 'pressure';
  instruction: string;
  /** mode === 'gears' */
  correctDirection?: 'cw' | 'ccw';
  correctTurns?: number;
  /** mode === 'pressure' */
  pressureChoices?: number[];
  correctPressure?: number;
  pressureRange?: { min: number; max: number; initial: number; validMin: number; validMax: number };
}

export type Puzzle =
  | ChoicePuzzle
  | InputPuzzle
  | SpotPuzzle
  | ArrangePuzzle
  | SwitchPuzzle
  | TransferPuzzle
  | DialPuzzle;

export interface ClueItem {
  id: string;
  icon: string;
  title: string;
  category: 'clue' | 'tool';
  description: string;
  /** 비어 있으면 게임 시작 시 기본 보유 */
  requiredFlag?: string;
}

export interface PuzzleProgress {
  discovered: boolean;
  solved: boolean;
  attempts: number;
  unlockedHints: number;
  earnedPicarats: number;
}

export interface GameSaveState {
  currentSceneId: string;
  visitedScenes: string[];
  seenCutscenes: string[];
  hintCoins: number;
  foundCoinIds: string[];
  flags: string[];
  puzzles: Record<string, PuzzleProgress>;
  journal: { id: string; title: string; text: string; timestamp: string }[];
}
