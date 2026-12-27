import { useCallback, useEffect, useState } from 'react';
import { PUZZLES } from '../data/puzzles';
import { GameSaveState, PuzzleProgress } from '../types/game';

const STORAGE_KEY = 'science_puzzle_village_save_v2';

function createInitialState(): GameSaveState {
  const puzzles: Record<string, PuzzleProgress> = {};
  Object.keys(PUZZLES).forEach((id) => {
    puzzles[id] = {
      discovered: false,
      solved: false,
      attempts: 0,
      unlockedHints: 0,
      earnedPicarats: 0,
    };
  });

  return {
    currentSceneId: 'elzup-station',
    visitedScenes: [],
    seenCutscenes: [],
    hintCoins: 5, // 시작 기본 힌트 코인 (마을 전역 숨겨진 코인 50개 별도)
    foundCoinIds: [],
    flags: [],
    puzzles,
    journal: [
      {
        id: 'entry-start',
        title: '엘즈업 마을에서 온 의뢰 편지',
        text: '촌장 빈센트의 편지를 받고 엘즈업 마을로 향했다. 멈춰 버린 강물과 「XIX. 태양」 타로카드, "숲을 황금빛으로 물들여야 한다"는 쪽지의 비밀을 밝혀내자!',
        timestamp: '프롤로그 시작',
      },
    ],
  };
}

export function useGameState() {
  const [state, setState] = useState<GameSaveState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GameSaveState;
        // 신규 추가된 퍼즐이 있으면 자동 병합
        const mergedPuzzles = { ...createInitialState().puzzles, ...parsed.puzzles };
        return { ...createInitialState(), ...parsed, puzzles: mergedPuzzles };
      }
    } catch {
      // ignore storage errors
    }
    return createInitialState();
  });

  const [hasExistingSave, setHasExistingSave] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setHasExistingSave(true);
    } catch {
      // ignore
    }
  }, [state]);

  const resetGame = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
  }, []);

  const moveToScene = useCallback((sceneId: string) => {
    setState((prev) => ({
      ...prev,
      currentSceneId: sceneId,
    }));
  }, []);

  const markSceneVisited = useCallback((sceneId: string) => {
    setState((prev) => {
      if (prev.visitedScenes.includes(sceneId)) return prev;
      return {
        ...prev,
        visitedScenes: [...prev.visitedScenes, sceneId],
      };
    });
  }, []);

  const markCutsceneSeen = useCallback((dialogueId: string) => {
    setState((prev) => prev.seenCutscenes.includes(dialogueId)
      ? prev
      : { ...prev, seenCutscenes: [...prev.seenCutscenes, dialogueId] });
  }, []);

  const setFlag = useCallback((flag: string) => {
    setState((prev) => {
      if (prev.flags.includes(flag)) return prev;
      return {
        ...prev,
        flags: [...prev.flags, flag],
      };
    });
  }, []);

  const collectHintCoin = useCallback((coinId: string): boolean => {
    let collected = false;
    setState((prev) => {
      if (prev.foundCoinIds.includes(coinId)) return prev;
      collected = true;
      return {
        ...prev,
        hintCoins: prev.hintCoins + 1,
        foundCoinIds: [...prev.foundCoinIds, coinId],
      };
    });
    return collected;
  }, []);

  const discoverPuzzle = useCallback((puzzleId: string) => {
    setState((prev) => {
      const current = prev.puzzles[puzzleId] ?? {
        discovered: false,
        solved: false,
        attempts: 0,
        unlockedHints: 0,
        earnedPicarats: 0,
      };
      if (current.discovered) return prev;
      return {
        ...prev,
        puzzles: {
          ...prev.puzzles,
          [puzzleId]: { ...current, discovered: true },
        },
      };
    });
  }, []);

  const unlockHint = useCallback((puzzleId: string): boolean => {
    let unlocked = false;
    setState((prev) => {
      const current = prev.puzzles[puzzleId];
      if (!current || current.unlockedHints >= 3 || prev.hintCoins <= 0) return prev;
      unlocked = true;
      return {
        ...prev,
        hintCoins: prev.hintCoins - 1,
        puzzles: {
          ...prev.puzzles,
          [puzzleId]: {
            ...current,
            unlockedHints: current.unlockedHints + 1,
          },
        },
      };
    });
    return unlocked;
  }, []);

  const recordWrongAttempt = useCallback((puzzleId: string) => {
    setState((prev) => {
      const current = prev.puzzles[puzzleId];
      if (!current || current.solved) return prev;
      return {
        ...prev,
        puzzles: {
          ...prev.puzzles,
          [puzzleId]: {
            ...current,
            attempts: current.attempts + 1,
          },
        },
      };
    });
  }, []);

  const markPuzzleSolved = useCallback((puzzleId: string, earnedPicarats: number) => {
    const puzzle = PUZZLES[puzzleId];
    setState((prev) => {
      const current = prev.puzzles[puzzleId];
      if (!current) return prev;
      const alreadySolved = current.solved;
      const nextFlags =
        puzzle?.rewardFlag && !prev.flags.includes(puzzle.rewardFlag)
          ? [...prev.flags, puzzle.rewardFlag]
          : prev.flags;

      const nextJournal =
        !alreadySolved && puzzle
          ? [
              {
                id: `solved-${puzzleId}`,
                title: `수수께끼 No.${puzzle.number} 해명: ${puzzle.title}`,
                text: puzzle.solutionTitle,
                timestamp: `${earnedPicarats} 피카라트 획득`,
              },
              ...prev.journal,
            ]
          : prev.journal;

      return {
        ...prev,
        flags: nextFlags,
        journal: nextJournal,
        puzzles: {
          ...prev.puzzles,
          [puzzleId]: {
            ...current,
            discovered: true,
            solved: true,
            earnedPicarats: alreadySolved ? current.earnedPicarats : earnedPicarats,
          },
        },
      };
    });
  }, []);

  const totalPicarats = Object.values(state.puzzles).reduce((sum, p) => sum + p.earnedPicarats, 0);
  const solvedCount = Object.values(state.puzzles).filter((p) => p.solved).length;
  const totalPuzzles = Object.keys(PUZZLES).length;

  return {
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
  };
}
