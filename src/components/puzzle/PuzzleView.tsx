import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Coins,
  Columns2,
  Delete,
  Lightbulb,
  MapPin,
  PenTool,
  RotateCcw,
  Rows2,
  Send,
  Sparkles,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { Puzzle, PuzzleProgress } from '../../types/game';
import { ArrangeBoard } from './ArrangeBoard';
import { MemoPad } from './MemoPad';
import { PuzzleIllustration } from './PuzzleIllustration';
import { HintModal, PuzzleResultModal } from './PuzzleModals';
import { renderRichText } from './richText';
import { DialBoard } from './science/DialBoard';
import { createInitialSlidingPositions } from './SlidingMarbleBoard';
import { SpotDiagram } from './SpotDiagrams';
import { MATCH_LAYOUTS } from './matchsticks';
import { SwitchBoard } from './SwitchBoard';
import { TransferBoard } from './TransferBoard';
import {
  INITIAL_MIRRORS,
  verifyDialAnswer,
  verifySwitchAnswer,
  verifyTransferAnswer,
} from './verifyAnswers';

/** No.002 접힌 승차권 객관식 카드용 펼친 구멍 패턴 미니 SVG */
const TicketChoiceSvg: React.FC<{ optionId: string }> = ({ optionId }) => {
  const holes: [number, number, number][] =
    optionId === 'A'
      ? [
          [14, 14, 4.5],
          [66, 14, 4.5],
          [14, 66, 4.5],
          [66, 66, 4.5],
          [32, 32, 4.5],
          [48, 32, 4.5],
          [32, 48, 4.5],
          [48, 48, 4.5],
        ]
      : optionId === 'B'
      ? [
          [14, 14, 4.5],
          [66, 14, 4.5],
          [14, 66, 4.5],
          [66, 66, 4.5],
          [40, 40, 7.5],
        ]
      : optionId === 'C'
      ? [
          [14, 40, 4.2],
          [30, 40, 4.2],
          [50, 40, 4.2],
          [66, 40, 4.2],
          [40, 14, 4.2],
          [40, 30, 4.2],
          [40, 50, 4.2],
          [40, 66, 4.2],
        ]
      : [
          [14, 14, 4.5],
          [26, 26, 4.5],
          [54, 54, 4.5],
          [66, 66, 4.5],
        ];

  return (
    <svg width="64" height="64" viewBox="0 0 80 80" style={{ display: 'block', flexShrink: 0 }}>
      <rect x="4" y="4" width="72" height="72" rx="5" fill="#faf1d6" stroke="#5c3d28" strokeWidth="2.2" />
      <line x1="40" y1="4" x2="40" y2="76" stroke="rgba(143,44,39,0.35)" strokeWidth="1.3" strokeDasharray="3 3" />
      <line x1="4" y1="40" x2="76" y2="40" stroke="rgba(143,44,39,0.35)" strokeWidth="1.3" strokeDasharray="3 3" />
      {holes.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#26180d" />
      ))}
    </svg>
  );
};

interface PuzzleViewProps {
  puzzle: Puzzle;
  progress: PuzzleProgress;
  hintCoins: number;
  memoDataUrl?: string;
  onSaveMemo: (puzzleId: string, dataUrl: string) => void;
  onUnlockHint: (puzzleId: string) => boolean;
  onWrongAttempt: (puzzleId: string) => void;
  onSolved: (puzzleId: string, earnedPicarats: number) => void;
  onExit: (solvedNow: boolean) => void;
}

type SplitMode = 'auto' | 'horizontal' | 'vertical';

function createInitialInteractiveVal(puzzle: Puzzle): unknown {
  if (puzzle.type === 'switch') {
    if (puzzle.mode === 'valves')
      return puzzle.initialValves ?? [false, true, true, true, false, false, false];
    if (puzzle.mode === 'path') return ['0,0'];
    if (puzzle.mode === 'mirrors') return { ...INITIAL_MIRRORS };
    if (puzzle.mode === 'matchstick') return MATCH_LAYOUTS[puzzle.id].initial;
    if (puzzle.mode === 'hidden_odd') return '';
    return [];
  }
  if (puzzle.type === 'transfer') {
    if (puzzle.mode === 'jugs') return { j8: 8, j5: 0, j3: 0 };
    if (puzzle.mode === 'carts') return ['C1', 'C2', 'C3', '', 'E1', 'E2', 'E3'];
    if (puzzle.mode === 'sliding' && puzzle.slidingConfig) {
      return createInitialSlidingPositions(puzzle.slidingConfig.pieces);
    }
    return null;
  }
  if (puzzle.type === 'dial') {
    if (puzzle.mode === 'gears') return { dir: 'cw', turns: 1 };
    if (puzzle.mode === 'pressure') return puzzle.pressureRange?.initial ?? 1018;
    return null;
  }
  return null;
}

