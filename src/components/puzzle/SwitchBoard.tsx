import React from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { MatchstickBoard } from './MatchstickBoard';
import { Match } from './matchsticks';
import { SwitchPuzzle } from '../../types/game';
import {
  DeductionBoard,
  HIDDEN_SUNS,
  HiddenContradictionBoard,
  HiddenSunsBoard,
} from './HiddenDetailBoard';
import { CircuitBoardContraption } from './science/CircuitBoardContraption';
import { PhotosynthesisContraption, UvLabContraption } from './science/ExperimentContraptions';
import {
  CAKE_LINES,
  CAKE_RAISINS,
  INITIAL_MIRRORS,
  MIRROR_COORDS,
  MIRROR_GRID_SIZE,
  MIRROR_OBSTACLES,
  PATH_BLOCKED,
  PATH_COLS,
  PATH_END,
  PATH_ROWS,
  PATH_START,
  PATH_TOTAL_STONES,
  SUDOKU_GIVEN,
  traceLightBeam,
} from './verifyAnswers';

/** No.024 화단 스도쿠용 4종 꽃 SVG */
const FlowerBadge: React.FC<{ num: number; size?: number }> = ({ num, size = 34 }) => {
  if (num === 1) {
    // 1: 노랑 해바라기
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: 'block' }}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse
            key={deg}
            cx="20"
            cy="8"
            rx="4.2"
            ry="7.5"
            fill="#f5c542"
            stroke="#7a5410"
            strokeWidth="1.2"
            transform={`rotate(${deg} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="7.5" fill="#5c3518" stroke="#2b1708" strokeWidth="1.4" />
      </svg>
    );
  }
  if (num === 2) {
    // 2: 파랑 수국
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: 'block' }}>
        {[
          [14, 15],
          [26, 15],
          [13, 25],
          [27, 25],
          [20, 10],
          [20, 20],
          [20, 29],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="6.5" fill={i % 2 === 0 ? '#5c9ec4' : '#3d79a3'} stroke="#1d3f59" strokeWidth="1.2" />
        ))}
        <circle cx="20" cy="20" r="2.8" fill="#e6f4fc" />
      </svg>
    );
  }
  if (num === 3) {
    // 3: 빨강 장미
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: 'block' }}>
        <circle cx="20" cy="20" r="14" fill="#bd3731" stroke="#5e1613" strokeWidth="1.5" />
        <path
          d="M12 20 C12 13, 28 13, 28 20 C28 27, 14 28, 15 20 C15 16, 24 16, 24 20 C24 23, 18 23, 19 20"
          fill="none"
          stroke="#ffd4cf"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  // 4: 흰색 데이지
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: 'block' }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="20"
          cy="9"
          rx="3.8"
          ry="7.5"
          fill="#fffdf5"
          stroke="#9e8c72"
          strokeWidth="1.2"
          transform={`rotate(${deg} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="6" fill="#e6b032" stroke="#7a5410" strokeWidth="1.3" />
    </svg>
  );
};


interface SwitchBoardProps {
  puzzle: SwitchPuzzle;
  value: unknown;
  onChange: (nextVal: unknown, ready: boolean) => void;
}

const SUDOKU_COLORS = [
  { num: 1, name: '노랑', bg: '#f7e5ab', fg: '#5c3c09' },
  { num: 2, name: '파랑', bg: '#cce4f2', fg: '#1a425e' },
  { num: 3, name: '빨강', bg: '#f5ccc9', fg: '#781c18' },
  { num: 4, name: '흰색', bg: '#faf7ee', fg: '#3d2d1d' },
];


