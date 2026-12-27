import React, { useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Undo2 } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { SlidingPieceDef } from '../../types/game';

export interface SlidingBoardConfig {
  cols: number;
  rows: number;
  exitRow: number;
  orbLabel: string;
  minMoves: number;
  pieces: SlidingPieceDef[];
}

interface SlidingMarbleBoardProps {
  config: SlidingBoardConfig;
  positions: Record<string, number>;
  onChangePositions: (nextPos: Record<string, number>, escaped: boolean) => void;
}

const WOOD_PALETTE = [
  '#8c5a32',
  '#5e7562',
  '#4e657a',
  '#8a4d46',
  '#785978',
  '#7d6b3c',
  '#4c706e',
  '#7a4c32',
  '#5a5f75',
  '#6e573b',
];

export function createInitialSlidingPositions(pieces: SlidingPieceDef[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const p of pieces) {
    map[p.id] = p.dir === 'h' ? p.x : p.y;
  }
  return map;
}

export function isSlidingSolved(config: SlidingBoardConfig, positions: Record<string, number>): boolean {
  const target = config.pieces.find((p) => p.target);
  if (!target) return false;
  const x = positions[target.id] ?? target.x;
  return x + target.len === config.cols;
}

/**
 * 레이튼 교수 시그니처 '구슬 꺼내기' 슬라이딩 블록 탈출 퍼즐
 * - 가로 블록은 좌/우(↔), 세로 블록은 상/하(↕) 레일 홈을 따라 이동
 * - 마우스/터치 드래그, 빈 칸 클릭 이동, 선택 후 화살표 버튼 이동을 모두 지원
 */