function isInitiallyReady(puzzle: Puzzle): boolean {
  return (
    (puzzle.type === 'switch' && (puzzle.mode === 'valves' || puzzle.mode === 'mirrors')) ||
    (puzzle.type === 'dial' && (puzzle.mode === 'gears' || puzzle.mode === 'pressure'))
  );
}

export const PuzzleView: React.FC<PuzzleViewProps> = ({
  puzzle,
  progress,
  hintCoins,
  memoDataUrl,
  onSaveMemo,
  onUnlockHint,
  onWrongAttempt,
  onSolved,
  onExit,
}) => {
  const [splitMode, setSplitMode] = useState<SplitMode>('auto');
  const [memoOpen, setMemoOpen] = useState(false);
  const [hintsOpen, setHintsOpen] = useState(false);

  const [selectedChoice, setSelectedChoice] = useState<string>('');
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [selectedSpot, setSelectedSpot] = useState<string>('');
  const [arrangedSlots, setArrangedSlots] = useState<(string | null)[]>(() =>
    puzzle.type === 'arrange' ? Array(puzzle.correctOrder.length).fill(null) : []
  );
  const [interactiveVal, setInteractiveVal] = useState<unknown>(() =>
    createInitialInteractiveVal(puzzle)
  );
  const [interactiveReady, setInteractiveReady] = useState<boolean>(() => isInitiallyReady(puzzle));
  const [boardResetKey, setBoardResetKey] = useState(0);

  const [resultModal, setResultModal] = useState<'none' | 'wrong' | 'solved'>('none');
  const [earnedNow, setEarnedNow] = useState<number>(0);

  const currentPicarats = useMemo(() => {
    const reduced = puzzle.maxPicarats - progress.attempts * puzzle.picaratPenalty;
    return Math.max(10, reduced);
  }, [puzzle.maxPicarats, puzzle.picaratPenalty, progress.attempts]);

  const resetInputs = () => {
    soundEngine.playPuzzleTap(0);
    setSelectedChoice('');
    setTextAnswer('');
    setSelectedSpot('');
    if (puzzle.type === 'arrange') {
      setArrangedSlots(Array(puzzle.correctOrder.length).fill(null));
    }
    setInteractiveVal(createInitialInteractiveVal(puzzle));
    setInteractiveReady(isInitiallyReady(puzzle));
    setBoardResetKey((k) => k + 1);
  };

  const canSubmit = (() => {
    switch (puzzle.type) {
      case 'choice':
        return Boolean(selectedChoice);
      case 'input':
        return textAnswer.trim().length > 0;
      case 'spot':
        return Boolean(selectedSpot);
      case 'arrange':
        return arrangedSlots.every((s) => s !== null);
      case 'switch':
      case 'transfer':
      case 'dial':
        return interactiveReady;
    }
  })();

  const checkAnswer = (): boolean => {
    switch (puzzle.type) {
      case 'choice':
        return selectedChoice === puzzle.correctOptionId;
      case 'input': {
        const normalized = textAnswer.trim().toLowerCase();
        return puzzle.acceptedAnswers.some((ans) => ans.trim().toLowerCase() === normalized);
      }
      case 'spot':
        return selectedSpot === puzzle.correctSpotId;
      case 'arrange':
        return puzzle.correctOrder.every((id, index) => arrangedSlots[index] === id);
      case 'switch':
        return verifySwitchAnswer(puzzle, interactiveVal);
      case 'transfer':
        return verifyTransferAnswer(puzzle, interactiveVal);
      case 'dial':
        return verifyDialAnswer(puzzle, interactiveVal);
    }
  };

  const handleSubmit = () => {
    if (!canSubmit) return;
    if (checkAnswer()) {
      const picarats = progress.solved ? progress.earnedPicarats : currentPicarats;
      setEarnedNow(picarats);
      onSolved(puzzle.id, picarats);
      soundEngine.playCorrect();
      setResultModal('solved');
    } else {
      onWrongAttempt(puzzle.id);
      soundEngine.playWrong();
      setResultModal('wrong');
    }
  };

  const handleArrangePickItem = (itemId: string) => {
    if (arrangedSlots.includes(itemId)) return;
    const emptyIndex = arrangedSlots.findIndex((s) => s === null);
    if (emptyIndex === -1) return;
    soundEngine.playPuzzleTap(emptyIndex + 1);
    const next = [...arrangedSlots];
    next[emptyIndex] = itemId;
    setArrangedSlots(next);
  };

  const handleArrangeClearSlot = (slotIndex: number) => {
    if (!arrangedSlots[slotIndex]) return;
    soundEngine.playPuzzleTap(0);
    const next = [...arrangedSlots];
    next[slotIndex] = null;
    setArrangedSlots(next);
  };

  const gridClass =
    splitMode === 'auto'
      ? 'puzzle-dual-grid layout-auto'
      : splitMode === 'horizontal'
      ? 'puzzle-dual-grid layout-split-h'
      : 'puzzle-dual-grid layout-split-v';

  return (
    <div className="puzzle-shell">
      {/* 상단 공통 바 */}
      <div className="puzzle-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <button className="btn-wood" onClick={() => onExit(false)}>
            <ArrowLeft size={15} />
            나가기
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 14px',
              borderRadius: 999,
              background:
                puzzle.category === 'science'
                  ? 'linear-gradient(180deg, #4b9c87 0%, #2d6a5c 100%)'
                  : 'linear-gradient(180deg, #d7ab54 0%, #9b6f22 100%)',
              color: puzzle.category === 'science' ? '#faf3e0' : '#1f1207',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '1.02rem',
              flexShrink: 0,
            }}
          >
            {puzzle.category === 'science' ? '🔬' : '🧩'} No.{puzzle.number}
          </div>

          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: 'clamp(1.12rem, 1.8vw, 1.44rem)',
                color: 'var(--parchment-light)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {puzzle.title}
              {progress.solved && (
                <span style={{ marginLeft: 10, fontSize: '0.94rem', color: '#7fe0c3', fontWeight: 700 }}>
                  ✓ 해결됨
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 우측 상태 + 분할 미리보기 토글 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <div className="stat-badge" title="현재 획득 가능 피카라트">
            <Sparkles size={14} color="#7fe0c3" />
            <span>
              {currentPicarats} / {puzzle.maxPicarats} P
            </span>
          </div>

          <div className="stat-badge" title="보유 힌트 코인">
            <Coins size={14} color="#f5cc66" />
            <span>{hintCoins}</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              borderRadius: 8,
              border: '1px solid var(--brass-dark)',
              overflow: 'hidden',
              background: '#1c110a',
            }}
            title="좌/우 또는 상/하 분할 미리보기"
          >
            {(
              [
                ['auto', '자동', '자동 분할'],
                ['horizontal', <Columns2 key="h" size={14} />, '좌/우 분할 (가로 화면)'],
                ['vertical', <Rows2 key="v" size={14} />, '상/하 분할 (세로 화면)'],
              ] as [SplitMode, React.ReactNode, string][]
            ).map(([m, label, tip], i) => (
              <button
                key={m}
                title={tip}
                onClick={() => setSplitMode(m)}
                style={{
                  padding: i === 0 ? '6px 10px' : '5px 7px',
                  border: 'none',
                  borderLeft: i > 0 ? '1px solid rgba(194,149,64,0.3)' : 'none',
                  background: splitMode === m ? 'var(--brass)' : 'transparent',
                  color: splitMode === m ? '#1f1207' : 'var(--parchment)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 반응형 듀얼 패널 */}
      <div className={gridClass}>
        {/* ====== 패널 1: 일러스트 + 문제 + 힌트 ====== */}
        <section className="puzzle-panel parchment-surface" aria-label="문제 및 일러스트">
          <div className="puzzle-panel-header">
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.02rem', color: 'var(--ink-body)' }}>
              📜 {puzzle.locationName}
              {puzzle.scienceTopic ? ` · ${puzzle.scienceTopic}` : ''}
            </span>

            <button
              className="btn-wood"
              style={{ padding: '6px 12px', fontSize: '0.96rem', whiteSpace: 'nowrap', flexShrink: 0 }}
              onClick={() => setHintsOpen(true)}
            >
              <Lightbulb size={16} color="#ffe08a" />
              힌트 ({progress.unlockedHints}/3)
            </button>
          </div>

          <div className="puzzle-problem-scroll">
            <PuzzleIllustration puzzle={puzzle} />

            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.16rem, 1.6vw, 1.42rem)',
                lineHeight: 1.66,
                color: 'var(--ink-dark)',
                whiteSpace: 'pre-line',
              }}
            >
              {renderRichText(puzzle.prompt)}
            </div>
          </div>
        </section>

        {/* ====== 패널 2: 조작 보드 + 오버레이 메모장 ====== */}
        <section className="puzzle-panel parchment-surface" aria-label="답안 조작 및 메모장">
          <div className="puzzle-panel-header">
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--ink-body)' }}>
              🧭 조작 &amp; 해답 입력
            </span>

            <button
              className={`btn-wood ${memoOpen ? 'active' : ''}`}
              style={{ padding: '6px 13px', fontSize: '0.96rem', whiteSpace: 'nowrap', flexShrink: 0 }}
              onClick={() => setMemoOpen((v) => !v)}
            >
              <PenTool size={15} />
              {memoOpen ? '메모장 끄기' : '메모장 열기'}
            </button>
          </div>

          <div style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <div className="puzzle-interact-body">
              {puzzle.type === 'choice' && (
                <div className="puzzle-choice-grid">
                  {puzzle.options.map((opt, idx) => {
                    const active = selectedChoice === opt.id;
                    return (
                      <button
                        key={opt.id}
                        className={`puzzle-choice-card ${active ? 'active' : ''}`}
                        onClick={() => {
                          soundEngine.playPuzzleTap(idx + 1);
                          setSelectedChoice(opt.id);
                        }}
                      >
                        {puzzle.id === 'puzzle-002' && <TicketChoiceSvg optionId={opt.id} />}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: opt.detail ? 4 : 0 }}>
                            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.12rem', color: 'var(--ink-dark)' }}>
                              {opt.label}
                            </span>
                            {active && <CheckCircle2 size={20} color="#8f2c27" style={{ flexShrink: 0 }} />}
                          </div>
                          {opt.detail && (
                            <div style={{ fontSize: '0.94rem', color: 'var(--ink-muted)' }}>{opt.detail}</div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {puzzle.type === 'input' && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%', maxWidth: 360, margin: '0 auto' }}>
                  <div className="puzzle-input-box">
                    <input
                      type="text"
                      inputMode={puzzle.inputMode === 'number' ? 'numeric' : 'text'}
                      value={textAnswer}
                      onChange={(e) => {
                        const val =
                          puzzle.inputMode === 'number'
                            ? e.target.value.replace(/[^0-9-]/g, '').slice(0, 6)
                            : e.target.value;
                        setTextAnswer(val);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && canSubmit) handleSubmit();
                      }}
                      placeholder={puzzle.placeholder ?? '정답 입력'}
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        background: 'transparent',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.9rem',
                        fontWeight: 700,
                        color: 'var(--ink-dark)',
                        textAlign: 'center',
                      }}
                    />
                    {puzzle.unit && (
                      <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.35rem', color: 'var(--ink-body)' }}>
                        {puzzle.unit}
                      </span>
                    )}
                  </div>

                  {puzzle.inputMode === 'number' && (
                    <div className="puzzle-numpad">
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'BS'].map((key, idx) => (
                        <button
                          key={key}
                          className="btn-wood"
                          style={{ padding: '12px 0', fontSize: '1.35rem', fontFamily: 'var(--font-display)' }}
                          onClick={() => {
                            soundEngine.playPuzzleTap(idx % 5);
                            if (key === 'C') setTextAnswer('');
                            else if (key === 'BS') setTextAnswer((v) => v.slice(0, -1));
                            else if (textAnswer.length < 6) setTextAnswer((v) => v + key);
                          }}
                        >
                          {key === 'BS' ? <Delete size={19} /> : key}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {puzzle.type === 'arrange' && (
                <ArrangeBoard
                  puzzle={puzzle}
                  arrangedSlots={arrangedSlots}
                  onPickItem={handleArrangePickItem}
                  onClearSlot={handleArrangeClearSlot}
                />
              )}

              {puzzle.type === 'spot' && (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.04rem', fontWeight: 700, color: 'var(--ink-body)' }}>
                    {puzzle.boardTitle}
                  </div>
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16 / 10',
                      maxWidth: puzzle.diagramKey === 'ladder' ? 480 : undefined,
                      maxHeight: 300,
                      margin: '0 auto',
                      borderRadius: 10,
                      border: '2px solid var(--brass-dark)',
                      background: 'radial-gradient(circle at center, #f9f0d8 0%, #e4cda0 100%)',
                      overflow: 'hidden',
                    }}
                  >
                    <SpotDiagram diagramKey={puzzle.diagramKey} />
                    {puzzle.spots.map((spot, idx) => {
                      const active = selectedSpot === spot.id;
                      const ladder = puzzle.diagramKey === 'ladder';
                      const compact = ladder || puzzle.diagramKey === 'forest_grid';
                      return (
                        <button
                          key={spot.id}
                          aria-label={spot.label}
                          onClick={() => {
                            soundEngine.playPuzzleTap(idx + 1);
                            setSelectedSpot(spot.id);
                          }}
                          style={{
                            position: 'absolute',
                            left: `${spot.x}%`,
                            top: `${spot.y}%`,
                            transform: 'translate(-50%, -50%)',
                            padding: compact ? '3px 5px' : '7px 12px',
                            width: ladder ? '16%' : undefined,
                            justifyContent: 'center',
                            borderRadius: 999,
                            border: active ? '2.5px solid #8f2c27' : '1.5px solid #5c3d28',
                            background: active ? '#8f2c27' : 'rgba(250, 243, 224, 0.94)',
                            color: active ? '#faf3e0' : '#26180d',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: 700,
                            fontSize: compact && !ladder ? '0.72rem' : '0.94rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: compact ? 0 : 4,
                            boxShadow: active ? '0 0 16px rgba(143, 44, 39, 0.55)' : '0 3px 8px rgba(0,0,0,0.22)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {!compact && <MapPin size={14} />}
                          {ladder ? spot.id : spot.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {puzzle.type === 'switch' && (
                <SwitchBoard
                  key={boardResetKey}
                  puzzle={puzzle}
                  value={interactiveVal}
                  onChange={(val, ready) => {
                    setInteractiveVal(val);
                    setInteractiveReady(ready);
                  }}
                />
              )}

              {puzzle.type === 'transfer' && (
                <TransferBoard
                  key={boardResetKey}
                  puzzle={puzzle}
                  value={interactiveVal}
                  onChange={(val, ready) => {
                    setInteractiveVal(val);
                    setInteractiveReady(ready);
                  }}
                />
              )}

              {puzzle.type === 'dial' && (
                <DialBoard
                  key={boardResetKey}
                  puzzle={puzzle}
                  value={interactiveVal}
                  onChange={(val, ready) => {
                    setInteractiveVal(val);
                    setInteractiveReady(ready);
                  }}
                />
              )}
            </div>

            {memoOpen && (
              <MemoPad
                puzzleId={puzzle.id}
                savedDataUrl={memoDataUrl}
                onSaveDataUrl={onSaveMemo}
                onClose={() => setMemoOpen(false)}
              />
            )}
          </div>

          <div className="puzzle-interact-footer">
            <button className="btn-wood" onClick={resetInputs}>
              <RotateCcw size={14} />
              초기화
            </button>

            <button className="btn-brass" disabled={!canSubmit} onClick={handleSubmit} style={{ minWidth: 160 }}>
              <Send size={15} />
              해답 제출!
            </button>
          </div>
        </section>
      </div>

      {hintsOpen && (
        <HintModal
          puzzle={puzzle}
          progress={progress}
          hintCoins={hintCoins}
          onUnlockHint={onUnlockHint}
          onClose={() => setHintsOpen(false)}
        />
      )}

      {resultModal !== 'none' && (
        <PuzzleResultModal
          mode={resultModal}
          puzzle={puzzle}
          currentPicarats={currentPicarats}
          earnedNow={earnedNow}
          onRetry={() => setResultModal('none')}
          onOpenHints={() => {
            setResultModal('none');
            setHintsOpen(true);
          }}
          onExitSolved={() => onExit(true)}
        />
      )}
    </div>
  );
};