export const SwitchBoard: React.FC<SwitchBoardProps> = ({ puzzle, value, onChange }) => {
  // 1) 과학 실험 장치 / 전기 회로 스위치 (No.019, No.023, No.037)
  if (puzzle.mode === 'switches' && puzzle.switches) {
    const onSet = new Set<string>(Array.isArray(value) ? (value as string[]) : []);
    const toggle = (id: string) => {
      soundEngine.playPuzzleTap(onSet.has(id) ? 0 : 3);
      const next = new Set(onSet);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      const arr = Array.from(next);
      onChange(arr, arr.length > 0);
    };

    if (puzzle.id === 'puzzle-019') return <UvLabContraption onSet={onSet} onToggle={toggle} />;
    if (puzzle.id === 'puzzle-023') return <PhotosynthesisContraption onSet={onSet} onToggle={toggle} />;
    if (puzzle.id === 'puzzle-037') return <CircuitBoardContraption onSet={onSet} onToggle={toggle} />;

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.05rem', color: 'var(--ink-body)' }}>
          {puzzle.instruction}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
          {puzzle.switches.map((sw) => {
            const isOn = onSet.has(sw.id);
            return (
              <button
                key={sw.id}
                onClick={() => toggle(sw.id)}
                style={{
                  padding: '14px',
                  borderRadius: 12,
                  cursor: 'pointer',
                  textAlign: 'left',
                  border: isOn ? '2.5px solid #2d6a5c' : '1.5px solid var(--brass-dark)',
                  background: isOn ? '#dff5ec' : 'rgba(255, 250, 236, 0.78)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--ink-dark)' }}>
                    {sw.label}
                  </strong>
                  <span
                    style={{
                      padding: '2px 9px',
                      borderRadius: 999,
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      background: isOn ? '#2d6a5c' : '#6e543d',
                      color: '#faf3e0',
                    }}
                  >
                    {isOn ? 'ON' : 'OFF'}
                  </span>
                </div>
                {sw.subtitle && <div style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: 4 }}>{sw.subtitle}</div>}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2) 연동 증기 밸브 7개 (No.029 — 구리 증기 배관 + 회전하는 6살 주철 밸브 휠 모형!)
  if (puzzle.mode === 'valves') {
    const valves: boolean[] = Array.isArray(value)
      ? (value as boolean[])
      : puzzle.initialValves ?? [false, true, true, true, false, false, false];
    const allOpen = valves.every(Boolean);

    const pressValve = (idx: number) => {
      soundEngine.playPuzzleTap(idx + 1);
      const next = [...valves];
      for (const j of [idx - 1, idx, idx + 1]) {
        if (j >= 0 && j < next.length) next[j] = !next[j];
      }
      onChange(next, true);
    };

    const count = valves.length;
    const vbW = count > 5 ? 560 : 428;
    const stepX = count > 1 ? (vbW - 96) / (count - 1) : 0;
    const xs = valves.map((_, i) => Math.round(48 + i * stepX));
    const wheelR = count > 5 ? 24 : 29;
    const plateHalfW = count > 5 ? 26 : 28;

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
        <div
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.02rem',
            fontWeight: 700,
            color: allOpen ? '#2d6a5c' : 'var(--ink-body)',
          }}
        >
          {allOpen ? `✨ 증기 배관 ${count}곳 모두 개방! [해답 제출!]을 누르세요!` : puzzle.instruction}
        </div>

        <div
          style={{
            width: '100%',
            borderRadius: 14,
            border: '2px solid var(--brass)',
            background: 'linear-gradient(180deg, #2d2018 0%, #1d140f 100%)',
            padding: '10px 8px',
            boxShadow: 'inset 0 0 24px rgba(0,0,0,0.45)',
          }}
        >
          <svg viewBox={`0 0 ${vbW} 212`} width="100%" style={{ display: 'block', maxHeight: 220 }}>
            <defs>
              <linearGradient id="copperPipe" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d99a5b" />
                <stop offset="45%" stopColor="#f5cb93" />
                <stop offset="100%" stopColor="#7a4921" />
              </linearGradient>
            </defs>

            {/* 배경 철판 리벳 장식 */}
            <rect x="8" y="8" width={vbW - 16} height="196" rx="10" fill="#291d16" stroke="#59402d" strokeWidth="2" />
            {/* 수평 메인 구리 증기 배관 */}
            <rect x="14" y="100" width={vbW - 28} height="24" rx="4" fill="url(#copperPipe)" stroke="#24150b" strokeWidth="2" />

            {/* 밸브별 증기 흐름 빛 & 수직 분기관 */}
            {xs.map((x, idx) => {
              const isOpen = valves[idx];
              return (
                <g key={idx}>
                  {/* 상단 증기 게이지 램프 */}
                  <rect x={x - 16} y="18" width="32" height="22" rx="6" fill={isOpen ? '#1e4f42' : '#4d1f1b'} stroke="#c29540" strokeWidth="1.6" />
                  <circle cx={x} cy="29" r="5" fill={isOpen ? '#7fe0c3' : '#e0584f'} />
                  {/* 수직 연결관 */}
                  <rect x={x - 6} y="40" width="12" height="60" fill="url(#copperPipe)" stroke="#24150b" strokeWidth="1.6" />
                  {/* 열린 밸브 위쪽 증기 분출 효과 */}
                  {isOpen && (
                    <g opacity="0.72" fill="#d9f5ee">
                      <circle cx={x - 5} cy="52" r="3.8" />
                      <circle cx={x + 5} cy="48" r="3.2" />
                    </g>
                  )}

                  {/* 클릭 가능한 6살 주철 밸브 휠 */}
                  <g
                    onClick={() => pressValve(idx)}
                    style={{ cursor: 'pointer' }}
                    role="button"
                    aria-label={`${idx + 1}번 밸브 (${isOpen ? '열림' : '닫힘'})`}
                  >
                    {/* 투명 클릭 영역 확장 */}
                    <circle cx={x} cy="112" r={wheelR + 7} fill="transparent" />
                    {/* 휠 회전 그룹 */}
                    <g
                      style={{
                        transform: `rotate(${isOpen ? 180 : 0}deg)`,
                        transformOrigin: `${x}px 112px`,
                        transition: 'transform 0.4s cubic-bezier(0.22, 1.28, 0.36, 1)',
                      }}
                    >
                      <circle
                        cx={x}
                        cy="112"
                        r={wheelR}
                        fill="none"
                        stroke={isOpen ? '#3c9982' : '#bd3b34'}
                        strokeWidth="7"
                      />
                      <circle
                        cx={x}
                        cy="112"
                        r={wheelR}
                        fill="none"
                        stroke={isOpen ? '#9ef0da' : '#f29a91'}
                        strokeWidth="1.6"
                        strokeDasharray="9 7"
                      />
                      {[0, 60, 120].map((deg) => (
                        <line
                          key={deg}
                          x1={x - (wheelR - 3)}
                          y1="112"
                          x2={x + (wheelR - 3)}
                          y2="112"
                          stroke={isOpen ? '#2b7362' : '#8f2520'}
                          strokeWidth="4"
                          transform={`rotate(${deg} ${x} 112)`}
                        />
                      ))}
                      <circle cx={x} cy="112" r="8.5" fill="#e7c678" stroke="#24150b" strokeWidth="2" />
                    </g>

                    {/* 번호 & 상태 명판 */}
                    <rect
                      x={x - plateHalfW}
                      y="154"
                      width={plateHalfW * 2}
                      height="38"
                      rx="7"
                      fill={isOpen ? '#244f43' : '#4f221d'}
                      stroke={isOpen ? '#7fe0c3' : '#e08982'}
                      strokeWidth="1.6"
                    />
                    <text x={x} y="170" textAnchor="middle" fill="#ffe08a" fontSize="11.5" fontWeight="800">
                      {idx + 1}번
                    </text>
                    <text x={x} y="185" textAnchor="middle" fill="#faf3e0" fontSize="11" fontWeight="700">
                      {isOpen ? '열림' : '닫힘'}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
          💡 밸브 휠을 클릭하면 자기 자신과 양옆의 밸브가 함께 돌아갑니다.
        </div>
      </div>
    );
  }

  // 3) 강바닥 징검다리 한붓그리기 5x4 (No.009 — 16개 강돌 + 4개 이끼 바위, 유일 해밀턴 경로!)
  if (puzzle.mode === 'path') {
    const path: string[] =
      Array.isArray(value) && (value as string[]).length > 0 ? (value as string[]) : [PATH_START];
    const last = path[path.length - 1];
    const [lr, lc] = last.split(',').map(Number);

    const clickCell = (r: number, c: number) => {
      const key = `${r},${c}`;
      if (PATH_BLOCKED.has(key)) return;
      const existingIdx = path.indexOf(key);
      // 이미 밟은 이전 돌 클릭 시 해당 지점까지 한 번에 되돌리기
      if (existingIdx >= 0 && existingIdx < path.length - 1) {
        soundEngine.playPuzzleTap(0);
        const next = path.slice(0, existingIdx + 1);
        onChange(next, next.length === PATH_TOTAL_STONES && next[next.length - 1] === PATH_END);
        return;
      }
      if (existingIdx >= 0) return;
      const dist = Math.abs(r - lr) + Math.abs(c - lc);
      if (dist !== 1) return;
      soundEngine.playPuzzleTap(path.length % 6);
      const next = [...path, key];
      onChange(next, next.length === PATH_TOTAL_STONES && key === PATH_END);
    };

    const colX = (c: number) => 54 + c * 88;
    const rowY = (r: number) => 50 + r * 62;
    const polylinePoints = path
      .map((k) => {
        const [r, c] = k.split(',').map(Number);
        return `${colX(c)},${rowY(r)}`;
      })
      .join(' ');

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
        <div
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-serif)',
            fontSize: '0.98rem',
            fontWeight: 700,
            color: last === PATH_END && path.length < PATH_TOTAL_STONES ? '#8f2c27' : 'var(--ink-body)',
          }}
        >
          {path.length === PATH_TOTAL_STONES && last === PATH_END
            ? `✨ ${PATH_TOTAL_STONES}개의 강돌을 모두 밟고 도착! [해답 제출!]을 누르세요!`
            : last === PATH_END && path.length < PATH_TOTAL_STONES
            ? `⚠️ 도착점에 왔지만 밟지 않은 돌이 있습니다 (${path.length}/${PATH_TOTAL_STONES}칸). 이전 돌을 눌러 되돌아가세요!`
            : `${puzzle.instruction} (${path.length} / ${PATH_TOTAL_STONES}칸)`}
        </div>
        <div
          style={{
            width: '100%',
            maxWidth: 460,
            borderRadius: 14,
            border: '2px solid var(--brass-dark)',
            background: 'linear-gradient(180deg, #b8ad94 0%, #998e75 100%)',
            overflow: 'hidden',
            boxShadow: 'inset 0 0 22px rgba(45, 36, 22, 0.35)',
          }}
        >
          <svg viewBox="0 0 460 282" width="100%" style={{ display: 'block' }}>
            {/* 상·하단 마른 강둑 */}
            <path d="M0 0 L460 0 L460 16 Q330 24 230 14 Q120 6 0 18 Z" fill="#6b5c43" />
            <path d="M0 282 L460 282 L460 266 Q320 256 210 268 Q100 276 0 264 Z" fill="#6b5c43" />
            {/* 마른 강바닥 자갈 물결선 */}
            <path d="M20 82 Q130 74 240 84 T440 80" fill="none" stroke="rgba(255,250,235,0.22)" strokeWidth="2.5" strokeDasharray="8 6" />
            <path d="M20 144 Q140 152 250 140 T440 146" fill="none" stroke="rgba(255,250,235,0.22)" strokeWidth="2.5" strokeDasharray="8 6" />
            <path d="M20 206 Q130 214 240 202 T440 208" fill="none" stroke="rgba(255,250,235,0.22)" strokeWidth="2.5" strokeDasharray="8 6" />

            {/* 연결 경로 황금 발자국 라인 */}
            {path.length > 1 && (
              <polyline
                points={polylinePoints}
                fill="none"
                stroke="#f5cb5c"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* 5x4 강돌 */}
            {Array.from({ length: PATH_ROWS }).map((_, r) =>
              Array.from({ length: PATH_COLS }).map((__, c) => {
                const key = `${r},${c}`;
                const cx = colX(c);
                const cy = rowY(r);
                const blocked = PATH_BLOCKED.has(key);
                const idx = path.indexOf(key);
                const isLast = key === last;
                const isAdj = !blocked && idx === -1 && Math.abs(r - lr) + Math.abs(c - lc) === 1;

                return (
                  <g
                    key={key}
                    onClick={() => clickCell(r, c)}
                    style={{ cursor: blocked ? 'not-allowed' : 'pointer' }}
                  >
                    {/* 돌 그림자 */}
                    <ellipse cx={cx + 2} cy={cy + 5} rx="32" ry="20" fill="rgba(30,22,12,0.32)" />
                    {/* 둥근 강돌 / 이끼 바위 */}
                    <ellipse
                      cx={cx}
                      cy={cy}
                      rx="32"
                      ry="20"
                      fill={
                        blocked
                          ? '#4c6148'
                          : isLast
                          ? '#2d6a5c'
                          : idx >= 0
                          ? '#86c9b2'
                          : isAdj
                          ? '#fff4d4'
                          : '#dfd4be'
                      }
                      stroke={
                        isLast
                          ? '#ffe08a'
                          : isAdj
                          ? '#c29540'
                          : idx >= 0
                          ? '#1f5447'
                          : '#4a3d2e'
                      }
                      strokeWidth={isLast || isAdj ? '3' : '2'}
                      strokeDasharray={isAdj ? '5 3' : undefined}
                    />
                    {/* 이끼 패치 */}
                    {blocked && (
                      <>
                        <ellipse cx={cx - 9} cy={cy - 5} rx="11" ry="6" fill="#6b8c58" />
                        <ellipse cx={cx + 10} cy={cy + 4} rx="9" ry="5" fill="#5b7a49" />
                      </>
                    )}
                    <text
                      x={cx}
                      y={cy + 4}
                      textAnchor="middle"
                      fill={blocked || isLast ? '#faf3e0' : '#26180d'}
                      fontSize="11.5"
                      fontWeight="800"
                    >
                      {blocked
                        ? '🌿 이끼'
                        : key === PATH_START
                        ? '출발 (1)'
                        : key === PATH_END
                        ? idx >= 0
                          ? `도착 (${idx + 1})`
                          : '도착점'
                        : idx >= 0
                        ? `${idx + 1}`
                        : isAdj
                        ? '밟기'
                        : '돌'}
                    </text>
                  </g>
                );
              })
            )}
          </svg>
        </div>
      </div>
    );
  }

  // 4) 유리온실 5x5 거울 릴레이 7거울 2기둥 (No.022 — 황동 거울 + 실시간 황금 광선!)
  if (puzzle.mode === 'mirrors') {
    const mirrors: Record<string, '/' | '\\'> =
      value && typeof value === 'object' && !Array.isArray(value)
        ? (value as Record<string, '/' | '\\'>)
        : { ...INITIAL_MIRRORS };

    const { segments, reachedPot } = traceLightBeam(mirrors);

    const toggleMirror = (mId: string) => {
      soundEngine.playPuzzleTap(2);
      const next: Record<string, '/' | '\\'> = {
        ...mirrors,
        [mId]: mirrors[mId] === '/' ? '\\' : '/',
      };
      onChange(next, true);
    };

    const gridIdx = Array.from({ length: MIRROR_GRID_SIZE }, (_, i) => i);

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
        <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '0.98rem', fontWeight: 700, color: 'var(--ink-body)' }}>
          {reachedPot ? '✨ 7개 거울을 모두 지나 황금 자작나무 화분에 햇빛 도달! [해답 제출!]을 누르세요!' : puzzle.instruction}
        </div>
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 344,
            aspectRatio: '1 / 1',
            borderRadius: 14,
            border: '2.5px solid var(--brass-dark)',
            background: 'linear-gradient(135deg, #2d3e3a 0%, #1e2b28 100%)',
            padding: 6,
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.45)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${MIRROR_GRID_SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${MIRROR_GRID_SIZE}, 1fr)`,
              width: '100%',
              height: '100%',
              gap: 3,
            }}
          >
            {gridIdx.map((r) =>
              gridIdx.map((c) => {
                const key = `${r},${c}`;
                const mId = MIRROR_COORDS[key];
                const isObs = MIRROR_OBSTACLES.has(key);
                const isPot = r === MIRROR_GRID_SIZE - 1 && c === MIRROR_GRID_SIZE - 1;
                return (
                  <button
                    key={key}
                    disabled={!mId}
                    onClick={() => mId && toggleMirror(mId)}
                    aria-label={mId ? `${mId} 거울 (${mirrors[mId] ?? '/'})` : undefined}
                    style={{
                      position: 'relative',
                      borderRadius: 7,
                      border: mId ? '2px solid #e7c678' : '1px solid rgba(231,198,120,0.2)',
                      background: isObs
                        ? 'linear-gradient(180deg, #6b5c4e 0%, #4a3f35 100%)'
                        : isPot
                        ? reachedPot
                          ? 'radial-gradient(circle, #fff1a8 0%, #d4a437 100%)'
                          : '#3a4f46'
                        : mId
                        ? 'rgba(255, 246, 214, 0.16)'
                        : 'rgba(255, 255, 255, 0.05)',
                      cursor: mId ? 'pointer' : 'default',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      color: isPot && reachedPot ? '#26180d' : '#faf3e0',
                      padding: 0,
                    }}
                  >
                    {isObs ? (
                      '🪨 기둥'
                    ) : isPot ? (
                      reachedPot ? (
                        '🌻 반짝'
                      ) : (
                        '🌱 화분'
                      )
                    ) : mId ? (
                      <span style={{ position: 'absolute', top: 2, left: 4, fontSize: '0.68rem', color: '#ffe08a' }}>
                        {mId}
                      </span>
                    ) : r === 0 && c === 0 ? (
                      <span style={{ color: '#ffe08a', fontSize: '0.94rem' }}>☀↓</span>
                    ) : (
                      ''
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* 실시간 햇빛 광선 & 황동 프레임 거울 SVG 오버레이 */}
          <svg
            viewBox={`0 0 ${MIRROR_GRID_SIZE} ${MIRROR_GRID_SIZE}`}
            style={{ position: 'absolute', inset: 6, width: 'calc(100% - 12px)', height: 'calc(100% - 12px)', pointerEvents: 'none' }}
          >
            {segments.map((s, idx) => (
              <line
                key={`glow-${idx}`}
                x1={s.x1}
                y1={s.y1}
                x2={s.x2}
                y2={s.y2}
                stroke="#ffe08a"
                strokeWidth="0.24"
                strokeLinecap="round"
                opacity="0.32"
              />
            ))}
            {segments.map((s, idx) => (
              <line
                key={idx}
                x1={s.x1}
                y1={s.y1}
                x2={s.x2}
                y2={s.y2}
                stroke="#ffcf4a"
                strokeWidth="0.1"
                strokeLinecap="round"
                opacity="0.96"
              />
            ))}
            {Object.entries(MIRROR_COORDS).map(([coord, mId]) => {
              const [r, c] = coord.split(',').map(Number);
              const dir = mirrors[mId] ?? '/';
              const x1 = c + 0.18;
              const y1 = dir === '/' ? r + 0.82 : r + 0.18;
              const x2 = c + 0.82;
              const y2 = dir === '/' ? r + 0.18 : r + 0.82;
              return (
                <g key={mId}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8f6322" strokeWidth="0.15" strokeLinecap="round" />
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b8ecff" strokeWidth="0.075" strokeLinecap="round" />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  }

  // 5) 4x4 네 빛깔 화단 X-스도쿠 (No.024 — 가로·세로·2x2 + 양쪽 대각선까지 중복 금지, 힌트 4칸!)
  if (puzzle.mode === 'sudoku') {
    const board: Record<string, number> =
      value && typeof value === 'object' && !Array.isArray(value)
        ? { ...SUDOKU_GIVEN, ...(value as Record<string, number>) }
        : { ...SUDOKU_GIVEN };

    const cycleCell = (key: string) => {
      if (SUDOKU_GIVEN[key]) return;
      soundEngine.playPuzzleTap(2);
      const cur = board[key] ?? 0;
      const nextNum = (cur % 4) + 1;
      const next = { ...board, [key]: nextNum };
      const filled = Object.keys(next).length === 16;
      onChange(next, filled);
    };

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
        <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '0.96rem', fontWeight: 700, color: Object.keys(board).length === 16 ? '#2d6a5c' : 'var(--ink-body)' }}>
          {puzzle.instruction} (채운 칸: {Object.keys(board).length} / 16)
        </div>
        {/* 2x2 나무 화단 틀 + X 대각선 강조 */}
        <div
          style={{
            padding: 10,
            borderRadius: 14,
            background: 'linear-gradient(180deg, #5c3d28 0%, #3d2617 100%)',
            border: '2.5px solid var(--brass)',
            boxShadow: 'inset 0 0 18px rgba(0,0,0,0.4)',
            width: '100%',
            maxWidth: 356,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const key = `${r},${c}`;
                const fixed = Boolean(SUDOKU_GIVEN[key]);
                const onDiag = r === c || r + c === 3;
                const num = board[key] ?? 0;
                const info = SUDOKU_COLORS.find((x) => x.num === num);
                return (
                  <button
                    key={key}
                    onClick={() => cycleCell(key)}
                    style={{
                      height: 68,
                      borderRadius: 10,
                      cursor: fixed ? 'default' : 'pointer',
                      border: fixed
                        ? '2.5px solid #e7c678'
                        : onDiag
                        ? '2px dashed #f5cc66'
                        : '2px dashed #c4a472',
                      marginRight: c === 1 ? 6 : 0,
                      marginBottom: r === 1 ? 6 : 0,
                      background: info
                        ? info.bg
                        : onDiag
                        ? 'rgba(148, 108, 42, 0.42)'
                        : 'rgba(92, 69, 48, 0.55)',
                      color: info ? info.fg : '#e7d5b5',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                      padding: 2,
                      position: 'relative',
                    }}
                  >
                    {info ? (
                      <>
                        <FlowerBadge num={info.num} size={32} />
                        <span style={{ fontSize: '0.76rem', fontWeight: 800, lineHeight: 1.1 }}>
                          {info.num} {info.name}
                        </span>
                      </>
                    ) : (
                      <span style={{ fontSize: '0.96rem', fontWeight: 700 }}>{onDiag ? '✦ 심기' : '🌱 심기'}</span>
                    )}
                    {onDiag && !fixed && (
                      <span
                        title="X 대각선 포함 칸"
                        style={{
                          position: 'absolute',
                          top: 2,
                          left: 4,
                          fontSize: '0.62rem',
                          color: info ? '#8f5d16' : '#ffe08a',
                          fontWeight: 900,
                        }}
                      >
                        ✦
                      </span>
                    )}
                    {fixed && (
                      <span
                        title="고정된 꽃"
                        style={{
                          position: 'absolute',
                          top: 2,
                          right: 4,
                          fontSize: '0.68rem',
                          opacity: 0.75,
                        }}
                      >
                        🔒
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
        <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
          ✦ 표시된 양쪽 대각선(↘, ↗) 줄에도 1~4 꽃이 겹치지 않아야 합니다!
        </div>
      </div>
    );
  }

  if (puzzle.mode === 'matchstick') {
    return <MatchstickBoard id={puzzle.id} matches={value as Match[]} onChange={onChange} />;
  }

  // 7) 건포도 7개 케이크 직선 3번 자르기 (No.011 — 6개 후보선 중 3개 선택, 7조각 분리 유일해 L1,L3,L5!)
  if (puzzle.mode === 'cake_cut') {
    const selected: string[] = Array.isArray(value) ? (value as string[]) : [];

    const toggleLine = (id: string) => {
      soundEngine.playPuzzleTap(2);
      let next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
      if (next.length > 3) next = next.slice(-3);
      onChange(next, next.length === 3);
    };

    const badgePos: Record<string, { x: number; y: number; num: string }> = {
      L1: { x: 20, y: 153, num: '①' },
      L2: { x: 20, y: 86, num: '②' },
      L3: { x: 92, y: 14, num: '③' },
      L4: { x: 130, y: 14, num: '④' },
      L5: { x: 152, y: 14, num: '⑤' },
      L6: { x: 242, y: 68, num: '⑥' },
    };

    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 9, alignItems: 'center' }}>
        <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: '0.96rem', fontWeight: 700, color: selected.length === 3 ? '#2d6a5c' : 'var(--ink-body)' }}>
          {puzzle.instruction} ({selected.length}/3개 선택)
        </div>
        <svg
          viewBox="0 0 264 202"
          width="100%"
          style={{
            maxWidth: 286,
            background: '#4a3120',
            borderRadius: 14,
            border: '2px solid var(--brass)',
            boxShadow: 'inset 0 0 18px rgba(0,0,0,0.35)',
          }}
        >
          {/* 케이크 받침 접시 */}
          <rect x="14" y="10" width="236" height="182" rx="16" fill="#faf3e0" stroke="#c29540" strokeWidth="2.2" />
          {/* 황금빛 스펀지 케이크 */}
          <rect x="24" y="18" width="212" height="166" rx="12" fill="#f2cf7c" stroke="#9e6324" strokeWidth="3.5" />
          {/* 크림 아이싱 테두리 */}
          <rect x="33" y="27" width="194" height="148" rx="8" fill="#fff3d1" stroke="#e6ba63" strokeWidth="1.8" strokeDasharray="6 4" />
          {/* 건포도 7개 */}
          {CAKE_RAISINS.map((r, i) => (
            <g key={i}>
              <ellipse cx={r.x + 1.5} cy={r.y + 2.5} rx="7.5" ry="6" fill="rgba(60,30,10,0.22)" />
              <ellipse cx={r.x} cy={r.y} rx="7.5" ry="6" fill="#4f2718" stroke="#240f08" strokeWidth="1.4" />
              <ellipse cx={r.x - 2.5} cy={r.y - 1.5} rx="2" ry="1.2" fill="#9c6a56" />
            </g>
          ))}
          {/* 클릭 가능한 칼선 가이드 6개 + 선택된 절단선 */}
          {CAKE_LINES.map((l) => {
            const on = selected.includes(l.id);
            const bp = badgePos[l.id];
            return (
              <g key={l.id} onClick={() => toggleLine(l.id)} style={{ cursor: 'pointer' }}>
                <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="transparent" strokeWidth="13" />
                <line
                  x1={l.x1}
                  y1={l.y1}
                  x2={l.x2}
                  y2={l.y2}
                  stroke={on ? '#b82a23' : 'rgba(122,88,31,0.34)'}
                  strokeWidth={on ? '3.8' : '1.7'}
                  strokeDasharray={on ? '7 3' : '4 5'}
                />
                <circle
                  cx={bp.x}
                  cy={bp.y}
                  r="9"
                  fill={on ? '#b82a23' : '#faf3e0'}
                  stroke={on ? '#ffe08a' : '#7a581f'}
                  strokeWidth="1.5"
                />
                <text
                  x={bp.x}
                  y={bp.y + 3.5}
                  textAnchor="middle"
                  fill={on ? '#faf3e0' : '#3e2a1a'}
                  fontSize="10"
                  fontWeight="800"
                >
                  {bp.num}
                </text>
              </g>
            );
          })}
        </svg>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, width: '100%' }}>
          {CAKE_LINES.map((l) => {
            const on = selected.includes(l.id);
            return (
              <button
                key={l.id}
                className={`btn-wood ${on ? 'active' : ''}`}
                style={{ padding: '7px 6px', fontSize: '0.84rem' }}
                onClick={() => toggleLine(l.id)}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 8) 광장 그림 속 숨은 모순 찾기 (No.004)
  if (puzzle.mode === 'hidden_odd') {
    const selectedId = typeof value === 'string' ? value : '';
    return (
      <HiddenContradictionBoard
        selectedId={selectedId}
        onSelect={(id) => onChange(id, Boolean(id))}
      />
    );
  }

  // 9) 일기장 삽화 속 숨은 태양 문양 7개 찾기 (No.027)
  if (puzzle.mode === 'hidden_count') {
    const foundIds: string[] = Array.isArray(value) ? (value as string[]) : [];
    return (
      <HiddenSunsBoard
        foundIds={foundIds}
        onToggleFound={(id) => {
          if (foundIds.includes(id)) return;
          const next = [...foundIds, id];
          onChange(next, next.length === HIDDEN_SUNS.length);
        }}
      />
    );
  }

  // 10) 최종 추리: 3개의 결정적 증거 결합판 (No.039)
  if (puzzle.mode === 'deduction') {
    const selectedIds: string[] = Array.isArray(value) ? (value as string[]) : [];
    return (
      <DeductionBoard
        puzzle={puzzle}
        selectedIds={selectedIds}
        onToggleCard={(id) => {
          soundEngine.playPuzzleTap(selectedIds.includes(id) ? 0 : 3);
          const next = selectedIds.includes(id)
            ? selectedIds.filter((x) => x !== id)
            : selectedIds.length < 3
            ? [...selectedIds, id]
            : selectedIds;
          onChange(next, next.length === 3);
        }}
      />
    );
  }

  return null;
};

