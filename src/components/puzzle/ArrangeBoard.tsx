import React from 'react';
import { ArrangePuzzle } from '../../types/game';

interface ArrangeBoardProps {
  puzzle: ArrangePuzzle;
  arrangedSlots: (string | null)[];
  onPickItem: (itemId: string) => void;
  onClearSlot: (slotIndex: number) => void;
}

/* =========================================================================
   테마별 미니 오브젝트 그래픽 헬퍼
   ========================================================================= */

/** No.028 찢어진 공기 정화 설계도 — 배관 연결 높이 시각화 SVG */
const BLUEPRINT_PIPES: Record<string, { yL: number; yR: number; tagL: string; tagR: string }> = {
  da: { yL: 32, yR: 14, tagL: '입구', tagR: '상' },
  ga: { yL: 14, yR: 32, tagL: '상', tagR: '중' },
  ra: { yL: 32, yR: 50, tagL: '중', tagR: '하' },
  na: { yL: 50, yR: 32, tagL: '하', tagR: '출구' },
};

const BlueprintPipeSvg: React.FC<{ itemId: string; compact?: boolean }> = ({ itemId, compact = false }) => {
  const cfg = BLUEPRINT_PIPES[itemId];
  if (!cfg) return null;
  return (
    <svg viewBox="0 0 110 64" width="100%" height={compact ? 50 : 58} style={{ display: 'block' }}>
      {/* 청사진 격자 배경 */}
      <rect x="2" y="2" width="106" height="60" rx="5" fill="#1b3a54" stroke="#89b8d9" strokeWidth="1.5" />
      <line x1="2" y1="14" x2="108" y2="14" stroke="rgba(166,212,242,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="2" y1="32" x2="108" y2="32" stroke="rgba(166,212,242,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="2" y1="50" x2="108" y2="50" stroke="rgba(166,212,242,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      {/* 구리 배관 곡선 */}
      <path
        d={`M 6 ${cfg.yL} C 42 ${cfg.yL}, 68 ${cfg.yR}, 104 ${cfg.yR}`}
        fill="none"
        stroke="#e7c678"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d={`M 6 ${cfg.yL} C 42 ${cfg.yL}, 68 ${cfg.yR}, 104 ${cfg.yR}`}
        fill="none"
        stroke="#fff3cc"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* 양끝 플랜지 & 높이 태그 */}
      <rect x="2" y={cfg.yL - 7} width="6" height="14" rx="2" fill="#c29540" />
      <rect x="102" y={cfg.yR - 7} width="6" height="14" rx="2" fill="#c29540" />
      <text x="12" y={cfg.yL > 44 ? 46 : cfg.yL + 13} fill="#d4edff" fontSize="9.5" fontWeight="800">
        {cfg.tagL}
      </text>
      <text x="98" y={cfg.yR > 44 ? 46 : cfg.yR + 13} textAnchor="end" fill="#ffe08a" fontSize="9.5" fontWeight="800">
        {cfg.tagR}
      </text>
    </svg>
  );
};

