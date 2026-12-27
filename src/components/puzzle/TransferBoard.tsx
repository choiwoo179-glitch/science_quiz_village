import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { TransferPuzzle } from '../../types/game';
import { ScaleBoard } from './ScaleBoard';
import { JarLabContraption } from './science/ExperimentContraptions';
import { createInitialSlidingPositions, SlidingMarbleBoard } from './SlidingMarbleBoard';

/** No.015 코르크 유리 시약병 SVG */
const ReagentBottleIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="34" height="44" viewBox="0 0 36 46" style={{ display: 'block', flexShrink: 0 }}>
    {/* 코르크 마개 */}
    <rect x="13" y="2" width="10" height="7" rx="2" fill="#9c6b3b" stroke="#26180d" strokeWidth="1.5" />
    {/* 유리병 목 & 몸체 */}
    <path
      d="M13 9 L13 16 L6 24 L6 40 Q6 44 10 44 L26 44 Q30 44 30 40 L30 24 L23 16 L23 9 Z"
      fill="rgba(240, 248, 252, 0.72)"
      stroke="#3e2a1a"
      strokeWidth="1.8"
    />
    {/* 내부 액체 */}
    <path d="M8 28 L28 28 L28 40 Q28 42 26 42 L10 42 Q8 42 8 40 Z" fill={color} opacity="0.92" />
    {/* 유리 광택 */}
    <line x1="10" y1="26" x2="10" y2="39" stroke="rgba(255,255,255,0.65)" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** No.012 앤티크 손잡이 물통 SVG */
