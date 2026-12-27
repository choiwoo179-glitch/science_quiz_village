import React, { useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Coins,
  HelpCircle,
  Home,
  Lock,
  RotateCcw,
  ScrollText,
  Sparkles,
  X,
} from 'lucide-react';
import { CLUE_ITEMS } from '../data/clues';
import { PUZZLE_LIST } from '../data/puzzles';
import { GameSaveState } from '../types/game';
import { TrunkAuthoringGuide } from './TrunkAuthoringGuide';

interface TrunkModalProps {
  gameState: GameSaveState;
  totalPicarats: number;
  authorMode: boolean;
  onClose: () => void;
  onOpenPuzzle: (puzzleId: string) => void;
  onReturnTitle: () => void;
  onResetGame: () => void;
}

type TrunkTab = 'puzzles' | 'clues' | 'journal' | 'authoring';
type PuzzleFilter = 'all' | 'layton' | 'science' | 'unsolved';

export const TrunkModal: React.FC<TrunkModalProps> = ({
  gameState,
  totalPicarats,
  authorMode,
  onClose,
  onOpenPuzzle,
  onReturnTitle,
  onResetGame,
}) => {
  const [tab, setTab] = useState<TrunkTab>('puzzles');
  const [filter, setFilter] = useState<PuzzleFilter>('all');

  const typeLabel: Record<string, string> = {
    input: '숫자입력',
    choice: '객관식',
    arrange: '순서배치',
    spot: '도면클릭',
    switch: '스위치/조작',
    transfer: '저울/옮기기',
    dial: '다이얼/각도',
  };

  const filteredPuzzles = PUZZLE_LIST.filter((p) => {
    if (filter === 'layton') return p.category === 'layton';
    if (filter === 'science') return p.category === 'science';
    if (filter === 'unsolved') return !gameState.puzzles[p.id]?.solved;
    return true;
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card parchment-surface" onClick={(e) => e.stopPropagation()}>
        {/* 헤더 */}
        <div
          style={{
            padding: '14px 20px',
            background: 'linear-gradient(180deg, #3c2617 0%, #24160e 100%)',
            borderBottom: '2px solid var(--brass)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            color: 'var(--parchment-light)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Briefcase size={20} color="#e7c678" />
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.32rem' }}>
              여행자의 트렁크
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '1.05rem', color: '#ffe08a' }}>
              <Coins size={16} style={{ verticalAlign: -2, marginRight: 4 }} />
              {gameState.hintCoins}
            </span>
            <span style={{ fontSize: '1.05rem', color: '#7fe0c3' }}>
              <Sparkles size={16} style={{ verticalAlign: -2, marginRight: 4 }} />
              {totalPicarats} P
            </span>
            <button className="btn-wood" style={{ padding: '5px 10px' }} onClick={onClose}>
              <X size={15} />
            </button>
          </div>
        </div>

        {/* 탭 바 */}
        <div
          style={{
            display: 'flex',
            gap: 6,
            padding: '10px 18px 0',
            background: 'rgba(122, 88, 31, 0.12)',
            borderBottom: '1.5px solid rgba(122, 88, 31, 0.35)',
          }}
        >
          <button
            className={`btn-wood ${tab === 'puzzles' ? 'active' : ''}`}
            style={{ borderRadius: '8px 8px 0 0', borderBottom: 'none' }}
            onClick={() => setTab('puzzles')}
          >
            <BookOpen size={14} /> 수수께끼 사전 (42)
          </button>
          <button
            className={`btn-wood ${tab === 'clues' ? 'active' : ''}`}
            style={{ borderRadius: '8px 8px 0 0', borderBottom: 'none' }}
            onClick={() => setTab('clues')}
          >
            🔎 단서 · 도구 ({CLUE_ITEMS.filter((c) => !c.requiredFlag || gameState.flags.includes(c.requiredFlag)).length}/12)
          </button>
          <button
            className={`btn-wood ${tab === 'journal' ? 'active' : ''}`}
            style={{ borderRadius: '8px 8px 0 0', borderBottom: 'none' }}
            onClick={() => setTab('journal')}
          >
            <ScrollText size={14} /> 스토리 기록
          </button>
          <button
            className={`btn-wood ${tab === 'authoring' ? 'active' : ''}`}
            style={{ borderRadius: '8px 8px 0 0', borderBottom: 'none' }}
            onClick={() => setTab('authoring')}
          >
            <Code2 size={14} /> 창작자 가이드
          </button>
        </div>

        {/* 탭 본문 */}
        <div style={{ padding: 18, overflowY: 'auto', flex: 1 }}>
          {tab === 'puzzles' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ fontSize: '0.98rem', color: 'var(--ink-muted)' }}>
                  {authorMode
                    ? '제작자 모드 ON · 42문항 전체 즉시 도전 가능'
                    : '탐색 중 발견한 수수께끼를 다시 풀어볼 수 있습니다. (미발견 수수께끼는 스토리 진행 시 개방)'}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {(
                    [
                      { id: 'all', label: '전체 (42)' },
                      { id: 'layton', label: '🧩 추리 (28)' },
                      { id: 'science', label: '🔬 과학 (14)' },
                      { id: 'unsolved', label: '미해결만' },
                    ] as { id: PuzzleFilter; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      className={`btn-wood ${filter === f.id ? 'active' : ''}`}
                      style={{ padding: '5px 11px', fontSize: '0.88rem' }}
                      onClick={() => setFilter(f.id)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredPuzzles.map((p) => {
                const prog = gameState.puzzles[p.id];
                const canOpen = Boolean(prog?.discovered || prog?.solved || authorMode);
                return (
                  <div
                    key={p.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: '13px 16px',
                      borderRadius: 10,
                      border: canOpen
                        ? '1.5px solid rgba(122, 88, 31, 0.45)'
                        : '1.5px dashed rgba(122, 88, 31, 0.35)',
                      background: canOpen ? 'rgba(255, 250, 236, 0.78)' : 'rgba(62, 42, 26, 0.08)',
                      opacity: canOpen ? 1 : 0.7,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span
                          style={{
                            padding: '3px 10px',
                            borderRadius: 999,
                            background: p.category === 'science' ? '#2d6a5c' : '#3e291a',
                            color: '#faf3e0',
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.88rem',
                            fontWeight: 700,
                          }}
                        >
                          {p.category === 'science' ? '🔬' : '🧩'} No.{p.number}
                        </span>
                        <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.16rem' }}>
                          {canOpen ? p.title : '??? (미발견 수수께끼)'}
                        </strong>
                        <span
                          style={{
                            fontSize: '0.86rem',
                            padding: '2px 8px',
                            borderRadius: 6,
                            background: 'rgba(122,88,31,0.16)',
                            color: 'var(--ink-body)',
                          }}
                        >
                          {typeLabel[p.type]}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.94rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                        {p.chapterLabel} · {p.locationName} · 최대 {p.maxPicarats} P
                        {p.scienceTopic ? ` · [${p.scienceTopic}]` : ''}
                        {prog?.solved ? ` · ✓ 해명 완료 (${prog.earnedPicarats} P)` : ''}
                      </div>
                    </div>

                    <button
                      className={prog?.solved || !canOpen ? 'btn-wood' : 'btn-brass'}
                      style={{ flexShrink: 0 }}
                      disabled={!canOpen}
                      onClick={() => {
                        if (!canOpen) return;
                        onClose();
                        onOpenPuzzle(p.id);
                      }}
                    >
                      {!canOpen ? (
                        <>
                          <Lock size={14} /> 미발견
                        </>
                      ) : prog?.solved ? (
                        <>
                          <CheckCircle2 size={14} /> 다시 풀기
                        </>
                      ) : (
                        <>
                          <HelpCircle size={14} /> 도전하기
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'clues' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 10 }}>
              {CLUE_ITEMS.map((item) => {
                const unlocked = !item.requiredFlag || gameState.flags.includes(item.requiredFlag);
                return (
                  <div
                    key={item.id}
                    style={{
                      padding: '13px 15px',
                      borderRadius: 10,
                      border: unlocked ? '1.5px solid var(--brass-dark)' : '1.5px dashed rgba(122,88,31,0.45)',
                      background: unlocked ? 'rgba(255, 250, 236, 0.88)' : 'rgba(62,42,26,0.08)',
                      opacity: unlocked ? 1 : 0.72,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: '1.35rem' }}>{unlocked ? item.icon : '🔒'}</span>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.08rem', color: 'var(--ink-dark)' }}>
                        {unlocked ? item.title : '미발견 단서 / 부품'}
                      </strong>
                      <span
                        style={{
                          marginLeft: 'auto',
                          fontSize: '0.78rem',
                          padding: '2px 7px',
                          borderRadius: 999,
                          background: item.category === 'tool' ? '#2d6a5c' : '#7a581f',
                          color: '#faf3e0',
                        }}
                      >
                        {item.category === 'tool' ? '정화 부품' : '사건 단서'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.94rem', lineHeight: 1.55, color: 'var(--ink-body)' }}>
                      {unlocked
                        ? item.description
                        : '마을을 탐색하고 주민들의 수수께끼를 해결하면 획득할 수 있습니다.'}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'journal' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {gameState.journal.map((entry) => (
                <div
                  key={entry.id}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 10,
                    borderLeft: '4px solid var(--brass-dark)',
                    background: 'rgba(255, 250, 236, 0.78)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 4,
                    }}
                  >
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.16rem' }}>
                      {entry.title}
                    </strong>
                    <span style={{ fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                      {entry.timestamp}
                    </span>
                  </div>
                  <div style={{ fontSize: '1.08rem', lineHeight: 1.55, color: 'var(--ink-body)' }}>
                    {entry.text}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'authoring' && <TrunkAuthoringGuide />}
        </div>

        {/* 하단 푸터 */}
        <div
          style={{
            padding: '10px 18px',
            background: 'rgba(122, 88, 31, 0.14)',
            borderTop: '1.5px solid rgba(122, 88, 31, 0.35)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <button
            className="btn-wood"
            onClick={() => {
              if (window.confirm('저장된 진행 상황(힌트 코인, 퍼즐 해결 기록)을 초기화할까요?')) {
                onResetGame();
                onClose();
              }
            }}
          >
            <RotateCcw size={14} /> 진행 초기화
          </button>

          <button
            className="btn-wood"
            onClick={() => {
              onClose();
              onReturnTitle();
            }}
          >
            <Home size={14} /> 타이틀 화면으로
          </button>
        </div>
      </div>
    </div>
  );
};