/** No.034 4단 정화 필터 단면 텍스처 미니 SVG */
const FilterTextureSvg: React.FC<{ itemId: string }> = ({ itemId }) => (
  <svg viewBox="0 0 84 26" width="76" height="24" style={{ display: 'block', flexShrink: 0 }}>
    <rect x="1" y="1" width="82" height="24" rx="4" fill="rgba(255,255,255,0.16)" stroke="rgba(255,244,210,0.55)" strokeWidth="1.2" />
    {itemId === 'mesh_brass' && (
      <g stroke="#f5d47a" strokeWidth="2">
        {[12, 24, 36, 48, 60, 72].map((x) => (
          <line key={x} x1={x} y1="2" x2={x} y2="24" />
        ))}
        <line x1="2" y1="9" x2="82" y2="9" />
        <line x1="2" y1="17" x2="82" y2="17" />
      </g>
    )}
    {itemId === 'cloth_filter' && (
      <g stroke="#d4ecff" strokeWidth="1.5" fill="none">
        <path d="M4 8 Q14 4 24 8 T44 8 T64 8 T80 8" />
        <path d="M4 14 Q14 10 24 14 T44 14 T64 14 T80 14" />
        <path d="M4 20 Q14 16 24 20 T44 20 T64 20 T80 20" />
      </g>
    )}
    {itemId === 'carbon' && (
      <g fill="#1c1918" stroke="#998f8a" strokeWidth="0.9">
        {[12, 24, 36, 48, 60, 72].map((x, i) => (
          <React.Fragment key={x}>
            <circle cx={x} cy={i % 2 === 0 ? 9 : 16} r="4.5" />
            <circle cx={x - 5} cy={i % 2 === 0 ? 18 : 8} r="3.5" />
          </React.Fragment>
        ))}
      </g>
    )}
    {itemId === 'catalyst' && (
      <g stroke="#9ef0da" strokeWidth="1.5" fill="none">
        <polygon points="14,5 22,5 26,13 22,21 14,21 10,13" />
        <polygon points="38,5 46,5 50,13 46,21 38,21 34,13" />
        <polygon points="62,5 70,5 74,13 70,21 62,21 58,13" />
      </g>
    )}
  </svg>
);

const BOOK_SYMBOLS: Record<string, string> = {
  sun: '☀',
  moon: '☽',
  star: '★',
  mist: '☁',
};

const PASSENGER_ICONS: Record<string, string> = {
  stein: '🎩',
  clara: '👓',
  conductor: '🚆',
  reporter: '📰',
};

/**
 * 순서 배치(`arrange`) 5종 전용 시각화 보드:
 * - No.021 (대기층) / No.034 (4단 정화 필터): 실제 물리 구조처럼 아래(1번)→위(4번) 수직 적층 타워!
 * - No.028 (설계도): 청사진 배관 높이 SVG를 맞춰 하나의 배관으로 연결!
 * - No.006 (연대기 서재): 마호가니 책장 위에 세워지는 가죽 양장본 책등!
 * - No.001 (특급 열차 좌석): 창가 창문이 있는 특급 객실 4인 좌석!
 */