const WaterPitcherSvg: React.FC<{ capacity: number; current: number; heightPx: number }> = ({
  capacity,
  current,
  heightPx,
}) => {
  const fillRatio = current / capacity;
  const innerTop = 26;
  const innerBottom = 132;
  const innerH = innerBottom - innerTop;
  const waterH = innerH * fillRatio;
  const waterY = innerBottom - waterH;
  const clipId = `pitcher-clip-${capacity}`;

  return (
    <svg viewBox="0 0 124 150" height={heightPx} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <clipPath id={clipId}>
          <path d="M24 24 L88 24 L84 130 Q83 136 76 136 L36 136 Q29 136 28 130 Z" />
        </clipPath>
        <linearGradient id={`waterGrad-${capacity}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#80d0f2" />
          <stop offset="100%" stopColor="#2e7ca8" />
        </linearGradient>
      </defs>

      {/* 손잡이 */}
      <path
        d="M86 38 C112 38, 114 96, 84 102"
        fill="none"
        stroke="#8f6626"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M86 38 C112 38, 114 96, 84 102"
        fill="none"
        stroke="#e7c678"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* 유리/주석 물통 몸체 */}
      <path
        d="M16 18 L24 24 L28 130 Q29 138 36 138 L76 138 Q83 138 84 130 L88 24 L92 18 Z"
        fill="#fffaf0"
        stroke="#3e2a1a"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* 물 채움 */}
      <g clipPath={`url(#${clipId})`}>
        <rect
          x="20"
          y={waterY}
          width="76"
          height={waterH + 10}
          fill={`url(#waterGrad-${capacity})`}
          style={{ transition: 'y 0.3s ease, height 0.3s ease' }}
        />
        {current > 0 && (
          <ellipse
            cx="56"
            cy={waterY}
            rx="32"
            ry="4.5"
            fill="#b7e7fc"
            style={{ transition: 'cy 0.3s ease' }}
          />
        )}
      </g>

      {/* 리터 눈금선 (참고용 점선) */}
      {Array.from({ length: capacity - 1 }).map((_, idx) => {
        const y = innerBottom - ((idx + 1) / capacity) * innerH;
        return (
          <line
            key={idx}
            x1="28"
            y1={y}
            x2="40"
            y2={y}
            stroke="rgba(62, 42, 26, 0.38)"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
        );
      })}

      {/* 중앙 현재 리터 표시 */}
      <rect x="33" y="64" width="46" height="30" rx="8" fill="rgba(255, 250, 236, 0.88)" stroke="#7a581f" strokeWidth="1.5" />
      <text x="56" y="85" textAnchor="middle" fill="#1f1207" fontSize="18" fontWeight="800">
        {current} L
      </text>
    </svg>
  );
};

interface TransferBoardProps {
  puzzle: TransferPuzzle;
  value: unknown;
  onChange: (nextVal: unknown, ready: boolean) => void;
}

export const TransferBoard: React.FC<TransferBoardProps> = ({ puzzle, value, onChange }) => {
  const [moves, setMoves] = useState(0);

  // 1) 8L · 5L · 3L 무낭비 물 이등분 계량 (No.012 — (8,0,0) -> (4,4,0), 최소 7수!)
  if (puzzle.mode === 'jugs') {
    const state =
      value && typeof value === 'object' && 'j8' in (value as object)
        ? (value as { j8: number; j5: number; j3: number })
        : { j8: 8, j5: 0, j3: 0 };
    const solved = state.j8 === 4 && state.j5 === 4;

    const pour = (from: 'j8' | 'j5' | 'j3', to: 'j8' | 'j5' | 'j3') => {
      const caps = { j8: 8, j5: 5, j3: 3 };
      const amt = Math.min(state[from], caps[to] - state[to]);
      if (amt <= 0) return;
      const next = { ...state, [from]: state[from] - amt, [to]: state[to] + amt };
      const done = next.j8 === 4 && next.j5 === 4;
      setMoves((m) => m + 1);
      soundEngine.playPuzzleTap(done ? 5 : 2);
      onChange(next, done);
    };

    const actions: { label: string; from: 'j8' | 'j5' | 'j3'; to: 'j8' | 'j5' | 'j3'; capTo: number }[] = [
      { label: '8L → 5L 붓기', from: 'j8', to: 'j5', capTo: 5 },
      { label: '8L → 3L 붓기', from: 'j8', to: 'j3', capTo: 3 },
      { label: '5L → 8L 붓기', from: 'j5', to: 'j8', capTo: 8 },
      { label: '5L → 3L 붓기', from: 'j5', to: 'j3', capTo: 3 },
      { label: '3L → 8L 붓기', from: 'j3', to: 'j8', capTo: 8 },
      { label: '3L → 5L 붓기', from: 'j3', to: 'j5', capTo: 5 },
    ];

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 11, alignItems: 'center' }}>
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
              color: solved ? '#2d6a5c' : 'var(--ink-body)',
            }}
          >
            {solved
              ? '✨ 물 한 방울도 버리지 않고 4L · 4L 정확히 분배 완료! [해답 제출!]을 누르세요!'
              : puzzle.instruction}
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
            이동: {moves}회 (최소 7수)
          </span>
        </div>
        <div
          style={{
            width: '100%',
            padding: '12px 10px 8px',
            borderRadius: 14,
            border: '2px solid var(--brass-dark)',
            background: 'radial-gradient(circle at 50% 25%, #fff9eb 0%, #e7d4aa 100%)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: 18,
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <WaterPitcherSvg capacity={8} current={state.j8} heightPx={148} />
            <strong style={{ display: 'block', marginTop: 4, fontSize: '0.96rem', color: 'var(--ink-dark)' }}>
              8 L 주전자
            </strong>
          </div>
          <div style={{ textAlign: 'center' }}>
            <WaterPitcherSvg capacity={5} current={state.j5} heightPx={122} />
            <strong style={{ display: 'block', marginTop: 4, fontSize: '0.96rem', color: 'var(--ink-dark)' }}>
              5 L 우유통
            </strong>
          </div>
          <div style={{ textAlign: 'center' }}>
            <WaterPitcherSvg capacity={3} current={state.j3} heightPx={98} />
            <strong style={{ display: 'block', marginTop: 4, fontSize: '0.96rem', color: 'var(--ink-dark)' }}>
              3 L 우유통
            </strong>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, width: '100%' }}>
          {actions.map((a) => {
            const disabled = state[a.from] === 0 || state[a.to] >= a.capTo;
            return (
              <button
                key={a.label}
                className="btn-brass"
                disabled={disabled}
                style={{ padding: '9px 8px', fontSize: '0.92rem' }}
                onClick={() => pour(a.from, a.to)}
              >
                {a.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2) 8개 황동 볼트 양팔저울 2회 측정 (No.016 — 전용 ScaleBoard!)
  if (puzzle.mode === 'scale') {
    const pickedBolt = typeof value === 'number' ? value : null;
    return <ScaleBoard selectedBolt={pickedBolt} onSelectBolt={(b) => onChange(b, true)} />;
  }

  // 3) 산/염기 중화 용액 옮기기 (No.015 — 나무 빨래 대야 + 염색 손수건 + 4개 유리 시약병!)
  if (puzzle.mode === 'beaker' && puzzle.beakerOptions) {
    const selectedId = typeof value === 'string' ? value : '';
    const selected = puzzle.beakerOptions.find((o) => o.id === selectedId);
    const clothColor = selected ? selected.resultColor : '#c94c4c';
    const isNeutralized = selectedId === 'soda';

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
        {/* 나무 대야 & 손수건 시각화 */}
        <div
          style={{
            width: '100%',
            borderRadius: 14,
            border: '2px solid var(--brass-dark)',
            background: 'radial-gradient(circle at 50% 30%, #fffaf0 0%, #e7d5ad 100%)',
            padding: '8px 12px 10px',
            textAlign: 'center',
          }}
        >
          <svg viewBox="0 0 360 132" width="100%" height="122" style={{ display: 'block' }}>
            {/* 나무 대야 외곽 */}
            <path d="M58 46 L78 118 Q180 132 282 118 L302 46 Z" fill="#8f5d32" stroke="#3b2210" strokeWidth="3" />
            {/* 철제 대야 테두리 띠 */}
            <path d="M68 82 Q180 96 292 82" fill="none" stroke="#4f4844" strokeWidth="5" />
            <ellipse cx="180" cy="46" rx="122" ry="24" fill="#a87444" stroke="#3b2210" strokeWidth="3" />
            {/* 대야 속 물 표면 */}
            <ellipse cx="180" cy="48" rx="112" ry="18" fill="#cce7f2" stroke="#6aa0ba" strokeWidth="1.5" />
            {/* 대야 속 손수건 천 (실시간 pH 색상 변화!) */}
            <path
              d="M116 48 Q148 34 182 44 Q218 35 244 50 Q218 65 180 60 Q140 66 116 48 Z"
              fill={clothColor}
              stroke="#2b1710"
              strokeWidth="2"
              style={{ transition: 'fill 0.45s ease' }}
            />
            <path
              d="M140 48 Q178 40 218 50"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            {/* 중화 반응 기포 애니메이션 */}
            {isNeutralized && (
              <g fill="#ffffff" opacity="0.85">
                <circle cx="148" cy="36" r="4" style={{ animation: 'bubbleRise 1.6s ease-out infinite' }} />
                <circle cx="182" cy="32" r="5" style={{ animation: 'bubbleRise 1.9s ease-out infinite 0.3s' }} />
                <circle cx="212" cy="37" r="3.5" style={{ animation: 'bubbleRise 1.4s ease-out infinite 0.6s' }} />
              </g>
            )}
          </svg>
          <div style={{ fontWeight: 800, fontSize: '1.02rem', color: isNeutralized ? '#2d6a5c' : '#7b221e' }}>
            {selected ? `${selected.label} 투입 → ${selected.note}` : '현재: 산성 빗물로 붉어진 양배추 염색 손수건'}
          </div>
        </div>

        {/* 4종 코르크 유리 시약병 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 9, width: '100%' }}>
          {puzzle.beakerOptions.map((opt) => {
            const active = selectedId === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => {
                  soundEngine.playPuzzleTap(2);
                  onChange(opt.id, true);
                }}
                style={{
                  padding: '8px 12px',
                  borderRadius: 12,
                  border: active ? '2.5px solid #8f2c27' : '1.5px solid var(--brass-dark)',
                  background: active ? '#fff4d2' : 'rgba(255,250,236,0.88)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  textAlign: 'left',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  fontSize: '0.98rem',
                  color: 'var(--ink-dark)',
                }}
              >
                <ReagentBottleIcon color={opt.color} />
                <span style={{ flex: 1 }}>{opt.label}</span>
                {active && <CheckCircle2 size={18} color="#8f2c27" style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 4) 보일러실 수레 맞바꾸기 7칸 선로 3대 vs 3대 (No.032 — 최소 15수!)
  if (puzzle.mode === 'carts') {
    const slots: string[] =
      Array.isArray(value) && (value as string[]).length === 7
        ? (value as string[])
        : ['C1', 'C2', 'C3', '', 'E1', 'E2', 'E3'];
    const isSolved =
      slots[0].startsWith('E') &&
      slots[1].startsWith('E') &&
      slots[2].startsWith('E') &&
      slots[3] === '' &&
      slots[4].startsWith('C') &&
      slots[5].startsWith('C') &&
      slots[6].startsWith('C');

    const getMoveTarget = (idx: number): number => {
      const item = slots[idx];
      if (!item) return -1;
      const isCoal = item.startsWith('C');
      const dir = isCoal ? 1 : -1;
      const step1 = idx + dir;
      const step2 = idx + dir * 2;
      if (step1 >= 0 && step1 < 7 && slots[step1] === '') return step1;
      if (
        step2 >= 0 &&
        step2 < 7 &&
        slots[step2] === '' &&
        slots[step1] !== '' &&
        slots[step1].startsWith(isCoal ? 'E' : 'C')
      ) {
        return step2;
      }
      return -1;
    };

    const moveCart = (idx: number) => {
      const target = getMoveTarget(idx);
      if (target === -1) return;
      setMoves((m) => m + 1);
      soundEngine.playPuzzleTap(target + 1);
      const next = [...slots];
      next[target] = slots[idx];
      next[idx] = '';
      const done =
        next[0].startsWith('E') &&
        next[1].startsWith('E') &&
        next[2].startsWith('E') &&
        next[3] === '' &&
        next[4].startsWith('C') &&
        next[5].startsWith('C') &&
        next[6].startsWith('C');
      onChange(next, done);
    };

    const slotCenters = [46, 127, 208, 290, 372, 453, 534];
    const isStuck = !isSolved && slots.every((_, i) => getMoveTarget(i) === -1);

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 11, alignItems: 'center' }}>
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
              color: isSolved ? '#2d6a5c' : isStuck ? '#8f2c27' : 'var(--ink-body)',
            }}
          >
            {isSolved
              ? '✨ 3대 vs 3대 수레 맞바꾸기 완료! [해답 제출!]을 누르세요!'
              : isStuck
              ? '⚠️ 더 이상 움직일 수 있는 수레가 없습니다! 아래 [초기화]로 다시 시도해 보세요.'
              : puzzle.instruction}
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
            이동: {moves}회 (최소 15수)
          </span>
        </div>

        <div
          style={{
            width: '100%',
            borderRadius: 14,
            border: '2px solid var(--brass)',
            background: 'linear-gradient(180deg, #3b2a1e 0%, #241810 100%)',
            padding: '10px 6px',
            boxShadow: 'inset 0 0 22px rgba(0,0,0,0.45)',
          }}
        >
          <svg viewBox="0 0 580 166" width="100%" style={{ display: 'block', maxHeight: 175 }}>
            {/* 침목 (나무 철길) */}
            {Array.from({ length: 19 }).map((_, i) => (
              <rect key={i} x={10 + i * 30} y="114" width="14" height="20" rx="2" fill="#5e4028" stroke="#24150a" strokeWidth="1.2" />
            ))}
            {/* 강철 레일 2줄 */}
            <rect x="6" y="116" width="568" height="5" rx="2" fill="#b8c0c4" stroke="#262a2c" strokeWidth="1.2" />
            <rect x="6" y="127" width="568" height="5" rx="2" fill="#8b9499" stroke="#262a2c" strokeWidth="1.2" />

            {/* 7개 선로 구역 & 수레 모형 */}
            {slots.map((item, idx) => {
              const cx = slotCenters[idx];
              const isCoal = item.startsWith('C');
              const isEmptyCart = item.startsWith('E');
              const movable = getMoveTarget(idx) !== -1;

              return (
                <g
                  key={idx}
                  data-slot-idx={idx}
                  onClick={() => moveCart(idx)}
                  style={{ cursor: movable ? 'pointer' : 'default' }}
                >
                  {/* 슬롯 전체 클릭 히트박스 */}
                  <rect x={cx - 38} y="44" width="76" height="118" fill="transparent" />
                  {/* 선로 번호 표식 */}
                  <rect
                    x={cx - 33}
                    y="138"
                    width="66"
                    height="22"
                    rx="6"
                    fill={movable ? '#3d6e5e' : '#3a271a'}
                    stroke={movable ? '#ffe08a' : '#7a581f'}
                    strokeWidth="1.4"
                  />
                  <text x={cx} y="153" textAnchor="middle" fill="#faf3e0" fontSize="10.5" fontWeight="700">
                    {idx + 1}번 {movable ? '· 이동' : ''}
                  </text>

                  {/* 빈 선로 칸 표시 */}
                  {!item && (
                    <rect
                      x={cx - 30}
                      y="54"
                      width="60"
                      height="56"
                      rx="8"
                      fill="rgba(255, 244, 214, 0.08)"
                      stroke="rgba(231, 198, 120, 0.45)"
                      strokeWidth="2"
                      strokeDasharray="5 4"
                    />
                  )}

                  {/* 석탄 수레 (→ 오른쪽 이동) */}
                  {isCoal && (
                    <g>
                      <circle cx={cx - 11} cy="62" r="10" fill="#242224" stroke="#0d0c0e" strokeWidth="1.5" />
                      <circle cx={cx + 2} cy="56" r="12" fill="#2e2b2e" stroke="#0d0c0e" strokeWidth="1.5" />
                      <circle cx={cx + 14} cy="63" r="9.5" fill="#1e1c1f" stroke="#0d0c0e" strokeWidth="1.5" />
                      <polygon
                        points={`${cx - 31},66 ${cx + 31},66 ${cx + 24},104 ${cx - 24},104`}
                        fill="#4f4946"
                        stroke={movable ? '#ffe08a' : '#1b1715'}
                        strokeWidth={movable ? '2.8' : '2'}
                      />
                      <text x={cx} y="90" textAnchor="middle" fill="#ffe08a" fontSize="13" fontWeight="800">
                        석탄 →
                      </text>
                      <circle cx={cx - 16} cy="110" r="8.5" fill="#2b2624" stroke="#c29540" strokeWidth="2.4" />
                      <circle cx={cx + 16} cy="110" r="8.5" fill="#2b2624" stroke="#c29540" strokeWidth="2.4" />
                    </g>
                  )}

                  {/* 황동 빈 수레 (← 왼쪽 이동) */}
                  {isEmptyCart && (
                    <g>
                      <polygon
                        points={`${cx - 31},66 ${cx + 31},66 ${cx + 24},104 ${cx - 24},104`}
                        fill="#d9ac52"
                        stroke={movable ? '#7fe0c3' : '#4a300e'}
                        strokeWidth={movable ? '2.8' : '2'}
                      />
                      <text x={cx} y="90" textAnchor="middle" fill="#1f1207" fontSize="12.5" fontWeight="800">
                        ← 빈수레
                      </text>
                      <circle cx={cx - 16} cy="110" r="8.5" fill="#5c3d18" stroke="#f7dea0" strokeWidth="2.4" />
                      <circle cx={cx + 16} cy="110" r="8.5" fill="#5c3d18" stroke="#f7dea0" strokeWidth="2.4" />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
          💡 테두리가 밝게 빛나는 수레를 클릭하면 앞 빈칸으로 이동하거나 다른 수레 1대를 뛰어넘습니다.
        </div>
      </div>
    );
  }

  // 5) 구슬 꺼내기 슬라이딩 블록 탈출 퍼즐 (No.007, No.036, No.042)
  if (puzzle.mode === 'sliding' && puzzle.slidingConfig) {
    const positions: Record<string, number> =
      value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Record<string, number>)
        : createInitialSlidingPositions(puzzle.slidingConfig.pieces);
    return (
      <SlidingMarbleBoard
        config={puzzle.slidingConfig}
        positions={positions}
        onChangePositions={(nextPos, escaped) => onChange(nextPos, escaped)}
      />
    );
  }

  // 6) 꿀병 뚜껑 열팽창 직접 실험대 (No.013)
  if (puzzle.mode === 'jar_lab') {
    const jarVal =
      value && typeof value === 'object' && 'tool' in (value as object)
        ? (value as { tool: 'hot' | 'ice'; part: 'lid' | 'body'; tested: boolean })
        : null;
    return <JarLabContraption value={jarVal} onChange={(next, ready) => onChange(next, ready)} />;
  }

  return null;
};
