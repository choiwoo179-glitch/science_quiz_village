import React, { useEffect, useState } from 'react';
import { Music, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import { Cutscene, CUTSCENES } from './components/Cutscene';
import { DialogueOverlay } from './components/DialogueOverlay';
import { ExplorationView } from './components/ExplorationView';
import { MapModal } from './components/MapModal';
import { TitleScreen } from './components/TitleScreen';
import { TrunkModal } from './components/TrunkModal';
import { PuzzleView } from './components/puzzle/PuzzleView';
import { DIALOGUES } from './data/dialogues';
import { PUZZLES } from './data/puzzles';
import { SCENES } from './data/scenes';
import { useGameState } from './hooks/useGameState';
import { DialogueLine, Hotspot } from './types/game';

type ScreenMode = 'title' | 'explore' | 'puzzle';

export const App: React.FC = () => {
  const {
    state,
    hasExistingSave,
    totalPicarats,
    solvedCount,
    totalPuzzles,
    resetGame,
    moveToScene,
    markSceneVisited,
    markCutsceneSeen,
    setFlag,
    collectHintCoin,
    discoverPuzzle,
    unlockHint,
    recordWrongAttempt,
    markPuzzleSolved,
  } = useGameState();

  const [mode, setMode] = useState<ScreenMode>('title');
  const [activeDialogueId, setActiveDialogueId] = useState<string | null>(null);
  const [activePuzzleId, setActivePuzzleId] = useState<string | null>(null);
  const [puzzleIntroId, setPuzzleIntroId] = useState<string | null>(null);

  const [authorMode, setAuthorMode] = useState(false);
  const [trunkOpen, setTrunkOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [inspectMessage, setInspectMessage] = useState<{ title: string; text: string } | null>(null);
  const [coinPop, setCoinPop] = useState<{ id: string; x: number; y: number } | null>(null);
  const [memos, setMemos] = useState<Record<string, string>>({});

  const [bgmMuted, setBgmMuted] = useState(() => soundEngine.getPrefs().bgmMuted);
  const [sfxMuted, setSfxMuted] = useState(() => soundEngine.getPrefs().sfxMuted);

  const currentScene = SCENES[state.currentSceneId] ?? SCENES['elzup-station'];

  // 화면 상태(타이틀 / 탐색 / 수수께끼 풀이)에 따라 상황별 BGM 자동 크로스페이드 전환
  useEffect(() => {
    soundEngine.playBgm(mode);
  }, [mode]);

  // 장소 최초 방문 시 도입 대화 자동 재생
  useEffect(() => {
    if (mode !== 'explore') return;
    if (activeDialogueId || puzzleIntroId) return;
    if (
      currentScene.introDialogueId &&
      !state.visitedScenes.includes(currentScene.id)
    ) {
      markSceneVisited(currentScene.id);
      setActiveDialogueId(currentScene.introDialogueId);
    }
  }, [mode, currentScene.id, state.visitedScenes, activeDialogueId, puzzleIntroId, markSceneVisited]);

  const toggleBgm = () => {
    const next = !bgmMuted;
    setBgmMuted(next);
    soundEngine.setBgmMuted(next);
  };

  const toggleSfx = () => {
    const next = !sfxMuted;
    setSfxMuted(next);
    soundEngine.setSfxMuted(next);
    if (!next) {
      soundEngine.playPuzzleTap(2);
    }
  };

  const launchPuzzleWithCutin = (puzzleId: string) => {
    if (!PUZZLES[puzzleId]) return;
    discoverPuzzle(puzzleId);
    soundEngine.playPuzzleAppear();
    setPuzzleIntroId(puzzleId);
  };

  const enterPuzzleNow = (puzzleId: string) => {
    soundEngine.playPuzzleTap(3);
    setPuzzleIntroId(null);
    setActivePuzzleId(puzzleId);
    setMode('puzzle');
  };

  const handleStartNew = () => {
    resetGame();
    setInspectMessage(null);
    setActiveDialogueId(null);
    setMode('explore');
  };

  const handleContinue = () => {
    setInspectMessage(null);
    setMode('explore');
  };

  const handleQuickPuzzleDemo = () => {
    discoverPuzzle('puzzle-001');
    setActivePuzzleId('puzzle-001');
    setMode('puzzle');
  };

  const handleHotspotClick = (hotspot: Hotspot, clickPercent: { x: number; y: number }) => {
    setInspectMessage(null);

    if (hotspot.kind === 'hint_coin') {
      const got = collectHintCoin(hotspot.id);
      if (got) {
        soundEngine.playCoinFound();
        setCoinPop({ id: `${hotspot.id}-${Date.now()}`, x: clickPercent.x, y: clickPercent.y });
        window.setTimeout(() => setCoinPop(null), 1350);
      }
      return;
    }

    if (hotspot.kind === 'move' && hotspot.targetSceneId) {
      const targetScene = SCENES[hotspot.targetSceneId];
      const reqFlag = hotspot.unlockFlag ?? targetScene?.unlockFlag;
      if (reqFlag && !state.flags.includes(reqFlag) && !authorMode) {
        soundEngine.playWrong();
        setInspectMessage({
          title: `${hotspot.label} — 길이 막혀 있습니다`,
          text: hotspot.lockMessage ?? targetScene?.lockMessage ?? '선행 수수께끼를 해결해야 이동할 수 있습니다.',
        });
        return;
      }
      soundEngine.playDiscover();
      moveToScene(hotspot.targetSceneId);
      return;
    }

    if (hotspot.unlockFlag && !state.flags.includes(hotspot.unlockFlag) && !authorMode) {
      soundEngine.playWrong();
      setInspectMessage({
        title: `${hotspot.label} — 아직 진행할 수 없습니다`,
        text: hotspot.lockMessage ?? '먼저 앞선 사건의 수수께끼를 해결해 주세요.',
      });
      return;
    }

    // 퍼즐 연동 여부 확인
    const isSolved = hotspot.puzzleId ? state.puzzles[hotspot.puzzleId]?.solved : false;
    const chosenDialogueId =
      isSolved && hotspot.solvedDialogueId ? hotspot.solvedDialogueId : hotspot.dialogueId;

    if (chosenDialogueId && DIALOGUES[chosenDialogueId]) {
      soundEngine.playDiscover();
      setActiveDialogueId(chosenDialogueId);
      return;
    }

    if (hotspot.kind === 'puzzle' && hotspot.puzzleId) {
      launchPuzzleWithCutin(hotspot.puzzleId);
      return;
    }

    if (hotspot.inspectText) {
      soundEngine.playDiscover();
      setInspectMessage({ title: hotspot.label, text: hotspot.inspectText });
    }
  };

  const handleDialogueFinish = (lastLine: DialogueLine) => {
    setActiveDialogueId(null);
    if (lastLine.moveToSceneId) {
      moveToScene(lastLine.moveToSceneId);
    }
    if (lastLine.triggerPuzzleId) {
      launchPuzzleWithCutin(lastLine.triggerPuzzleId);
    }
  };

  const handleExitPuzzle = (solvedNow: boolean) => {
    const puzzle = activePuzzleId ? PUZZLES[activePuzzleId] : null;
    setActivePuzzleId(null);
    setMode('explore');
    if (solvedNow && puzzle?.solvedDialogueId && DIALOGUES[puzzle.solvedDialogueId]) {
      setActiveDialogueId(puzzle.solvedDialogueId);
    }
  };

  const handleSaveMemo = (puzzleId: string, dataUrl: string) => {
    setMemos((prev) => ({ ...prev, [puzzleId]: dataUrl }));
  };

  const activePuzzle = activePuzzleId ? PUZZLES[activePuzzleId] : null;
  const introPuzzle = puzzleIntroId ? PUZZLES[puzzleIntroId] : null;
  const activeDialogue = activeDialogueId ? DIALOGUES[activeDialogueId] : null;
  const cutscene = activeDialogue && !state.seenCutscenes.includes(activeDialogue.id)
    ? CUTSCENES[activeDialogue.id]
    : undefined;

  return (
    <main className="app-shell">
      {/* 글로벌 오디오(BGM / 효과음) 컨트롤 바 */}
      <div
        style={{
          position: 'fixed',
          ...(mode === 'puzzle'
            ? { left: '50%', bottom: 10, transform: 'translateX(-50%)' }
            : { right: 16, bottom: 14 }),
          zIndex: 90,
          display: cutscene ? 'none' : 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <button
          className={`btn-wood ${!bgmMuted ? 'active' : ''}`}
          style={{ padding: '7px 13px', fontSize: '0.94rem' }}
          onClick={toggleBgm}
          title="배경음악 켜기/끄기"
        >
          <Music size={15} />
          {bgmMuted ? 'BGM 꺼짐' : 'BGM 켜짐'}
        </button>
        <button
          className={`btn-wood ${!sfxMuted ? 'active' : ''}`}
          style={{ padding: '7px 13px', fontSize: '0.94rem' }}
          onClick={toggleSfx}
          title="효과음 & 대사 사운드 켜기/끄기"
        >
          {sfxMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          {sfxMuted ? '효과음 꺼짐' : '효과음 켜짐'}
        </button>
      </div>

      {/* 타이틀 & 탐색 화면: 16:9 와이드스크린 프레임 */}
      {mode !== 'puzzle' && (
        <div className="stage-16-9">
          {mode === 'title' && (
            <TitleScreen
              hasExistingSave={hasExistingSave}
              totalPicarats={totalPicarats}
              solvedCount={solvedCount}
              totalPuzzles={totalPuzzles}
              onStartNew={handleStartNew}
              onContinue={handleContinue}
              onQuickPuzzleDemo={handleQuickPuzzleDemo}
            />
          )}

          {mode === 'explore' && (
            <>
              <ExplorationView
                scene={currentScene}
                gameState={state}
                totalPicarats={totalPicarats}
                authorMode={authorMode}
                onToggleAuthorMode={() => setAuthorMode((v) => !v)}
                onHotspotClick={handleHotspotClick}
                onOpenTrunk={() => {
                  soundEngine.playPuzzleTap(1);
                  setTrunkOpen(true);
                }}
                onOpenMap={() => {
                  soundEngine.playPuzzleTap(1);
                  setMapOpen(true);
                }}
                inspectMessage={inspectMessage}
                onClearInspect={() => setInspectMessage(null)}
                coinPop={coinPop}
                isDialogueActive={Boolean(activeDialogue)}
              />

              {activeDialogue && cutscene && (
                <Cutscene
                  key={activeDialogue.id}
                  scene={cutscene}
                  onFinish={() => markCutsceneSeen(activeDialogue.id)}
                />
              )}

              {activeDialogue && !cutscene && (
                <DialogueOverlay
                  script={activeDialogue}
                  onFinish={handleDialogueFinish}
                  onLineFlag={setFlag}
                />
              )}
            </>
          )}
        </div>
      )}

      {/* 퀴즈/퍼즐 화면: 반응형 듀얼 스크린 (가로 좌/우, 세로 상/하) */}
      {mode === 'puzzle' && activePuzzle && (
        <PuzzleView
          key={activePuzzle.id}
          puzzle={activePuzzle}
          progress={
            state.puzzles[activePuzzle.id] ?? {
              discovered: true,
              solved: false,
              attempts: 0,
              unlockedHints: 0,
              earnedPicarats: 0,
            }
          }
          hintCoins={state.hintCoins}
          memoDataUrl={memos[activePuzzle.id]}
          onSaveMemo={handleSaveMemo}
          onUnlockHint={unlockHint}
          onWrongAttempt={recordWrongAttempt}
          onSolved={markPuzzleSolved}
          onExit={handleExitPuzzle}
        />
      )}

      {/* 수수께끼 발견! 전환 컷인 */}
      {introPuzzle && (
        <div className="cutin-backdrop" onClick={() => enterPuzzleNow(introPuzzle.id)}>
          <div className="cutin-banner" onClick={(e) => e.stopPropagation()}>
            <Sparkles size={46} color="#ffe08a" style={{ marginBottom: 8 }} />
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.82rem',
                letterSpacing: '0.25em',
                color: 'var(--brass-bright)',
              }}
            >
              A PUZZLE APPEARS!
            </div>
            <h2
              style={{
                margin: '8px 0 8px',
                fontFamily: 'var(--font-serif)',
                fontSize: '2.35rem',
                color: '#fff4d2',
              }}
            >
              수수께끼 발견!
            </h2>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.35rem',
                color: 'var(--parchment)',
                marginBottom: 22,
              }}
            >
              No.{introPuzzle.number} · {introPuzzle.title} ({introPuzzle.maxPicarats} 피카라트)
            </div>
            <button
              className="btn-brass"
              style={{ minWidth: 180 }}
              onClick={() => enterPuzzleNow(introPuzzle.id)}
            >
              수수께끼 도전하기
            </button>
          </div>
        </div>
      )}

      {/* 트렁크 (수첩) 모달 */}
      {trunkOpen && (
        <TrunkModal
          gameState={state}
          totalPicarats={totalPicarats}
          authorMode={authorMode}
          onClose={() => setTrunkOpen(false)}
          onOpenPuzzle={(puzzleId) => launchPuzzleWithCutin(puzzleId)}
          onReturnTitle={() => setMode('title')}
          onResetGame={resetGame}
        />
      )}

      {/* 장소 이동 지도 모달 */}
      {mapOpen && (
        <MapModal
          currentSceneId={currentScene.id}
          foundCoinIds={state.foundCoinIds}
          flags={state.flags}
          authorMode={authorMode}
          isEndingClear={state.flags.includes('ending_clear')}
          onSelectScene={(sceneId) => {
            soundEngine.playDiscover();
            setInspectMessage(null);
            moveToScene(sceneId);
          }}
          onClose={() => setMapOpen(false)}
        />
      )}
    </main>
  );
};

export default App;