export const ArrangeBoard: React.FC<ArrangeBoardProps> = ({
  puzzle,
  arrangedSlots,
  onPickItem,
  onClearSlot,
}) => {
  const nextEmptyIdx = arrangedSlots.findIndex((s) => s === null);

  /* ---------------- A. 수직 적층 타워 (No.021 기온 역전 대기층 & No.034 4단 정화 필터) ---------------- */
  if (puzzle.id === 'puzzle-021' || puzzle.id === 'puzzle-034') {
    const isFilter = puzzle.id === 'puzzle-034';
    const topDownIndices = [3, 2, 1, 0];
    const slotHints = isFilter
      ? ['1단 (입구 · 매연 유입 ↑)', '2단 (중하단 여과 ↑)', '3단 (중상단 흡착 ↑)', '4단 (출구 · 맑은 공기 ↑)']
      : ['1번 (가장 아래 · 지표면)', '2번 (낮은 분지 상공)', '3번 (중간 차단층)', '4번 (가장 위 · 높은 하늘)'];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11, width: '100%' }}>
        <div style={{ fontSize: '0.98rem', fontFamily: 'var(--font-serif)', color: 'var(--ink-body)', textAlign: 'center' }}>
          {puzzle.instruction}
        </div>

        {/* 수직 단면 하우징 (4번 맨 위 -> 1번 맨 아래) */}
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 14,
            border: '2px solid var(--brass)',
            background: isFilter
              ? 'linear-gradient(180deg, #2d3c3a 0%, #2b211a 100%)'
              : 'linear-gradient(180deg, #294e6e 0%, #585552 62%, #4a3a26 100%)',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: '#ffe08a' }}>
            {isFilter ? '▲ 맑은 수증기 배출구 (위쪽 출구)' : '▲ 높은 하늘 (상공)'}
          </div>
          {topDownIndices.map((idx) => {
            const item = puzzle.items.find((i) => i.id === arrangedSlots[idx]);
            const isNext = idx === nextEmptyIdx;
            return (
              <button
                key={idx}
                onClick={() => onClearSlot(idx)}
                style={{
                  minHeight: 50,
                  padding: '7px 12px',
                  borderRadius: 9,
                  cursor: item ? 'pointer' : 'default',
                  border: item
                    ? '2px solid #ffe08a'
                    : isNext
                    ? '2px dashed #ffe08a'
                    : '1.5px dashed rgba(250, 243, 224, 0.45)',
                  background: item
                    ? item.color
                    : isNext
                    ? 'rgba(255, 224, 138, 0.16)'
                    : 'rgba(20, 14, 10, 0.34)',
                  color: '#faf3e0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <span style={{ fontSize: '0.76rem', color: '#ffe08a', fontWeight: 700 }}>
                    {slotHints[idx]} {isNext ? '◀ 다음 배치' : ''}
                  </span>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem' }}>
                    {item ? item.label : '비어 있음'}
                  </strong>
                </div>
                {item && isFilter ? (
                  <FilterTextureSvg itemId={item.id} />
                ) : (
                  item && <span style={{ fontSize: '0.78rem', opacity: 0.85 }}>클릭해 빼기</span>
                )}
              </button>
            );
          })}
          <div style={{ textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: '#e6c999' }}>
            {isFilter ? '▲ 공장 보일러 검은 매연 유입구 (아래쪽 입구)' : '⛰️ 엘즈업 분지 지표면 (바닥)'}
          </div>
        </div>

        {/* 아래쪽 카드 트레이 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          {puzzle.items.map((item) => {
            const used = arrangedSlots.includes(item.id);
            return (
              <button
                key={item.id}
                disabled={used}
                onClick={() => onPickItem(item.id)}
                style={{
                  padding: '9px 11px',
                  borderRadius: 9,
                  border: '1.5px solid #26180d',
                  background: used ? 'rgba(62,42,26,0.14)' : item.color,
                  color: used ? 'var(--ink-muted)' : '#faf3e0',
                  opacity: used ? 0.45 : 1,
                  cursor: used ? 'not-allowed' : 'pointer',
                  textAlign: 'left',
                  fontFamily: 'var(--font-serif)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>{item.label}</div>
                {item.subtitle && <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>{item.subtitle}</div>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------------- B. No.028 찢어진 공기 정화 설계도 (청사진 배관 맞추기!) ---------------- */
  if (puzzle.id === 'puzzle-028') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
        <div style={{ fontSize: '0.98rem', fontFamily: 'var(--font-serif)', color: 'var(--ink-body)', textAlign: 'center' }}>
          {puzzle.instruction}
        </div>

        {/* 4칸 이어지는 청사진 보드 */}
        <div
          style={{
            padding: '10px 8px',
            borderRadius: 12,
            background: '#13283b',
            border: '2px solid #89b8d9',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 4,
          }}
        >
          {arrangedSlots.map((slotItemId, idx) => {
            const item = puzzle.items.find((i) => i.id === slotItemId);
            const isNext = idx === nextEmptyIdx;
            return (
              <button
                key={idx}
                onClick={() => onClearSlot(idx)}
                style={{
                  minHeight: 112,
                  padding: '6px 4px',
                  borderRadius: 8,
                  cursor: item ? 'pointer' : 'default',
                  border: item
                    ? '2px solid #ffe08a'
                    : isNext
                    ? '2px dashed #ffe08a'
                    : '1.5px dashed rgba(166,212,242,0.45)',
                  background: item ? '#1e4260' : 'rgba(255,255,255,0.05)',
                  color: '#faf3e0',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 4,
                }}
              >
                <span style={{ fontSize: '0.78rem', color: '#ffe08a', fontWeight: 700 }}>
                  {idx === 0 ? '1번(입구)' : idx === 3 ? '4번(출구)' : `${idx + 1}번`}
                </span>
                {item ? (
                  <>
                    <BlueprintPipeSvg itemId={item.id} compact />
                    <strong style={{ fontSize: '0.88rem' }}>{item.label}</strong>
                  </>
                ) : (
                  <span style={{ fontSize: '0.84rem', opacity: 0.7 }}>빈 설계 칸</span>
                )}
              </button>
            );
          })}
        </div>

        {/* 찢어진 설계도 조각 트레이 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          {puzzle.items.map((item) => {
            const used = arrangedSlots.includes(item.id);
            return (
              <button
                key={item.id}
                disabled={used}
                onClick={() => onPickItem(item.id)}
                style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: '1.5px solid #26180d',
                  background: used ? 'rgba(62,42,26,0.14)' : '#234461',
                  color: used ? 'var(--ink-muted)' : '#faf3e0',
                  opacity: used ? 0.45 : 1,
                  cursor: used ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.98rem' }}>{item.label}</strong>
                  <span style={{ fontSize: '0.78rem', color: used ? 'inherit' : '#ffe08a' }}>{item.subtitle}</span>
                </div>
                <BlueprintPipeSvg itemId={item.id} />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------------- C. No.006 고서점 네 권의 연대기 (마호가니 책장 책등!) ---------------- */
  if (puzzle.id === 'puzzle-006') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
        <div style={{ fontSize: '0.98rem', fontFamily: 'var(--font-serif)', color: 'var(--ink-body)', textAlign: 'center' }}>
          {puzzle.instruction}
        </div>

        {/* 나무 서가 */}
        <div
          style={{
            padding: '14px 16px 0',
            borderRadius: 12,
            border: '2.5px solid #4a2d18',
            background: 'linear-gradient(180deg, #2b1a10 0%, #3d2517 100%)',
            boxShadow: 'inset 0 8px 20px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, alignItems: 'end' }}>
            {arrangedSlots.map((slotItemId, idx) => {
              const item = puzzle.items.find((i) => i.id === slotItemId);
              const isNext = idx === nextEmptyIdx;
              return (
                <button
                  key={idx}
                  onClick={() => onClearSlot(idx)}
                  style={{
                    height: 132,
                    borderRadius: '6px 6px 2px 2px',
                    padding: '10px 6px',
                    cursor: item ? 'pointer' : 'default',
                    border: item
                      ? '2px solid #e7c678'
                      : isNext
                      ? '2px dashed #ffe08a'
                      : '1.5px dashed rgba(231,198,120,0.4)',
                    background: item
                      ? `linear-gradient(90deg, rgba(0,0,0,0.22) 0%, ${item.color} 18%, ${item.color} 82%, rgba(0,0,0,0.26) 100%)`
                      : 'rgba(255,250,236,0.06)',
                    color: '#faf3e0',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: '0.78rem', color: '#ffe08a', fontWeight: 700 }}>{idx + 1}번</span>
                  {item ? (
                    <>
                      <span style={{ fontSize: '1.55rem' }}>{BOOK_SYMBOLS[item.id] ?? '📖'}</span>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '0.96rem', textAlign: 'center' }}>
                        {item.label}
                      </strong>
                      <div style={{ width: '76%', height: 3, background: '#e7c678', borderRadius: 2 }} />
                    </>
                  ) : (
                    <span style={{ fontSize: '0.84rem', opacity: 0.65, marginBottom: 40 }}>빈 칸</span>
                  )}
                </button>
              );
            })}
          </div>
          {/* 하단 나무 선반 판자 */}
          <div
            style={{
              height: 14,
              margin: '0 -16px',
              background: 'linear-gradient(180deg, #7a4e2c 0%, #4d2e17 100%)',
              borderTop: '2px solid #a67144',
            }}
          />
        </div>

        {/* 바닥에 놓인 연대기 책들 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          {puzzle.items.map((item) => {
            const used = arrangedSlots.includes(item.id);
            return (
              <button
                key={item.id}
                disabled={used}
                onClick={() => onPickItem(item.id)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 9,
                  border: '1.5px solid #26180d',
                  background: used ? 'rgba(62,42,26,0.14)' : item.color,
                  color: used ? 'var(--ink-muted)' : '#faf3e0',
                  opacity: used ? 0.45 : 1,
                  cursor: used ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  textAlign: 'left',
                  fontFamily: 'var(--font-serif)',
                }}
              >
                <span style={{ fontSize: '1.35rem' }}>{BOOK_SYMBOLS[item.id] ?? '📖'}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{item.label}</div>
                  {item.subtitle && <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>{item.subtitle}</div>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------------- D. No.001 엘즈업행 특급 4인 좌석 (창가 객실 모형!) & 기본 폴백 ---------------- */
  const isTrain = puzzle.id === 'puzzle-001';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
      <div style={{ fontSize: '1rem', fontFamily: 'var(--font-serif)', color: 'var(--ink-body)', textAlign: 'center' }}>
        {puzzle.instruction}
      </div>

      {/* 객실 창문 + 좌석 4개 */}
      <div
        style={{
          padding: '12px 10px',
          borderRadius: 14,
          border: '2px solid var(--brass-dark)',
          background: isTrain ? 'linear-gradient(180deg, #4b3120 0%, #2e1d13 100%)' : 'rgba(255,250,236,0.45)',
        }}
      >
        {isTrain && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8,
              padding: '0 4px',
              fontSize: '0.84rem',
              fontWeight: 700,
              color: '#ffe08a',
            }}
          >
            <span>🪟 창가 쪽 (왼쪽)</span>
            <span>통로 쪽 (오른쪽) 🚪</span>
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${puzzle.correctOrder.length}, 1fr)`, gap: 8 }}>
          {arrangedSlots.map((slotItemId, idx) => {
            const item = puzzle.items.find((i) => i.id === slotItemId);
            const isNext = idx === nextEmptyIdx;
            return (
              <button
                key={idx}
                onClick={() => onClearSlot(idx)}
                style={{
                  minHeight: 112,
                  borderRadius: '14px 14px 8px 8px',
                  padding: '8px 6px',
                  cursor: item ? 'pointer' : 'default',
                  border: item
                    ? '2.5px solid #ffe08a'
                    : isNext
                    ? '2px dashed #ffe08a'
                    : '2px dashed rgba(231, 198, 120, 0.45)',
                  background: item
                    ? item.color
                    : isTrain
                    ? 'linear-gradient(180deg, #6b362e 0%, #4d221c 100%)'
                    : 'rgba(255, 250, 236, 0.45)',
                  color: item || isTrain ? '#faf3e0' : 'var(--ink-muted)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                  boxShadow: isTrain ? 'inset 0 -8px 0 rgba(0,0,0,0.22)' : 'none',
                }}
              >
                <span style={{ fontSize: '0.8rem', color: '#ffe08a', fontWeight: 700 }}>
                  {isTrain
                    ? idx === 0
                      ? '1번 창가'
                      : idx === 3
                      ? '4번 통로'
                      : `${idx + 1}번 좌석`
                    : `${idx + 1}번`}
                </span>
                {item && isTrain && <span style={{ fontSize: '1.35rem' }}>{PASSENGER_ICONS[item.id] ?? '👤'}</span>}
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', textAlign: 'center' }}>
                  {item ? item.label : '빈 좌석'}
                </strong>
                {item && <span style={{ fontSize: '0.74rem', opacity: 0.85 }}>클릭해 빼기</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* 인물/항목 선택 트레이 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
        {puzzle.items.map((item) => {
          const used = arrangedSlots.includes(item.id);
          return (
            <button
              key={item.id}
              disabled={used}
              onClick={() => onPickItem(item.id)}
              style={{
                padding: '10px 12px',
                borderRadius: 9,
                border: '1.5px solid #26180d',
                background: used ? 'rgba(62,42,26,0.14)' : item.color,
                color: used ? 'var(--ink-muted)' : '#faf3e0',
                opacity: used ? 0.48 : 1,
                cursor: used ? 'not-allowed' : 'pointer',
                textAlign: 'left',
                fontFamily: 'var(--font-serif)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {isTrain && <span style={{ fontSize: '1.25rem' }}>{PASSENGER_ICONS[item.id] ?? '👤'}</span>}
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{item.label}</div>
                {item.subtitle && <div style={{ fontSize: '0.82rem', opacity: 0.9 }}>{item.subtitle}</div>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