export const SlidingMarbleBoard: React.FC<SlidingMarbleBoardProps> = ({
  config,
  positions,
  onChangePositions,
}) => {
  const [selectedId, setSelectedId] = useState<string>(() => config.pieces[0]?.id ?? 'ORB');
  const [moveHistory, setMoveHistory] = useState<Record<string, number>[]>([]);
  const dragRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    startBase: number;
    startPositions: Record<string, number>;
  } | null>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  const escaped = isSlidingSolved(config, positions);

  // 현재 점유 격자 계산
  const occupancy = useMemo(() => {
    const grid: (string | null)[][] = Array.from({ length: config.rows }, () =>
      Array(config.cols).fill(null)
    );
    for (const p of config.pieces) {
      const base = positions[p.id] ?? (p.dir === 'h' ? p.x : p.y);
      for (let k = 0; k < p.len; k++) {
        const cx = p.dir === 'h' ? base + k : p.x;
        const cy = p.dir === 'v' ? base + k : p.y;
        if (cy >= 0 && cy < config.rows && cx >= 0 && cx < config.cols) {
          grid[cy][cx] = p.id;
        }
      }
    }
    return grid;
  }, [config, positions]);

  // 특정 블록의 이동 가능한 최소·최대 좌표 범위 계산
  const getMoveBounds = (p: SlidingPieceDef): { min: number; max: number } => {
    const cur = positions[p.id] ?? (p.dir === 'h' ? p.x : p.y);
    let min = cur;
    while (min > 0) {
      const check = min - 1;
      const cell = p.dir === 'h' ? occupancy[p.y][check] : occupancy[check][p.x];
      if (cell !== null) break;
      min--;
    }
    const limit = (p.dir === 'h' ? config.cols : config.rows) - p.len;
    let max = cur;
    while (max < limit) {
      const check = max + p.len;
      const cell = p.dir === 'h' ? occupancy[p.y][check] : occupancy[check][p.x];
      if (cell !== null) break;
      max++;
    }
    return { min, max };
  };

  const commitMove = (pieceId: string, newBase: number, recordMove = true) => {
    const piece = config.pieces.find((p) => p.id === pieceId);
    if (!piece) return;
    const cur = positions[pieceId] ?? (piece.dir === 'h' ? piece.x : piece.y);
    const { min, max } = getMoveBounds(piece);
    const clamped = Math.max(min, Math.min(max, newBase));
    if (clamped === cur) return;

    const next = { ...positions, [pieceId]: clamped };
    const solved = isSlidingSolved(config, next);
    soundEngine.playPuzzleTap(solved ? 5 : 2);
    if (recordMove) setMoveHistory((h) => [...h, positions]);
    onChangePositions(next, solved);
  };

  const nudgeSelected = (delta: number) => {
    const piece = config.pieces.find((p) => p.id === selectedId);
    if (!piece) return;
    const cur = positions[piece.id] ?? (piece.dir === 'h' ? piece.x : piece.y);
    commitMove(piece.id, cur + delta);
  };

  const handleUndo = () => {
    if (moveHistory.length === 0) return;
    soundEngine.playPuzzleTap(0);
    const prev = moveHistory[moveHistory.length - 1];
    setMoveHistory((h) => h.slice(0, -1));
    onChangePositions(prev, isSlidingSolved(config, prev));
  };

  const handleEmptyCellClick = (r: number, c: number) => {
    const piece = config.pieces.find((p) => p.id === selectedId);
    if (!piece) return;
    const cur = positions[piece.id] ?? (piece.dir === 'h' ? piece.x : piece.y);
    if (piece.dir === 'h' && r === piece.y) {
      const targetBase = c < cur ? c : c - piece.len + 1;
      commitMove(piece.id, targetBase);
    } else if (piece.dir === 'v' && c === piece.x) {
      const targetBase = r < cur ? r : r - piece.len + 1;
      commitMove(piece.id, targetBase);
    }
  };

  const handlePointerDown = (e: React.PointerEvent, p: SlidingPieceDef) => {
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setSelectedId(p.id);
    const cur = positions[p.id] ?? (p.dir === 'h' ? p.x : p.y);
    dragRef.current = {
      id: p.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startBase: cur,
      startPositions: positions,
    };
  };

  const handlePointerMove = (e: React.PointerEvent, p: SlidingPieceDef) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== p.id || !gridContainerRef.current) return;
    const rect = gridContainerRef.current.getBoundingClientRect();
    const cellPx = rect.width / config.cols;
    const deltaPx = p.dir === 'h' ? e.clientX - drag.startClientX : e.clientY - drag.startClientY;
    const stepDelta = Math.round(deltaPx / cellPx);
    commitMove(p.id, drag.startBase + stepDelta, false);
  };

  const handlePointerUp = () => {
    const drag = dragRef.current;
    // 한 번 드래그로 여러 칸을 지나도 한 수로 기록합니다.
    if (drag && positions[drag.id] !== drag.startBase) {
      setMoveHistory((h) => [...h, drag.startPositions]);
    }
    dragRef.current = null;
  };

  const selectedPiece = config.pieces.find((p) => p.id === selectedId) ?? config.pieces[0];
  const selectedBounds = selectedPiece ? getMoveBounds(selectedPiece) : { min: 0, max: 0 };
  const selectedCur = selectedPiece
    ? positions[selectedPiece.id] ?? (selectedPiece.dir === 'h' ? selectedPiece.x : selectedPiece.y)
    : 0;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
      {/* 상단 상태 안내 */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.96rem',
            fontWeight: 700,
            color: escaped ? '#2d6a5c' : 'var(--ink-body)',
          }}
        >
          {escaped
            ? `✨ ${config.orbLabel} 출구 도달! [해답 제출!]을 누르세요!`
            : `블록을 드래그하거나 선택 후 이동해 ${config.orbLabel}을 오른쪽 출구로 꺼내세요!`}
        </span>
        <span
          style={{
            padding: '2px 10px',
            borderRadius: 999,
            background: 'rgba(62,42,26,0.14)',
            border: '1px solid rgba(122,88,31,0.4)',
            fontSize: '0.82rem',
            fontWeight: 700,
            color: 'var(--ink-dark)',
            whiteSpace: 'nowrap',
          }}
        >
          이동: {moveHistory.length}회 (최소 {config.minMoves}수)
        </span>
      </div>

      {/* 마호가니 & 브라스 퍼즐 상자 본체 */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: config.cols === 6 ? 336 : 312,
          padding: 10,
          paddingRight: 28,
          borderRadius: 14,
          background: 'linear-gradient(180deg, #4f3320 0%, #2d1b10 100%)',
          border: '3px solid var(--brass)',
          boxShadow: 'inset 0 0 22px rgba(0,0,0,0.55), 0 8px 20px rgba(0,0,0,0.3)',
        }}
      >
        {/* 오른쪽 출구 게이트 표시 */}
        <div
          style={{
            position: 'absolute',
            right: 2,
            top: `calc(10px + ${(config.exitRow / config.rows) * 100}% * (100% - 20px) / 100%)`,
            // 간단한 비율 계산 대신 내부 그리드 오버레이로 정렬
            display: 'none',
          }}
        />

        {/* 내부 격자판 */}
        <div
          ref={gridContainerRef}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: `${config.cols} / ${config.rows}`,
            borderRadius: 8,
            background: '#1e130c',
            border: '2px solid #7a581f',
            touchAction: 'none',
          }}
        >
          {/* 오른쪽 벽 출구 홈 (정확히 exitRow 높이에 정렬!) */}
          <div
            style={{
              position: 'absolute',
              left: '100%',
              top: `${(config.exitRow / config.rows) * 100}%`,
              height: `${(1 / config.rows) * 100}%`,
              width: 24,
              background: escaped
                ? 'linear-gradient(90deg, #42b89a 0%, #ffe08a 100%)'
                : 'linear-gradient(90deg, #c29540 0%, #6e4e18 100%)',
              borderRadius: '0 8px 8px 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1f1207',
              fontSize: '0.74rem',
              fontWeight: 900,
              writingMode: 'vertical-rl',
              boxShadow: escaped ? '0 0 14px #ffe08a' : 'none',
            }}
          >
            출구▶
          </div>

          {/* 배경 홈 격자 셀 (빈 칸 클릭으로 선택 블록 이동 가능) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              gridTemplateColumns: `repeat(${config.cols}, 1fr)`,
              gridTemplateRows: `repeat(${config.rows}, 1fr)`,
            }}
          >
            {Array.from({ length: config.rows }).map((_, r) =>
              Array.from({ length: config.cols }).map((__, c) => {
                const isExitLine = r === config.exitRow;
                return (
                  <div
                    key={`${r}-${c}`}
                    onClick={() => handleEmptyCellClick(r, c)}
                    style={{
                      border: '1px solid rgba(231, 198, 120, 0.14)',
                      background: isExitLine ? 'rgba(231, 198, 120, 0.08)' : 'transparent',
                      cursor: 'pointer',
                    }}
                  />
                );
              })
            )}
          </div>

          {/* 슬라이딩 블록 & 황금 구슬 캐리지 */}
          {config.pieces.map((p, idx) => {
            const base = positions[p.id] ?? (p.dir === 'h' ? p.x : p.y);
            const leftPct = ((p.dir === 'h' ? base : p.x) / config.cols) * 100;
            const topPct = ((p.dir === 'v' ? base : p.y) / config.rows) * 100;
            const widthPct = ((p.dir === 'h' ? p.len : 1) / config.cols) * 100;
            const heightPct = ((p.dir === 'v' ? p.len : 1) / config.rows) * 100;
            const isSel = selectedId === p.id;
            const bgColor = p.color ?? WOOD_PALETTE[idx % WOOD_PALETTE.length];

            return (
              <div
                key={p.id}
                role="button"
                aria-label={p.target ? `${config.orbLabel} (구슬)` : `${p.id} 블록`}
                data-piece-id={p.id}
                onPointerDown={(e) => handlePointerDown(e, p)}
                onPointerMove={(e) => handlePointerMove(e, p)}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{
                  position: 'absolute',
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: `${widthPct}%`,
                  height: `${heightPct}%`,
                  padding: 3,
                  transition: 'left 0.16s ease, top 0.16s ease',
                  cursor: p.dir === 'h' ? 'ew-resize' : 'ns-resize',
                  zIndex: isSel ? 5 : 2,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: p.target ? 14 : 8,
                    border: isSel
                      ? '2.5px solid #fff3b0'
                      : p.target
                      ? '2.5px solid #f7d688'
                      : '2px solid #1f1207',
                    background: p.target
                      ? 'linear-gradient(135deg, #f5cf6b 0%, #c48824 60%, #8f5c11 100%)'
                      : `linear-gradient(180deg, ${bgColor} 0%, #2b1d14 135%)`,
                    boxShadow: isSel
                      ? '0 0 14px rgba(255, 224, 138, 0.7), inset 0 1px 0 rgba(255,255,255,0.45)'
                      : '0 3px 8px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    color: p.target ? '#1f1207' : '#faf3e0',
                    fontWeight: 800,
                    fontSize: p.target ? '0.9rem' : '0.84rem',
                    userSelect: 'none',
                  }}
                >
                  {p.target ? (
                    <>
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          background: 'radial-gradient(circle at 35% 30%, #fffdf2 0%, #ffd559 55%, #b87612 100%)',
                          border: '2px solid #5c3a0d',
                          boxShadow: '0 0 8px rgba(255, 232, 130, 0.85)',
                          display: 'inline-block',
                          flexShrink: 0,
                        }}
                      />
                      <span>구슬 →</span>
                    </>
                  ) : (
                    <span>
                      {p.id} {p.dir === 'h' ? '↔' : '↕'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 선택된 블록 정밀 이동 컨트롤 + 한 수 되돌리기 */}
      {selectedPiece && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink-dark)' }}>
            선택됨: <strong>{selectedPiece.target ? '황금 구슬' : `${selectedPiece.id} 블록`}</strong>
          </span>

          {selectedPiece.dir === 'h' ? (
            <>
              <button
                className="btn-wood"
                style={{ padding: '6px 12px', fontSize: '0.9rem' }}
                disabled={selectedCur <= selectedBounds.min}
                onClick={() => nudgeSelected(-1)}
              >
                <ArrowLeft size={15} /> 왼쪽
              </button>
              <button
                className="btn-wood"
                style={{ padding: '6px 12px', fontSize: '0.9rem' }}
                disabled={selectedCur >= selectedBounds.max}
                onClick={() => nudgeSelected(1)}
              >
                오른쪽 <ArrowRight size={15} />
              </button>
            </>
          ) : (
            <>
              <button
                className="btn-wood"
                style={{ padding: '6px 12px', fontSize: '0.9rem' }}
                disabled={selectedCur <= selectedBounds.min}
                onClick={() => nudgeSelected(-1)}
              >
                <ArrowUp size={15} /> 위로
              </button>
              <button
                className="btn-wood"
                style={{ padding: '6px 12px', fontSize: '0.9rem' }}
                disabled={selectedCur >= selectedBounds.max}
                onClick={() => nudgeSelected(1)}
              >
                아래로 <ArrowDown size={15} />
              </button>
            </>
          )}

          <button
            className="btn-wood"
            style={{ padding: '6px 11px', fontSize: '0.86rem' }}
            disabled={moveHistory.length === 0}
            onClick={handleUndo}
          >
            <Undo2 size={14} /> 한 수 되돌리기
          </button>
        </div>
      )}
    </div>
  );
};
