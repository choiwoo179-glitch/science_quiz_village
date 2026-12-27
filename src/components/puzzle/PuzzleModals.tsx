import React from 'react';
import { HelpCircle, Lightbulb, Lock, Sparkles, XCircle } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { Puzzle, PuzzleProgress } from '../../types/game';
import { renderRichText } from './richText';

export const HintModal: React.FC<{
  puzzle: Puzzle;
  progress: PuzzleProgress;
  hintCoins: number;
  onUnlockHint: (puzzleId: string) => boolean;
  onClose: () => void;
}> = ({ puzzle, progress, hintCoins, onUnlockHint, onClose }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div className="modal-card parchment-surface" style={{ maxWidth: 680 }} onClick={(e) => e.stopPropagation()}>
      <div
        style={{
          padding: '16px 20px',
          background: 'linear-gradient(180deg, #3c2617 0%, #24160e 100%)',
          color: 'var(--parchment-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '2px solid var(--brass)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.22rem' }}>
          <Lightbulb size={20} color="#ffe08a" />
          수수께끼 힌트 노트
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '1.05rem', color: '#ffe08a' }}>🪙 보유 코인: {hintCoins}개</span>
          <button className="btn-wood" style={{ padding: '6px 12px' }} onClick={onClose}>
            닫기
          </button>
        </div>
      </div>

      <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
        {puzzle.hints.map((hintText, idx) => {
          const isUnlocked = idx < progress.unlockedHints;
          const isNext = idx === progress.unlockedHints;
          return (
            <div
              key={idx}
              style={{
                padding: 16,
                borderRadius: 10,
                border: isUnlocked ? '1.5px solid var(--brass-dark)' : '1.5px dashed rgba(122,88,31,0.45)',
                background: isUnlocked ? 'rgba(255,250,236,0.85)' : 'rgba(62,42,26,0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: isUnlocked ? 8 : 0 }}>
                <strong style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink-dark)', fontSize: '1.14rem' }}>
                  힌트 {idx + 1} {idx === 2 ? '(결정적 힌트)' : ''}
                </strong>
                {!isUnlocked && (
                  <button
                    className="btn-brass"
                    style={{ padding: '7px 14px', fontSize: '0.96rem' }}
                    disabled={!isNext || hintCoins <= 0}
                    onClick={() => {
                      if (onUnlockHint(puzzle.id)) {
                        soundEngine.playHintUnlock();
                      }
                    }}
                  >
                    <Lock size={14} />
                    {isNext ? (hintCoins > 0 ? '코인 1개로 열기' : '코인 부족') : '이전 힌트 먼저 열기'}
                  </button>
                )}
              </div>
              {isUnlocked && (
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.16rem', lineHeight: 1.65, color: 'var(--ink-body)' }}>
                  {renderRichText(hintText)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

export const PuzzleResultModal: React.FC<{
  mode: 'wrong' | 'solved';
  puzzle: Puzzle;
  currentPicarats: number;
  earnedNow: number;
  onRetry: () => void;
  onOpenHints: () => void;
  onExitSolved: () => void;
}> = ({ mode, puzzle, currentPicarats, earnedNow, onRetry, onOpenHints, onExitSolved }) => {
  if (mode === 'wrong') {
    return (
      <div className="cutin-backdrop" onClick={onRetry}>
        <div className="cutin-banner shake" onClick={(e) => e.stopPropagation()}>
          <XCircle size={54} color="#e5635c" style={{ marginBottom: 10 }} />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.2em', color: '#f2a49f' }}>
            TOO BAD...
          </div>
          <h2 style={{ margin: '6px 0 12px', fontFamily: 'var(--font-serif)', fontSize: '2.05rem', color: 'var(--parchment-light)' }}>
            아쉽군요, 조금 더 생각해 볼까요?
          </h2>
          <p style={{ margin: '0 0 22px', color: 'var(--parchment)', fontSize: '1.16rem', lineHeight: 1.6 }}>
            획득 가능한 피카라트가 <strong>{currentPicarats} P</strong>로 조정되었습니다.
            <br />
            메모장에 단서를 정리하거나 힌트를 참고해 다시 도전해 보세요!
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
            <button className="btn-wood" onClick={onOpenHints}>
              <HelpCircle size={15} />
              힌트 보기
            </button>
            <button className="btn-brass" onClick={onRetry}>
              다시 도전하기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cutin-backdrop">
      <div className="cutin-banner">
        <Sparkles size={52} color="#ffe08a" style={{ marginBottom: 8 }} />
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.24em', color: 'var(--brass-bright)' }}>
          PUZZLE SOLVED!
        </div>
        <h2 style={{ margin: '6px 0 10px', fontFamily: 'var(--font-serif)', fontSize: '2.3rem', color: '#fff4d2' }}>
          수수께끼 해명!
        </h2>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 18px',
            borderRadius: 999,
            background: 'rgba(231, 198, 120, 0.2)',
            border: '1px solid var(--brass-bright)',
            color: '#ffe596',
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: '1.15rem',
            marginBottom: 18,
          }}
        >
          <Sparkles size={17} />
          {earnedNow} 피카라트 획득!
        </div>

        <div className="parchment-surface" style={{ padding: '16px 22px', borderRadius: 12, textAlign: 'left', marginBottom: 22 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.24rem', color: 'var(--crimson)', marginBottom: 8 }}>
            {puzzle.solutionTitle}
          </div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.12rem', lineHeight: 1.65, color: 'var(--ink-body)' }}>
            {renderRichText(puzzle.solutionExplanation)}
          </div>
        </div>

        <button className="btn-brass" onClick={onExitSolved} style={{ minWidth: 190 }}>
          이야기로 돌아가기
        </button>
      </div>
    </div>
  );
};
